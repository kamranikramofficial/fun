'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import BirthdayCard3D from '@/components/cards/BirthdayCard3D';
import ValentineCard3D from '@/components/cards/ValentineCard3D';
import SimpleCard3D from '@/components/cards/SimpleCard3D';
import './card.css';

export default function CardPage() {
  const params = useParams();
  const cardId = params.cardId as string;
  
  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCard = async () => {
      try {
        const response = await fetch(`/api/cards/${cardId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Card not found');
        }

        setCard(data.card);

        // Track view
        await fetch(`/api/cards/${cardId}/view`, { method: 'POST' });
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCard();
  }, [cardId]);

  const handleResponse = async (answer: 'yes' | 'no') => {
    try {
      await fetch(`/api/cards/${cardId}/respond`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answer }),
      });
    } catch (err) {
      console.error('Failed to record response:', err);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="loading-spinner"
        >
          ✨
        </motion.div>
        <p>Loading your special card...</p>
      </div>
    );
  }

  if (error || !card) {
    return (
      <div className="error-container">
        <div className="error-icon">😢</div>
        <h1>Card Not Found</h1>
        <p>{error || 'This card doesn\'t exist or has been removed.'}</p>
      </div>
    );
  }

  // Render card based on type
  if (card.cardType === 'birthday') {
    return <BirthdayCard3D card={card} onResponse={handleResponse} />;
  }
  
  if (card.cardType === 'valentine') {
    return <ValentineCard3D card={card} onResponse={handleResponse} />;
  }
  
  if (['proposal', 'marriage', 'anniversary', 'graduation'].includes(card.cardType)) {
    return <SimpleCard3D card={card} cardType={card.cardType} />;
  }

  return <div>Invalid card type</div>;
}
