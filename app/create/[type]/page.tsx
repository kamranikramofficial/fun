'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import './create.css';

const cardConfig: Record<string, any> = {
  birthday: { icon: '🎂', title: 'Birthday Card', color: '#FF6B9D' },
  valentine: { icon: '💕', title: "Valentine's Card", color: '#FF69B4' },
  proposal: { icon: '💍', title: 'Proposal Card', color: '#FFD700' },
  marriage: { icon: '💒', title: 'Marriage Card', color: '#FD79A8' },
  anniversary: { icon: '🌹', title: 'Anniversary Card', color: '#FA709A' },
  graduation: { icon: '🎓', title: 'Graduation Card', color: '#4FACFE' },
};

export default function CreateCard() {
  const params = useParams();
  const router = useRouter();
  const cardType = params.type as string;
  const config = cardConfig[cardType];

  const [formData, setFormData] = useState({
    recipientName: '',
    customMessage: '',
    senderEmail: '',
    senderName: '',
  });
  const [loading, setLoading] = useState(false);
  const [cardLink, setCardLink] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardType,
          ...formData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create card');
      }

      setCardLink(data.cardLink);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(cardLink);
    alert('Link copied to clipboard! 🎉');
  };

  if (!config) {
    return <div>Invalid card type</div>;
  }

  if (cardLink) {
    return (
      <div className="create-container" style={{ background: `linear-gradient(135deg, ${config.color}33 0%, ${config.color}66 100%)` }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="success-box"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, repeat: 3 }}
            className="success-icon"
          >
            🎉
          </motion.div>
          <h1 className="success-title">Card Created Successfully!</h1>
          <p className="success-message">Share this link with your recipient:</p>
          
          <div className="link-box">
            <input type="text" value={cardLink} readOnly className="link-input" />
            <button onClick={copyLink} className="copy-btn">
              📋 Copy Link
            </button>
          </div>

          <div className="action-buttons">
            <a href={cardLink} target="_blank" rel="noopener noreferrer">
              <button className="preview-btn">👁️ Preview Card</button>
            </a>
            <button onClick={() => router.push('/')} className="home-btn">
              🏠 Create Another
            </button>
          </div>

          {formData.senderEmail && (
            <p className="email-notice">
              📧 We've sent you an email with the link and will notify you when it's viewed!
            </p>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="create-container" style={{ background: `linear-gradient(135deg, ${config.color}33 0%, ${config.color}66 100%)` }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="create-box"
      >
        <div className="create-header">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="create-icon"
          >
            {config.icon}
          </motion.div>
          <h1 className="create-title">{config.title}</h1>
          <p className="create-subtitle">Fill in the details to create your personalized card</p>
        </div>

        <form onSubmit={handleSubmit} className="create-form">
          <div className="form-group">
            <label>Recipient Name *</label>
            <input
              type="text"
              required
              value={formData.recipientName}
              onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
              placeholder="Enter recipient's name..."
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Custom Message (Optional)</label>
            <textarea
              value={formData.customMessage}
              onChange={(e) => setFormData({ ...formData, customMessage: e.target.value })}
              placeholder="Add your personal message here..."
              className="form-textarea"
              maxLength={500}
            />
            <span className="char-count">{formData.customMessage.length}/500</span>
          </div>

          <div className="form-group">
            <label>Your Email (Optional - for notifications)</label>
            <input
              type="email"
              value={formData.senderEmail}
              onChange={(e) => setFormData({ ...formData, senderEmail: e.target.value })}
              placeholder="your.email@example.com"
              className="form-input"
            />
            <small>We'll notify you when the card is viewed or responded to</small>
          </div>

          <div className="form-group">
            <label>Your Name (Optional)</label>
            <input
              type="text"
              value={formData.senderName}
              onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
              placeholder="Your name..."
              className="form-input"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? '✨ Creating...' : '🎁 Create Card & Get Link'}
          </button>
        </form>

        <button onClick={() => router.push('/')} className="back-link">
          ← Back to Home
        </button>
      </motion.div>
    </div>
  );
}
