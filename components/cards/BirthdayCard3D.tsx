'use client';

import { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, Environment, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface BirthdayCard3DProps {
  card: any;
  onResponse?: (answer: 'yes' | 'no') => void;
}

// 3D Cake Component with Particle System
function AnimatedCake({ stage }: { stage: number }) {
  const cakeRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (cakeRef.current) {
      cakeRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      cakeRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.05;
    }
  });

  return (
    <group ref={cakeRef} position={[0, -1, 0]}>
      {/* Base Layer - Dark Chocolate */}
      {stage >= 1 && (
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[1.5, 1.5, 0.6, 32]} />
            <MeshDistortMaterial
              color="#6B4423"
              speed={2}
              distort={0.2}
              radius={1}
              metalness={0.3}
              roughness={0.4}
            />
          </mesh>
          {/* Frosting */}
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[1.55, 1.55, 0.1, 32]} />
            <meshStandardMaterial color="#FFB6D9" metalness={0.6} roughness={0.2} />
          </mesh>
        </Float>
      )}

      {/* Middle Layer - Vanilla */}
      {stage >= 2 && (
        <Float speed={2.5} rotationIntensity={0.15} floatIntensity={0.3}>
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[1.2, 1.2, 0.5, 32]} />
            <MeshDistortMaterial
              color="#F4E4C1"
              speed={2.5}
              distort={0.15}
              radius={1}
              metalness={0.2}
              roughness={0.5}
            />
          </mesh>
          <mesh position={[0, 1.05, 0]}>
            <cylinderGeometry args={[1.25, 1.25, 0.08, 32]} />
            <meshStandardMaterial color="#FF69B4" metalness={0.5} roughness={0.3} />
          </mesh>
        </Float>
      )}

      {/* Top Layer - Strawberry */}
      {stage >= 3 && (
        <Float speed={3} rotationIntensity={0.2} floatIntensity={0.4}>
          <mesh position={[0, 1.5, 0]}>
            <cylinderGeometry args={[0.8, 0.8, 0.4, 32]} />
            <MeshDistortMaterial
              color="#FFB6C1"
              speed={3}
              distort={0.1}
              radius={1}
              metalness={0.3}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, 1.7, 0]}>
            <cylinderGeometry args={[0.85, 0.85, 0.06, 32]} />
            <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.1} />
          </mesh>
        </Float>
      )}

      {/* Candles */}
      {stage >= 3 && (
        <>
          {[-0.4, -0.2, 0, 0.2, 0.4].map((x, i) => (
            <group key={i} position={[x, 1.9, 0]}>
              {/* Candle Body */}
              <mesh>
                <cylinderGeometry args={[0.05, 0.05, 0.4, 16]} />
                <meshStandardMaterial color={['#FF6B9D', '#FFC371', '#4ECDC4', '#C779D0', '#667eea'][i]} />
              </mesh>
              {/* Flame */}
              <Float speed={5 + i} rotationIntensity={0.5} floatIntensity={0.5}>
                <mesh position={[0, 0.25, 0]}>
                  <sphereGeometry args={[0.08, 16, 16]} />
                  <meshBasicMaterial color="#FFA500" />
                  <pointLight intensity={2} distance={2} color="#FFA500" />
                </mesh>
              </Float>
            </group>
          ))}
        </>
      )}

      {/* Sparkles around cake */}
      <Sparkles count={100} scale={4} size={3} speed={0.4} color="#FFD700" />
    </group>
  );
}

// Floating 3D Text removed - using 2D overlay instead

// Balloon System
function Balloons() {
  const balloons = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (balloons.current) {
      balloons.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={balloons}>
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 4;
        return (
          <Float key={i} speed={2 + i * 0.3} rotationIntensity={0.3} floatIntensity={1}>
            <mesh position={[Math.cos(angle) * radius, -2 + i * 0.5, Math.sin(angle) * radius]}>
              <sphereGeometry args={[0.3, 32, 32]} />
              <meshStandardMaterial
                color={['#FF6B9D', '#FFC371', '#4ECDC4', '#C779D0', '#667eea', '#FF69B4', '#FFD700', '#00CED1'][i]}
                metalness={0.3}
                roughness={0.4}
              />
            </mesh>
            {/* String */}
            <mesh position={[Math.cos(angle) * radius, -3, Math.sin(angle) * radius]}>
              <cylinderGeometry args={[0.01, 0.01, 2, 8]} />
              <meshStandardMaterial color="#666666" />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

export default function BirthdayCard3D({ card }: BirthdayCard3DProps) {
  const [cakeStage, setCakeStage] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setCakeStage(1), 1000),
      setTimeout(() => setCakeStage(2), 2000),
      setTimeout(() => setCakeStage(3), 3000),
      setTimeout(() => setShowMessage(true), 4000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div style={{ width: '100%', height: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', position: 'relative' }}>
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF6B9D" />
          <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={2} color="#FFD700" />
          
          {/* Environment */}
          <Environment preset="sunset" />
          
          {/* Main 3D Cake */}
          <AnimatedCake stage={cakeStage} />
          
          {/* Balloons */}
          <Balloons />
          
          {/* Particle Effects */}
          <Sparkles count={200} scale={10} size={2} speed={0.3} opacity={0.5} color="#FFD700" />
          
          {/* Controls */}
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Suspense>
      </Canvas>

      {/* 2D Overlay Content */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        {showMessage && (
          <>
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, type: 'spring' }}
              style={{
                fontFamily: "'Pacifico', cursive",
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                background: 'linear-gradient(135deg, #FFD700 0%, #FF69B4 50%, #FF6B9D 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 40px rgba(255,215,0,0.5)',
                marginBottom: '1rem',
                textAlign: 'center',
              }}
            >
              Happy Birthday! 🎂
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 'clamp(1.8rem, 4vw, 3.5rem)',
                color: '#FFD700',
                fontWeight: 700,
                textShadow: '0 0 20px rgba(255,215,0,0.8), 0 0 40px rgba(255,105,180,0.6)',
                marginBottom: '2rem',
                textAlign: 'center',
              }}
            >
              {card.recipientName}
            </motion.h2>

            {card.customMessage && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)',
                  color: '#FFF',
                  textAlign: 'center',
                  maxWidth: '600px',
                  lineHeight: 1.8,
                  textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                  padding: '1.5rem',
                  background: 'rgba(0,0,0,0.3)',
                  borderRadius: '20px',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {card.customMessage}
              </motion.p>
            )}

            {card.senderName && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 1 }}
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: 'clamp(1.3rem, 3vw, 2rem)',
                  color: '#FFD700',
                  marginTop: '2rem',
                  textShadow: '0 2px 10px rgba(255,215,0,0.5)',
                }}
              >
                From: {card.senderName} 💕
              </motion.p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
