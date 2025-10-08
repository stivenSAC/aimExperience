'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Ball from './Ball';
import HUD from './HUD';
import { GameStats } from '../page';

interface GameArenaProps {
  onGameEnd: (score: number) => void;
  gameStats: GameStats;
  setGameStats: React.Dispatch<React.SetStateAction<GameStats>>;
}

export interface BallData {
  id: string;
  x: number;
  y: number;
  type: 'normal' | 'explosive' | 'bouncing' | 'shrinking';
  size: number;
  createdAt: number;
  vx?: number;
  vy?: number;
}

interface BackgroundParticle {
  id: number;
  x: number;
  y: number;
  animateX: number;
  animateY: number;
  duration: number;
}

function BackgroundParticles() {
  const [particles, setParticles] = useState<BackgroundParticle[]>([]);

  useEffect(() => {
    const newParticles = [...Array(15)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      animateX: Math.random() * 200 - 100,
      animateY: Math.random() * 200 - 100,
      duration: 4 + Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-white rounded-full opacity-20"
          animate={{
            x: [0, particle.animateX],
            y: [0, particle.animateY],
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

export default function GameArena({ onGameEnd, gameStats, setGameStats }: GameArenaProps) {
  const [balls, setBalls] = useState<BallData[]>([]);
  const [gameActive, setGameActive] = useState(true);
  const [difficulty, setDifficulty] = useState(1);
  const [explosions, setExplosions] = useState<{id: string, x: number, y: number, color: string}[]>([]);

  const generateBall = useCallback(() => {
    if (typeof window === 'undefined') return null;
    
    const types: BallData['type'][] = ['normal', 'explosive', 'bouncing', 'shrinking'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      x: Math.random() * (window.innerWidth - 100) + 50,
      y: Math.random() * (window.innerHeight - 200) + 100,
      type,
      size: type === 'normal' ? 60 : type === 'explosive' ? 80 : type === 'bouncing' ? 55 : 70,
      createdAt: Date.now(),
    };
  }, []);

  useEffect(() => {
    if (!gameActive) return;

    const timer = setInterval(() => {
      setGameStats(prev => {
        if (prev.timeLeft <= 1) {
          setTimeout(() => {
            setGameActive(false);
            onGameEnd(prev.score);
          }, 0);
          return prev;
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive, onGameEnd, setGameStats]);

  useEffect(() => {
    if (!gameActive) return;

    const spawnInterval = setInterval(() => {
      const newBall = generateBall();
      if (newBall && balls.length < 8) {
        setBalls(prev => [...prev, newBall]);
      }
    }, Math.max(1200 - difficulty * 150, 600));

    const difficultyInterval = setInterval(() => {
      setDifficulty(prev => prev + 0.5);
    }, 10000);

    return () => {
      clearInterval(spawnInterval);
      clearInterval(difficultyInterval);
    };
  }, [gameActive, difficulty, generateBall]);

  useEffect(() => {
    if (!gameActive) return;

    const cleanupInterval = setInterval(() => {
      setBalls(prev => prev.filter(ball => Date.now() - ball.createdAt < 5000));
    }, 1000);

    return () => clearInterval(cleanupInterval);
  }, [gameActive]);

  const handleBallClick = (ballId: string, ballType: BallData['type']) => {
    const clickedBall = balls.find(ball => ball.id === ballId);
    if (clickedBall) {
      const getExplosionColor = () => {
        switch (ballType) {
          case 'normal': return '#3b82f6';
          case 'explosive': return '#f59e0b';
          case 'bouncing': return '#22c55e';
          case 'shrinking': return '#ef4444';
          default: return '#f59e0b';
        }
      };
      const explosionId = `exp-${Date.now()}-${Math.random()}`;
      setExplosions(prev => [...prev, { id: explosionId, x: clickedBall.x, y: clickedBall.y, color: getExplosionColor() }]);
      setTimeout(() => setExplosions(prev => prev.filter(exp => exp.id !== explosionId)), 500);
    }
    
    setBalls(prev => prev.filter(ball => ball.id !== ballId));
    
    let points = 1;
    if (ballType === 'explosive') points = 5;
    if (ballType === 'bouncing') points = 3;
    if (ballType === 'shrinking') points = 4;
    
    setGameStats(prev => ({ ...prev, score: prev.score + points }));

    if (ballType === 'explosive') {
      const clickedBall = balls.find(ball => ball.id === ballId);
      if (clickedBall) {
        setTimeout(() => {
          const miniBalls = Array.from({ length: 4 }, (_, i) => {
            const angle = (i * Math.PI) / 2;
            return {
              id: Math.random().toString(36).substr(2, 9),
              x: clickedBall.x + Math.cos(angle) * 60,
              y: clickedBall.y + Math.sin(angle) * 60,
              type: 'normal' as const,
              size: 35,
              createdAt: Date.now(),
              vx: Math.cos(angle) * 50,
              vy: Math.sin(angle) * 50,
            };
          });
          setBalls(prev => [...prev, ...miniBalls]);
        }, 100);
      }
    }


  };

  const handleFinish = () => {
    setGameActive(false);
    onGameEnd(gameStats.score);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 relative overflow-hidden cursor-crosshair select-none">
      {/* Animated background */}
      <BackgroundParticles />

      <HUD gameStats={gameStats} difficulty={difficulty} />
      
      {/* Finish Button */}
      <button
        onClick={handleFinish}
        className="absolute top-6 right-6 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors z-20"
      >
        Finalizar
      </button>

      <AnimatePresence>
        {balls.map((ball) => (
          <Ball
            key={ball.id}
            ball={ball}
            onClick={() => handleBallClick(ball.id, ball.type)}
          />
        ))}
      </AnimatePresence>

      {/* Explosions */}
      <AnimatePresence>
        {explosions.map((explosion) => (
          <motion.div
            key={explosion.id}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute w-20 h-20 rounded-full pointer-events-none"
            style={{
              left: explosion.x - 40,
              top: explosion.y - 40,
              backgroundColor: explosion.color,
              boxShadow: `0 0 50px ${explosion.color}80`
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}