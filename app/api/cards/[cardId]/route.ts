import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Card from '@/models/Card';

export async function GET(
  request: NextRequest,
  { params }: { params: { cardId: string } }
) {
  try {
    await dbConnect();

    const { cardId } = params;
    
    console.log('🔍 Looking for card with ID:', cardId);

    const card = await Card.findOne({ cardId });
    
    console.log('📦 Card found:', card ? 'YES' : 'NO');
    if (!card) {
      // Log all cards to help debugging
      const allCards = await Card.find({}).select('cardId cardType recipientName createdAt').limit(5);
      console.log('📋 Recent cards in database:', allCards);
    }

    if (!card) {
      return NextResponse.json(
        { error: 'Card not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      card,
    });
  } catch (error) {
    console.error('Error fetching card:', error);
    return NextResponse.json(
      { error: 'Failed to fetch card' },
      { status: 500 }
    );
  }
}
