'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { GameStats } from '../page';

interface EndScreenProps {
  gameStats: GameStats;
  onRestart: () => void;
  onHome: () => void;
}

interface EndParticle {
  id: number;
  x: number;
  y: number;
  animateX: number;
  animateY: number;
  duration: number;
}

function EndScreenParticles() {
  const [particles, setParticles] = useState<EndParticle[]>([]);

  useEffect(() => {
    const newParticles = [...Array(30)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      animateX: Math.random() * 100 - 50,
      animateY: Math.random() * 100 - 50,
      duration: 2 + Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-white rounded-full opacity-30"
          animate={{
            x: [0, particle.animateX],
            y: [0, particle.animateY],
            opacity: [0.3, 0.8, 0.3],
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
  );
}

export default function EndScreen({ gameStats, onRestart, onHome }: EndScreenProps) {
  const isNewRecord = gameStats.score === gameStats.highScore && gameStats.score > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated background particles */}
      <EndScreenParticles />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-black/40 backdrop-blur-lg rounded-2xl p-8 border border-white/20 text-center z-10 max-w-md mx-4"
      >
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold text-white mb-6"
        >
          ¡Juego Terminado!
        </motion.h2>

        {isNewRecord && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="mb-6"
          >
            <div className="text-yellow-400 text-2xl font-bold mb-2">
              🏆 ¡NUEVO RÉCORD! 🏆
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="text-6xl font-bold text-cyan-400 mb-2">
            {gameStats.score}
          </div>
          <div className="text-gray-300 text-lg">
            Puntuación Final
          </div>
          <div className="text-gray-400 text-sm mt-2">
            Mejor Récord: {gameStats.highScore}
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <button
            onClick={onRestart}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            Jugar de Nuevo
          </button>
          
          <button
            onClick={onHome}
            className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            Volver al Inicio
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 text-gray-400 text-sm"
        >
          ¡Sigue practicando para mejorar tu puntería!
        </motion.div>
      </motion.div>
    </div>
  );
}