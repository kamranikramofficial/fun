import { NextRequest, NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import dbConnect from '@/lib/mongodb';
import Card from '@/models/Card';
import { sendCardCreatedEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const body = await request.json();
    const { cardType, recipientName, customMessage, senderEmail, senderName } = body;

    // Validation
    if (!cardType || !recipientName) {
      return NextResponse.json(
        { error: 'Card type and recipient name are required' },
        { status: 400 }
      );
    }

    // Generate unique card ID
    const cardId = nanoid(10);

    // Create card in database
    const card = await Card.create({
      cardId,
      cardType,
      recipientName,
      customMessage,
      senderEmail,
      senderName,
    });

    // Generate shareable link
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const cardLink = `${baseUrl}/card/${cardId}`;

    // Send email notification if email provided
    if (senderEmail) {
      try {
        await sendCardCreatedEmail(senderEmail, cardLink, recipientName, cardType);
      } catch (emailError) {
        console.error('Failed to send email:', emailError);
        // Don't fail the request if email fails
      }
    }

    return NextResponse.json({
      success: true,
      cardId,
      cardLink,
      message: 'Card created successfully!',
    });
  } catch (error) {
    console.error('Error creating card:', error);
    
    // Provide helpful error message
    if (error instanceof Error && error.message.includes('authentication failed')) {
      return NextResponse.json(
        { 
          error: 'Database connection failed. Please check your MongoDB credentials in .env.local',
          details: 'MongoDB authentication failed - update MONGODB_URI with correct password or use local MongoDB'
        },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to create card', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { error: 'Email parameter is required' },
        { status: 400 }
      );
    }

    // Get all cards created by this email
    const cards = await Card.find({ senderEmail: email })
      .sort({ createdAt: -1 })
      .limit(50);

    return NextResponse.json({
      success: true,
      cards,
    });
  } catch (error) {
    console.error('Error fetching cards:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cards' },
      { status: 500 }
    );
  }
}
