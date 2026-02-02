import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Card from '@/models/Card';
import { sendResponseEmail } from '@/lib/email';

export async function POST(
  request: NextRequest,
  { params }: { params: { cardId: string } }
) {
  try {
    await dbConnect();

    const { cardId } = params;
    const body = await request.json();
    const { answer } = body; // 'yes' or 'no'

    if (!answer || !['yes', 'no'].includes(answer)) {
      return NextResponse.json(
        { error: 'Invalid answer. Must be "yes" or "no"' },
        { status: 400 }
      );
    }

    // Add response to card
    const card = await Card.findOneAndUpdate(
      { cardId },
      {
        $push: {
          responses: {
            answer,
            timestamp: new Date(),
            ipAddress: request.headers.get('x-forwarded-for') || request.ip,
          },
        },
      },
      { new: true }
    );

    if (!card) {
      return NextResponse.json(
        { error: 'Card not found' },
        { status: 404 }
      );
    }

    // Send email notification to sender
    if (card.senderEmail) {
      try {
        await sendResponseEmail(
          card.senderEmail,
          card.recipientName,
          card.cardType,
          answer
        );
      } catch (emailError) {
        console.error('Failed to send response email:', emailError);
      }
    }

    return NextResponse.json({
      success: true,
      answer,
      message: 'Response recorded successfully!',
    });
  } catch (error) {
    console.error('Error recording response:', error);
    return NextResponse.json(
      { error: 'Failed to record response' },
      { status: 500 }
    );
  }
}
