import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Card from '@/models/Card';
import { sendCardViewedEmail } from '@/lib/email';

export async function POST(
  request: NextRequest,
  { params }: { params: { cardId: string } }
) {
  try {
    await dbConnect();

    const { cardId } = params;

    // Increment view count
    const card = await Card.findOneAndUpdate(
      { cardId },
      {
        $inc: { viewCount: 1 },
        $push: {
          responses: {
            answer: 'viewed',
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
    if (card.senderEmail && card.viewCount === 1) {
      try {
        await sendCardViewedEmail(
          card.senderEmail,
          card.recipientName,
          card.cardType,
          card.viewCount
        );
      } catch (emailError) {
        console.error('Failed to send view email:', emailError);
      }
    }

    return NextResponse.json({
      success: true,
      viewCount: card.viewCount,
    });
  } catch (error) {
    console.error('Error tracking view:', error);
    return NextResponse.json(
      { error: 'Failed to track view' },
      { status: 500 }
    );
  }
}
