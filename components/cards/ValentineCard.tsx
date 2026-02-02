'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import './ValentineCard.css';

interface ValentineCardProps {
  card: any;
  onResponse: (answer: 'yes' | 'no') => void;
}

export default function ValentineCard({ card, onResponse }: ValentineCardProps) {
  const [answered, setAnswered] = useState(false);
  const [moveCount, setMoveCount] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

  const handleYes = () => {
    setAnswered(true);
    onResponse('yes');
  };

  const handleNoHover = () => {
    setMoveCount(prev => prev + 1);
    
    // Move button to random position
    const maxX = window.innerWidth > 768 ? 300 : 150;
    const maxY = window.innerWidth > 768 ? 150 : 100;
    
    setNoButtonPos({
      x: (Math.random() - 0.5) * maxX,
      y: (Math.random() - 0.5) * maxY,
    });
  };

  return (
    <div className="valentine-container">
      {/* Floating Hearts */}
      {[...Array(7)].map((_, i) => (
        <motion.div
          key={i}
          className="floating-heart"
          initial={{ bottom: '-50px', left: `${10 + i * 15}%` }}
          animate={{
            bottom: '110vh',
            opacity: [0, 0.3, 0.3, 0],
            x: [0, 50, -50, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 10,
            delay: i * 1.5,
            repeat: Infinity,
          }}
        >
          {i % 3 === 0 ? '💕' : i % 3 === 1 ? '❤️' : '💖'}
        </motion.div>
      ))}

      {!answered ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: 'spring' }}
          className="valentine-card"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="heart-icon"
          >
            💖
          </motion.div>

          <h1 className="valentine-title">Will You Be My Valentine?</h1>
          <h2 className="valentine-name">{card.recipientName}</h2>

          {card.customMessage && (
            <p className="valentine-custom-message">{card.customMessage}</p>
          )}

          <div className="buttons-container">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYes}
              className="btn-yes"
            >
              Yes! 💕
            </motion.button>

            <motion.button
              animate={{
                x: noButtonPos.x,
                y: noButtonPos.y,
                scale: Math.max(0.3, 1 - moveCount * 0.1),
                opacity: moveCount >= 8 ? 0 : 1,
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              onClick={handleNoHover}
              className="btn-no"
              style={{ pointerEvents: moveCount >= 8 ? 'none' : 'auto' }}
            >
              No
            </motion.button>
          </div>

          {moveCount >= 5 && moveCount < 8 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="hint-text"
            >
              Come on... you know you want to say yes! 😊
            </motion.p>
          )}

          {moveCount >= 8 && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="auto-yes-text">Looks like it's a YES! 💕</p>
              <button onClick={handleYes} className="btn-yes">
                Confirm Yes! 💕
              </button>
            </motion.div>
          )}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: 360 }}
          transition={{ duration: 1, type: 'spring' }}
          className="valentine-card success-card"
        >
          <div className="confetti-burst">
            {[...Array(100)].map((_, i) => (
              <motion.div
                key={i}
                className="confetti-piece"
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 1,
                }}
                animate={{
                  x: (Math.random() - 0.5) * 600,
                  y: (Math.random() - 0.5) * 600,
                  opacity: 0,
                  rotate: Math.random() * 720,
                }}
                transition={{
                  duration: 2,
                  ease: 'easeOut',
                }}
                style={{
                  background: ['#FF6B9D', '#C779D0', '#4ECDC4', '#FFC371'][i % 4],
                }}
              />
            ))}
          </div>

          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="celebration-emoji"
          >
            🎉💕🎊
          </motion.div>

          <h1 className="success-title">Yay! 💖</h1>
          <h2 className="success-name">{card.recipientName} said YES!</h2>

          <p className="success-message">
            {card.customMessage || (
              <>
                You've made me the happiest person in the world! 🌟
                <br /><br />
                Can't wait to celebrate this special day with you! 💕
                <br /><br />
                You + Me = Perfect! ❤️
              </>
            )}
          </p>

          {card.senderName && (
            <p className="sender-name">From: {card.senderName} ❤️</p>
          )}
        </motion.div>
      )}
    </div>
  );
}
