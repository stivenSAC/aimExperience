'use client';

import { motion } from 'framer-motion';
import { GameStats } from '../page';

interface HUDProps {
  gameStats: GameStats;
  difficulty: number;
}

export default function HUD({ gameStats, difficulty }: HUDProps) {
  return (
    <div className="absolute top-0 left-0 right-0 z-0 p-6 pointer-events-none">
      <div className="flex justify-between items-start">
        {/* Score Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-black/30 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30 pointer-events-auto"
        >
          <div className="text-cyan-400 text-sm font-medium mb-1">PUNTUACIÓN</div>
          <motion.div
            key={gameStats.score}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-white text-3xl font-bold"
          >
            {gameStats.score}
          </motion.div>
          <div className="text-gray-400 text-xs mt-1">
            Récord: {gameStats.highScore}
          </div>
        </motion.div>

        {/* Timer Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/30 backdrop-blur-sm rounded-lg p-4 border border-purple-500/30 pointer-events-auto"
        >
          <div className="text-purple-400 text-sm font-medium mb-1">TIEMPO</div>
          <motion.div
            className={`text-3xl font-bold ${
              gameStats.timeLeft <= 10 ? 'text-red-400' : 'text-white'
            }`}
            animate={gameStats.timeLeft <= 10 ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5, repeat: gameStats.timeLeft <= 10 ? Infinity : 0 }}
          >
            {gameStats.timeLeft}s
          </motion.div>
        </motion.div>

        {/* Difficulty Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-black/30 backdrop-blur-sm rounded-lg p-4 border border-yellow-500/30 pointer-events-auto"
        >
          <div className="text-yellow-400 text-sm font-medium mb-1">NIVEL</div>
          <div className="text-white text-3xl font-bold">
            {Math.floor(difficulty)}
          </div>
          <div className="text-gray-400 text-xs mt-1">
            Dificultad
          </div>
        </motion.div>
      </div>


    </div>
  );
}