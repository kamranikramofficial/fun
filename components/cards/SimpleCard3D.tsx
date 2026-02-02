'use client';

import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Environment, MeshDistortMaterial, RoundedBox, Torus } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface SimpleCard3DProps {
  card: any;
  cardType: 'proposal' | 'marriage' | 'anniversary' | 'graduation';
}

// 3D Ring for Proposal
function DiamondRing() {
  const ringRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.y = state.clock.elapsedTime;
      ringRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <group ref={ringRef}>
      {/* Ring Band */}
      <Torus args={[1, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#FFD700" metalness={1} roughness={0.1} />
      </Torus>
      
      {/* Diamond */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
        <mesh position={[0, 0.8, 0]}>
          <coneGeometry args={[0.4, 0.8, 8]} />
          <MeshDistortMaterial
            color="#E0F7FA"
            speed={1}
            distort={0.3}
            radius={1}
            metalness={1}
            roughness={0}
            transparent
            opacity={0.95}
            emissive="#B3E5FC"
            emissiveIntensity={0.5}
          />
        </mesh>
        <mesh position={[0, 0.3, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.4, 0.5, 8]} />
          <MeshDistortMaterial
            color="#E0F7FA"
            speed={1}
            distort={0.3}
            radius={1}
            metalness={1}
            roughness={0}
            transparent
            opacity={0.95}
          />
        </mesh>
      </Float>
      
      {/* Light beams from diamond */}
      <pointLight position={[0, 0.8, 0]} intensity={3} distance={5} color="#FFF" />
    </group>
  );
}

// Church for Marriage
function Church() {
  const churchRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (churchRef.current) {
      churchRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={churchRef} position={[0, -1, 0]}>
      {/* Main Building */}
      <RoundedBox args={[2, 2, 1.5]} radius={0.1}>
        <meshStandardMaterial color="#F8BBD0" metalness={0.3} roughness={0.5} />
      </RoundedBox>
      
      {/* Roof */}
      <mesh position={[0, 1.5, 0]}>
        <coneGeometry args={[1.5, 1, 4]} />
        <meshStandardMaterial color="#AD1457" metalness={0.4} roughness={0.4} />
      </mesh>
      
      {/* Cross on top */}
      <group position={[0, 2.5, 0]}>
        <RoundedBox args={[0.1, 0.8, 0.1]} radius={0.02}>
          <meshStandardMaterial color="#FFD700" metalness={1} roughness={0.1} emissive="#FFD700" emissiveIntensity={0.5} />
        </RoundedBox>
        <RoundedBox args={[0.5, 0.1, 0.1]} radius={0.02} position={[0, 0.2, 0]}>
          <meshStandardMaterial color="#FFD700" metalness={1} roughness={0.1} emissive="#FFD700" emissiveIntensity={0.5} />
        </RoundedBox>
      </group>
      
      {/* Bell Tower */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <mesh position={[0, 1, 0.8]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
      
      <Sparkles count={50} scale={4} size={2} speed={0.3} color="#FFD700" />
    </group>
  );
}

// Rose for Anniversary
function Rose() {
  const roseRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (roseRef.current) {
      roseRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      roseRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={roseRef}>
      {/* Stem */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 2, 16]} />
        <meshStandardMaterial color="#2E7D32" metalness={0.3} roughness={0.6} />
      </mesh>
      
      {/* Rose Petals */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.2} floatIntensity={0.3}>
            <mesh
              position={[
                Math.cos(angle) * 0.3,
                0.5 + i * 0.1,
                Math.sin(angle) * 0.3,
              ]}
              rotation={[0, angle, Math.PI / 4]}
            >
              <sphereGeometry args={[0.3, 16, 16, 0, Math.PI]} />
              <MeshDistortMaterial
                color={i === 4 ? "#FF1744" : "#FF5252"}
                speed={2}
                distort={0.3}
                radius={1}
                metalness={0.5}
                roughness={0.3}
              />
            </mesh>
          </Float>
        );
      })}
      
      {/* Center */}
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#C62828" metalness={0.6} roughness={0.2} />
      </mesh>
      
      <Sparkles count={30} scale={2} size={1.5} speed={0.3} color="#FF5252" />
    </group>
  );
}

// Graduation Cap
function GraduationCap() {
  const capRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (capRef.current) {
      capRef.current.rotation.y = state.clock.elapsedTime * 0.8;
      capRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.3;
    }
  });

  return (
    <group ref={capRef}>
      {/* Square Top */}
      <RoundedBox args={[2, 0.1, 2]} radius={0.02}>
        <meshStandardMaterial color="#1565C0" metalness={0.5} roughness={0.3} />
      </RoundedBox>
      
      {/* Cap Base */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.6, 0.8, 0.4, 32]} />
        <meshStandardMaterial color="#1976D2" metalness={0.4} roughness={0.4} />
      </mesh>
      
      {/* Tassel */}
      <Float speed={3} rotationIntensity={0.5} floatIntensity={0.8}>
        <group position={[0, 0.1, 0]}>
          <mesh>
            <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
            <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.4, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      </Float>
      
      {/* Stars */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return (
          <Float key={i} speed={2 + i * 0.3} rotationIntensity={0.4} floatIntensity={0.6}>
            <mesh position={[Math.cos(angle) * 1.5, 0.5, Math.sin(angle) * 1.5]}>
              <octahedronGeometry args={[0.1]} />
              <meshStandardMaterial color="#FFD700" metalness={1} roughness={0.1} emissive="#FFD700" emissiveIntensity={0.5} />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

const configs = {
  proposal: {
    gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
    Component: DiamondRing,
    emoji: '💍',
    title: 'Will You Marry Me?',
    defaultMessage: '✨ You are my forever and always ✨\nFrom the moment I met you, I knew you were special.\nLet\'s spend the rest of our lives together! 💕',
  },
  marriage: {
    gradient: 'linear-gradient(135deg, #ffeaa7 0%, #fd79a8 50%, #fdcb6e 100%)',
    Component: Church,
    emoji: '💒',
    title: 'Congratulations!',
    defaultMessage: '🎊 Wishing you a lifetime of love and happiness! 🎊\nMay your journey together be filled with joy and endless love. 💕\nHere\'s to your beautiful new chapter! 🌟',
  },
  anniversary: {
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    Component: Rose,
    emoji: '🌹',
    title: 'Happy Anniversary!',
    defaultMessage: '💕 Celebrating another year of love and togetherness! 💕\nYour love story continues to inspire everyone. 🌟\nHere\'s to many more years of happiness! ✨',
  },
  graduation: {
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    Component: GraduationCap,
    emoji: '🎓',
    title: 'Congratulations Graduate!',
    defaultMessage: '🎉 You did it! Your hard work has paid off! 🎉\nThis is just the beginning of an amazing journey. 🌟\nThe world is yours to conquer! 🚀',
  },
};

export default function SimpleCard3D({ card, cardType }: SimpleCard3DProps) {
  const config = configs[cardType];
  const ThreeDComponent = config.Component;

  return (
    <div style={{ width: '100%', height: '100vh', background: config.gradient, position: 'relative' }}>
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={2} />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#FFD700" />
          <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={2} />
          
          <Environment preset="sunset" />
          
          <ThreeDComponent />
          
          <Sparkles count={200} scale={10} size={2} speed={0.3} opacity={0.6} color="#FFD700" />
        </Suspense>
      </Canvas>

      {/* 2D Overlay */}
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
        pointerEvents: 'none',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, type: 'spring' }}
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: '40px',
            padding: 'clamp(2.5rem, 5vw, 4rem)',
            maxWidth: '700px',
            textAlign: 'center',
            boxShadow: '0 25px 70px rgba(0,0,0,0.3)',
          }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '1rem' }}
          >
            {config.emoji}
          </motion.div>

          <h1 style={{
            fontFamily: "'Pacifico', cursive",
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            background: 'linear-gradient(135deg, #FF6B9D 0%, #C779D0 50%, #FFC371 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1.5rem',
          }}>
            {config.title}
          </h1>

          <h2 style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#FF6B9D',
            fontWeight: 700,
            marginBottom: '2rem',
          }}>
            {card.recipientName}
          </h2>

          <p style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
            color: '#555',
            lineHeight: 1.8,
            whiteSpace: 'pre-line',
          }}>
            {card.customMessage || config.defaultMessage}
          </p>

          {card.senderName && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                color: '#666',
                marginTop: '2rem',
              }}
            >
              From: {card.senderName} ❤️
            </motion.p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
