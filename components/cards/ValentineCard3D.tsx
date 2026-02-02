'use client';

import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Environment, MeshDistortMaterial, Text3D } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

interface ValentineCard3DProps {
  card: any;
  onResponse: (answer: 'yes' | 'no') => void;
}

// 3D Beating Heart
function BeatingHeart({ answered }: { answered: boolean }) {
  const heartRef = useRef<THREE.Mesh>(null);
  const [hue, setHue] = useState(0);

  useFrame((state) => {
    if (heartRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
      heartRef.current.scale.set(scale, scale, scale);
      heartRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      
      if (answered) {
        setHue((prev) => (prev + 2) % 360);
      }
    }
  });

  // Custom heart shape
  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, 0);
  heartShape.bezierCurveTo(0, -0.3, -0.6, -0.3, -0.6, 0);
  heartShape.bezierCurveTo(-0.6, 0.3, 0, 0.6, 0, 1);
  heartShape.bezierCurveTo(0, 0.6, 0.6, 0.3, 0.6, 0);
  heartShape.bezierCurveTo(0.6, -0.3, 0, -0.3, 0, 0);

  const extrudeSettings = {
    depth: 0.4,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.1,
    bevelSegments: 5,
  };

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={heartRef} rotation={[0, 0, Math.PI]}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <MeshDistortMaterial
          color={answered ? `hsl(${hue}, 100%, 60%)` : "#FF1493"}
          speed={2}
          distort={0.4}
          radius={1}
          metalness={0.6}
          roughness={0.2}
          emissive={answered ? `hsl(${hue}, 100%, 40%)` : "#FF1493"}
          emissiveIntensity={0.5}
        />
      </mesh>
      
      {/* Glow effect */}
      <mesh rotation={[0, 0, Math.PI]} scale={1.3}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshBasicMaterial color={answered ? "#FFD700" : "#FF69B4"} transparent opacity={0.3} />
      </mesh>
    </Float>
  );
}

// Flying Hearts Particle System
function FlyingHearts() {
  const heartsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (heartsRef.current) {
      heartsRef.current.children.forEach((child, i) => {
        child.position.y += 0.01;
        child.rotation.y += 0.02;
        if (child.position.y > 5) {
          child.position.y = -5;
        }
      });
    }
  });

  return (
    <group ref={heartsRef}>
      {[...Array(20)].map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 3 + Math.random() * 2;
        
        const heartShape = new THREE.Shape();
        heartShape.moveTo(0, 0);
        heartShape.bezierCurveTo(0, -0.15, -0.3, -0.15, -0.3, 0);
        heartShape.bezierCurveTo(-0.3, 0.15, 0, 0.3, 0, 0.5);
        heartShape.bezierCurveTo(0, 0.3, 0.3, 0.15, 0.3, 0);
        heartShape.bezierCurveTo(0.3, -0.15, 0, -0.15, 0, 0);

        return (
          <Float key={i} speed={1 + Math.random()} rotationIntensity={0.5} floatIntensity={0.8}>
            <mesh
              position={[
                Math.cos(angle) * radius,
                -5 + Math.random() * 10,
                Math.sin(angle) * radius,
              ]}
              rotation={[0, 0, Math.PI]}
              scale={0.3 + Math.random() * 0.3}
            >
              <extrudeGeometry args={[heartShape, { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 }]} />
              <meshStandardMaterial
                color={['#FF1493', '#FF69B4', '#FFB6C1', '#FF6B9D', '#FF1493'][i % 5]}
                transparent
                opacity={0.6}
                metalness={0.5}
                roughness={0.3}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

// Confetti Explosion
function ConfettiExplosion() {
  const confettiRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (confettiRef.current) {
      confettiRef.current.children.forEach((child) => {
        child.position.y += 0.05;
        child.rotation.x += 0.1;
        child.rotation.y += 0.1;
        if (child.position.y > 10) {
          child.position.y = 0;
        }
      });
    }
  });

  return (
    <group ref={confettiRef}>
      {[...Array(200)].map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 3;
        
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              Math.random() * -2,
              Math.sin(angle) * radius,
            ]}
            rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
          >
            <boxGeometry args={[0.1, 0.1, 0.02]} />
            <meshStandardMaterial
              color={['#FF1493', '#FFD700', '#FF69B4', '#00CED1', '#FF6B9D', '#FFA500'][i % 6]}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function ValentineCard3D({ card, onResponse }: ValentineCard3DProps) {
  const [answered, setAnswered] = useState(false);
  const [moveCount, setMoveCount] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

  const handleYes = () => {
    setAnswered(true);
    onResponse('yes');
  };

  const handleNoHover = () => {
    const newCount = moveCount + 1;
    setMoveCount(newCount);
    
    if (newCount >= 8) {
      handleYes();
      return;
    }
    
    const maxX = window.innerWidth > 768 ? 200 : 100;
    const maxY = window.innerWidth > 768 ? 100 : 50;
    
    setNoButtonPos({
      x: (Math.random() - 0.5) * maxX * (1 + newCount * 0.2),
      y: (Math.random() - 0.5) * maxY * (1 + newCount * 0.2),
    });
  };

  return (
    <div style={{ width: '100%', height: '100vh', background: 'linear-gradient(135deg, #FF6B9D 0%, #C779D0 50%, #4FACFE 100%)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          {/* Dramatic Lighting */}
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#FF1493" />
          <pointLight position={[-5, -5, 5]} intensity={2} color="#FFD700" />
          <spotLight position={[0, 8, 0]} angle={0.4} penumbra={1} intensity={3} color="#FF69B4" />
          
          {/* Environment */}
          <Environment preset="sunset" />
          
          {/* Main 3D Heart */}
          <BeatingHeart answered={answered} />
          
          {/* Flying Hearts */}
          <FlyingHearts />
          
          {/* Confetti on success */}
          {answered && <ConfettiExplosion />}
          
          {/* Sparkles */}
          <Sparkles count={300} scale={8} size={3} speed={0.4} color={answered ? "#FFD700" : "#FF69B4"} />
        </Suspense>
      </Canvas>

      {/* 2D Overlay Content */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        zIndex: 10,
      }}>
        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotateY: 90 }}
              transition={{ duration: 0.8, type: 'spring' }}
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: '40px',
                padding: 'clamp(2rem, 5vw, 4rem)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 0 100px rgba(255,20,147,0.4)',
                maxWidth: '600px',
                textAlign: 'center',
                border: '4px solid rgba(255,105,180,0.5)',
              }}
            >
              <motion.h1
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  fontFamily: "'Pacifico', cursive",
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  background: 'linear-gradient(135deg, #FF1493 0%, #FF69B4 50%, #FFD700 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '1.5rem',
                  filter: 'drop-shadow(0 2px 10px rgba(255,20,147,0.3))',
                }}
              >
                Will You Be My Valentine? 💖
              </motion.h1>

              <h2 style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                color: '#FF1493',
                fontWeight: 700,
                marginBottom: '2rem',
                textShadow: '0 2px 10px rgba(255,20,147,0.3)',
              }}>
                {card.recipientName}
              </h2>

              {card.customMessage && (
                <p style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                  color: '#666',
                  lineHeight: 1.8,
                  marginBottom: '2rem',
                }}>
                  {card.customMessage}
                </p>
              )}

              <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
                <motion.button
                  whileHover={{ scale: 1.1, boxShadow: '0 10px 40px rgba(255,20,147,0.6)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYes}
                  style={{
                    padding: '1.2rem 3rem',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #FF1493 0%, #FF69B4 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    fontFamily: "'Fredoka', sans-serif",
                    boxShadow: '0 8px 20px rgba(255,20,147,0.4)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  Yes! 💕
                </motion.button>

                <motion.button
                  animate={{
                    x: noButtonPos.x,
                    y: noButtonPos.y,
                    scale: Math.max(0.4, 1 - moveCount * 0.08),
                    opacity: moveCount >= 8 ? 0 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoHover}
                  onClick={handleNoHover}
                  style={{
                    padding: '1.2rem 3rem',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #666 0%, #999 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    fontFamily: "'Fredoka', sans-serif",
                    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
                    pointerEvents: moveCount >= 8 ? 'none' : 'auto',
                  }}
                >
                  No
                </motion.button>
              </div>

              {moveCount >= 4 && moveCount < 8 && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    marginTop: '2rem',
                    fontSize: '1.2rem',
                    color: '#FF1493',
                    fontStyle: 'italic',
                  }}
                >
                  {moveCount < 6 ? "Come on... you know you want to! 😊" : "The button is getting away! Just say yes! 💕"}
                </motion.p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: 'spring', bounce: 0.5 }}
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: '40px',
                padding: 'clamp(3rem, 6vw, 5rem)',
                boxShadow: '0 30px 80px rgba(255,215,0,0.5)',
                maxWidth: '700px',
                textAlign: 'center',
                border: '5px solid #FFD700',
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                style={{ fontSize: '5rem', marginBottom: '1rem' }}
              >
                💖✨
              </motion.div>

              <h1 style={{
                fontFamily: "'Pacifico', cursive",
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                background: 'linear-gradient(135deg, #FF1493 0%, #FFD700 50%, #FF69B4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '1rem',
              }}>
                Yay! 🎉
              </h1>

              <p style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 'clamp(1.3rem, 3vw, 2rem)',
                color: '#FF1493',
                lineHeight: 1.8,
              }}>
                I knew you'd say yes! 💕<br />
                This is the start of something beautiful! ✨<br />
                Happy Valentine's Day, {card.recipientName}! 🌹
              </p>

              {card.senderName && (
                <p style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                  color: '#666',
                  marginTop: '2rem',
                }}>
                  Love, {card.senderName} 💝
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
