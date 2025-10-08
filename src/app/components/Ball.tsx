'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { BallData } from './GameArena';
import ParticleEffect from './ParticleEffect';

interface BallProps {
  ball: BallData;
  onClick: () => void;
}

export default function Ball({ ball, onClick }: BallProps) {
  const [showParticles, setShowParticles] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const getColor = () => {
    switch (ball.type) {
      case 'normal': return 'from-blue-400 to-blue-600';
      case 'explosive': return 'from-yellow-400 to-amber-500';
      case 'bouncing': return 'from-green-400 to-emerald-600';
      case 'shrinking': return 'from-red-400 to-pink-600';
      default: return 'from-blue-400 to-blue-600';
    }
  };

  const getGlow = () => {
    switch (ball.type) {
      case 'normal': return 'rgba(59, 130, 246, 0.6)';
      case 'explosive': return 'rgba(245, 158, 11, 0.6)';
      case 'bouncing': return 'rgba(34, 197, 94, 0.6)';
      case 'shrinking': return 'rgba(239, 68, 68, 0.6)';
      default: return 'rgba(59, 130, 246, 0.6)';
    }
  };

  const getParticleColor = () => {
    switch (ball.type) {
      case 'normal': return '#3b82f6';
      case 'explosive': return '#f59e0b';
      case 'bouncing': return '#22c55e';
      case 'shrinking': return '#ef4444';
      default: return '#3b82f6';
    }
  };

  const handleClick = () => {
    setIsClicked(true);
    setShowParticles(true);
    onClick();
  };

  return (
    <>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isClicked ? { scale: 0, opacity: 0, rotate: 360 } : {
          scale: ball.type === 'shrinking' ? [1, 0.3, 1] : ball.type === 'bouncing' ? [1, 1.3, 1] : 1,
          opacity: 1,
          x: ball.vx ? [0, ball.vx * 2] : ball.type === 'bouncing' ? [0, 30, -30, 0] : 0,
          y: ball.vy ? [0, ball.vy * 4] : ball.type === 'bouncing' ? [0, -40, 40, 0] : 0,
          rotate: ball.type === 'bouncing' ? [0, 180, 360] : 0,
        }}
        exit={{ 
          scale: 0, 
          opacity: 0,
          rotate: 360,
        }}
        transition={isClicked ? { duration: 0.3 } : {
          duration: ball.vx || ball.vy ? 3 : ball.type === 'bouncing' ? 4 : ball.type === 'shrinking' ? 2.5 : 0.3,
          repeat: ball.type === 'bouncing' || ball.type === 'shrinking' ? Infinity : 0,
          repeatType: 'loop',
          x: { duration: ball.vx ? 3 : ball.type === 'bouncing' ? 4 : 0 },
          y: { duration: ball.vy ? 3 : ball.type === 'bouncing' ? 4 : 0 }
        }}
        className={`absolute rounded-full bg-gradient-to-br ${getColor()} cursor-crosshair select-none`}
        style={{
          left: ball.x - ball.size / 2,
          top: ball.y - ball.size / 2,
          width: ball.size,
          height: ball.size,
          boxShadow: `0 0 20px ${getGlow()}`,
        }}
        onClick={handleClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          className="w-full h-full rounded-full"
          animate={{
            boxShadow: [
              `0 0 20px ${getGlow()}`,
              `0 0 40px ${getGlow()}`,
              `0 0 20px ${getGlow()}`,
            ],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        
        {/* Inner glow effect */}
        <div className="absolute inset-2 rounded-full bg-white opacity-20" />
        
        {/* Type indicator */}
        {ball.type === 'explosive' && (
          <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
            ✦
          </div>
        )}
        {ball.type === 'bouncing' && (
          <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
            ◆
          </div>
        )}
        {ball.type === 'shrinking' && (
          <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
            ●
          </div>
        )}
      </motion.div>

      {showParticles && (
        <ParticleEffect
          x={ball.x}
          y={ball.y}
          color={getParticleColor()}
          count={ball.type === 'explosive' ? 12 : 6}
          onComplete={() => setShowParticles(false)}
        />
      )}
    </>
  );
}