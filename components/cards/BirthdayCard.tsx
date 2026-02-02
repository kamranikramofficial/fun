'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './BirthdayCard.css';

interface BirthdayCardProps {
  card: any;
  onResponse: (answer: 'yes' | 'no') => void;
}

export default function BirthdayCard({ card }: BirthdayCardProps) {
  const [showCake, setShowCake] = useState(false);
  const [cakeLayers, setCakeLayers] = useState(0);

  useEffect(() => {
    // Start cake animation after 1 second
    setTimeout(() => setShowCake(true), 1000);
  }, []);

  useEffect(() => {
    if (showCake && cakeLayers < 3) {
      const timer = setTimeout(() => {
        setCakeLayers(cakeLayers + 1);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [showCake, cakeLayers]);

  return (
    <div className="birthday-container">
      {/* Floating Balloons */}
      <div className="balloons">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="balloon"
            initial={{ bottom: '-100px' }}
            animate={{ bottom: '110vh' }}
            transition={{
              duration: 7 + i,
              delay: i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: `${15 + i * 20}%`,
              background: ['#FF6B9D', '#FFC371', '#4ECDC4', '#C779D0', '#667eea'][i],
            }}
          >
            <div className="balloon-string" />
          </motion.div>
        ))}
      </div>

      {/* Confetti */}
      <div className="confetti-container">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="confetti"
            initial={{ top: '-10px', left: `${Math.random() * 100}%` }}
            animate={{
              top: '110vh',
              rotate: 720,
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: Math.random() * 2,
              repeat: Infinity,
            }}
            style={{
              background: ['#FF6B9D', '#FFC371', '#4ECDC4', '#C779D0', '#667eea'][i % 5],
            }}
          />
        ))}
      </div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1, type: 'spring' }}
        className="birthday-card"
      >
        {/* Animated Cake Building */}
        <div className="cake-container">
          {showCake && (
            <>
              {/* Base Plate */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="cake-plate"
              />

              {/* Layer 3 (Bottom) */}
              {cakeLayers >= 1 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 100 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="cake-layer cake-layer-3"
                >
                  <div className="frosting frosting-3" />
                  <div className="layer-body layer-body-3" />
                </motion.div>
              )}

              {/* Layer 2 (Middle) */}
              {cakeLayers >= 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 100 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="cake-layer cake-layer-2"
                >
                  <div className="frosting frosting-2" />
                  <div className="layer-body layer-body-2" />
                </motion.div>
              )}

              {/* Layer 1 (Top) */}
              {cakeLayers >= 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 100 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="cake-layer cake-layer-1"
                >
                  <div className="frosting frosting-1" />
                  <div className="layer-body layer-body-1" />
                  
                  {/* Candles */}
                  <div className="candles">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="candle"
                      >
                        <motion.div
                          animate={{
                            scaleY: [1, 0.9, 1],
                            opacity: [1, 0.8, 1],
                          }}
                          transition={{
                            duration: 0.5,
                            repeat: Infinity,
                            delay: i * 0.1,
                          }}
                          className="flame"
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>

        {/* Birthday Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.8 }}
          className="birthday-content"
        >
          <motion.h1
            animate={{
              textShadow: [
                '0 0 20px rgba(255, 107, 157, 0.5)',
                '0 0 40px rgba(255, 107, 157, 0.8)',
                '0 0 20px rgba(255, 107, 157, 0.5)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="birthday-title"
          >
            Happy Birthday!
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 3.5, duration: 0.8 }}
            className="recipient-name"
          >
            {card.recipientName}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4, duration: 1 }}
            className="birthday-message"
          >
            {card.customMessage || (
              <>
                🎉 May your special day be filled with joy, laughter, and wonderful memories! 🎉
                <br /><br />
                Here's to another amazing year ahead! 🌟
                <br /><br />
                Wishing you all the happiness in the world! 💕
              </>
            )}
          </motion.div>

          {card.senderName && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4.5 }}
              className="sender-name"
            >
              From: {card.senderName} ❤️
            </motion.p>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
