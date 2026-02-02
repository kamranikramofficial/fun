// Simplified card components for Proposal, Marriage, Anniversary, and Graduation
// You can enhance these further with custom animations

'use client';
import { motion } from 'framer-motion';
import './SimpleCard.css';

export function ProposalCard({ card }: any) {
  return (
    <div className="simple-card-container proposal-bg">
      <motion.div
        initial={{ opacity: 0, rotateY: 90 }}
        animate={{ opacity: 1, rotateY: 0 }}
        transition={{ duration: 1.5 }}
        className="simple-card"
      >
        <motion.div animate={{ rotate: [0, 10, -10, 0], y: [0, -20, 0] }} transition={{ duration: 2, repeat: Infinity }} className="card-emoji">💍</motion.div>
        <h1 className="card-main-title">Will You Marry Me?</h1>
        <h2 className="card-recipient-name">{card.recipientName}</h2>
        <p className="card-message">
          {card.customMessage || (
            <>✨ You are my forever and always ✨<br />From the moment I met you, I knew you were special.<br />Let's spend the rest of our lives together! 💕<br />Will you make me the happiest person alive? 🌟</>
          )}
        </p>
        {card.senderName && <p className="card-sender">From: {card.senderName} ❤️</p>}
      </motion.div>
    </div>
  );
}

export function MarriageCard({ card }: any) {
  return (
    <div className="simple-card-container marriage-bg">
      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="simple-card">
        <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} className="card-emoji">💒</motion.div>
        <h1 className="card-main-title">Congratulations!</h1>
        <h2 className="card-recipient-name">{card.recipientName}</h2>
        <p className="card-message">
          {card.customMessage || (
            <>🎊 Wishing you a lifetime of love and happiness! 🎊<br />May your journey together be filled with joy, laughter, and endless love. 💕<br />Here's to your beautiful new chapter! 🌟</>
          )}
        </p>
        {card.senderName && <p className="card-sender">From: {card.senderName} ❤️</p>}
      </motion.div>
    </div>
  );
}

export function AnniversaryCard({ card }: any) {
  return (
    <div className="simple-card-container anniversary-bg">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="simple-card">
        <motion.div animate={{ rotate: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="card-emoji">🌹</motion.div>
        <h1 className="card-main-title">Happy Anniversary!</h1>
        <h2 className="card-recipient-name">{card.recipientName}</h2>
        <p className="card-message">
          {card.customMessage || (
            <>💕 Celebrating another year of love and togetherness! 💕<br />Your love story continues to inspire everyone around you. 🌟<br />Here's to many more years of happiness and cherished memories! ✨</>
          )}
        </p>
        {card.senderName && <p className="card-sender">From: {card.senderName} ❤️</p>}
      </motion.div>
    </div>
  );
}

export function GraduationCard({ card }: any) {
  return (
    <div className="simple-card-container graduation-bg">
      <motion.div initial={{ opacity: 0, rotateX: 90 }} animate={{ opacity: 1, rotateX: 0 }} transition={{ duration: 1 }} className="simple-card">
        <motion.div animate={{ y: [0, -15, 0], rotate: [0, 360] }} transition={{ duration: 2, repeat: Infinity }} className="card-emoji">🎓</motion.div>
        <h1 className="card-main-title">Congratulations Graduate!</h1>
        <h2 className="card-recipient-name">{card.recipientName}</h2>
        <p className="card-message">
          {card.customMessage || (
            <>🎉 You did it! Your hard work has paid off! 🎉<br />This is just the beginning of an amazing journey. 🌟<br />The world is yours to conquer! 🚀<br />Wishing you all the success in your future endeavors! 💪</>
          )}
        </p>
        {card.senderName && <p className="card-sender">From: {card.senderName} ❤️</p>}
      </motion.div>
    </div>
  );
}
