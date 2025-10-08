'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useCallback } from 'react';

interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface ParticleEffectProps {
  x: number;
  y: number;
  color: string;
  count?: number;
  onComplete?: () => void;
}

export default function ParticleEffect({ x, y, color, count = 8, onComplete }: ParticleEffectProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  const handleComplete = useCallback(() => {
    if (onComplete) {
      setTimeout(onComplete, 0);
    }
  }, [onComplete]);

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: `particle-${i}`,
      x,
      y,
      vx: (Math.random() - 0.5) * 200,
      vy: (Math.random() - 0.5) * 200,
      life: 60,
      maxLife: 60,
    }));

    setParticles(newParticles);

    const animationFrame = () => {
      setParticles(prev => {
        const updated = prev.map(particle => ({
          ...particle,
          x: particle.x + particle.vx * 0.016,
          y: particle.y + particle.vy * 0.016,
          life: particle.life - 1,
        })).filter(particle => particle.life > 0);

        if (updated.length === 0) {
          handleComplete();
        }

        return updated;
      });
    };

    const interval = setInterval(animationFrame, 16);
    return () => clearInterval(interval);
  }, [x, y, count, handleComplete]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: particle.x,
            top: particle.y,
            backgroundColor: color,
            opacity: particle.life / particle.maxLife,
          }}
          initial={{ scale: 1 }}
          animate={{ scale: 0 }}
          transition={{ duration: 1 }}
        />
      ))}
    </div>
  );
}