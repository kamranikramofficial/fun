'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import './home.css';

const cardTypes = [
  { id: 'birthday', icon: '🎂', title: 'Birthday Wishes', desc: 'Celebrate another amazing year', color: '#FF6B9D' },
  { id: 'valentine', icon: '💕', title: "Valentine's Day", desc: 'Express your love in a special way', color: '#FF69B4' },
  { id: 'proposal', icon: '💍', title: 'Proposal', desc: 'Pop the question with style', color: '#FFD700' },
  { id: 'marriage', icon: '💒', title: 'Marriage Wishes', desc: 'Congratulate the happy couple', color: '#FD79A8' },
  { id: 'anniversary', icon: '🌹', title: 'Anniversary', desc: 'Celebrate your love journey', color: '#FA709A' },
  { id: 'graduation', icon: '🎓', title: 'Graduation', desc: 'Celebrate academic success', color: '#4FACFE' },
];

export default function Home() {
  return (
    <div className="home-container">
      <div className="floating-hearts">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="heart"
            initial={{ bottom: '-50px', opacity: 0 }}
            animate={{
              bottom: '110vh',
              opacity: [0, 1, 1, 0],
              x: [0, 50, -50, 0],
            }}
            transition={{
              duration: 8,
              delay: i * 2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      <header className="main-header">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="logo-container"
        >
          <h1 className="logo">CelebrationCards</h1>
          <p className="tagline">✨ Make Every Moment Magical ✨</p>
        </motion.div>
      </header>

      <main className="container">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hero"
        >
          <h2 className="hero-title">Create Beautiful Cards</h2>
          <p className="hero-subtitle">Personalized animated cards with shareable links</p>
        </motion.section>

        <section className="card-grid">
          {cardTypes.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.5 + index * 0.1,
                type: 'spring',
              }}
              whileHover={{ scale: 1.05, y: -15 }}
              className="event-card"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="card-icon"
              >
                {card.icon}
              </motion.div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-desc">{card.desc}</p>
              <Link href={`/create/${card.id}`}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="card-btn"
                >
                  Create Card
                  <span className="btn-shine" />
                </motion.button>
              </Link>
            </motion.div>
          ))}
        </section>
      </main>

      <footer className="main-footer">
        <p>Made with ❤️ for spreading joy</p>
      </footer>
    </div>
  );
}
