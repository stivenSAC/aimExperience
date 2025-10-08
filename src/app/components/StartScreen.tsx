'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface StartScreenProps {
  onStart: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  animateX: number;
  animateY: number;
  duration: number;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles = [...Array(20)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      animateX: Math.random() * 100 - 50,
      animateY: Math.random() * 100 - 50,
      duration: 3 + Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-30"
            animate={{
              x: [0, particle.animateX],
              y: [0, particle.animateY],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10"
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold text-white mb-4"
          animate={{
            textShadow: [
              "0 0 20px #38bdf8",
              "0 0 40px #38bdf8",
              "0 0 20px #38bdf8",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          AimXperience
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto px-4"
        >
          Entrena tu precisión. Mejora tu reacción. Domina tu puntería.
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-lg text-gray-400 mb-12"
        >
          Conviértete en un profesional del Aim con desafíos progresivos.
        </motion.p>

        <motion.button
          onClick={onStart}
          className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg"
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 0 30px rgba(56, 189, 248, 0.5)"
          }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              "0 0 20px rgba(56, 189, 248, 0.3)",
              "0 0 40px rgba(56, 189, 248, 0.5)",
              "0 0 20px rgba(56, 189, 248, 0.3)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Comenzar Entrenamiento
        </motion.button>
      </motion.div>
    </div>
  );
}