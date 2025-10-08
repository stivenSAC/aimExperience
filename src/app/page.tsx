'use client';

import { useState, useEffect } from 'react';
import StartScreen from './components/StartScreen';
import GameArena from './components/GameArena';
import EndScreen from './components/EndScreen';

export type GameState = 'start' | 'playing' | 'ended';

export interface GameStats {
  score: number;
  highScore: number;
  timeLeft: number;
}

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [gameStats, setGameStats] = useState<GameStats>({
    score: 0,
    highScore: 0,
    timeLeft: 60
  });

  useEffect(() => {
    const savedHighScore = localStorage.getItem('aimxperience-highscore');
    if (savedHighScore) {
      setGameStats(prev => ({ ...prev, highScore: parseInt(savedHighScore) }));
    }
  }, []);

  const startGame = () => {
    setGameState('playing');
    setGameStats(prev => ({ ...prev, score: 0, timeLeft: 60 }));
  };

  const endGame = (finalScore: number) => {
    const newHighScore = Math.max(finalScore, gameStats.highScore);
    if (typeof window !== 'undefined') {
      localStorage.setItem('aimxperience-highscore', newHighScore.toString());
    }
    setGameStats(prev => ({ ...prev, score: finalScore, highScore: newHighScore }));
    setGameState('ended');
  };

  const resetGame = () => {
    setGameState('start');
  };

  return (
    <div className="min-h-screen bg-slate-900 overflow-hidden">
      {gameState === 'start' && <StartScreen onStart={startGame} />}
      {gameState === 'playing' && (
        <GameArena 
          onGameEnd={endGame}
          gameStats={gameStats}
          setGameStats={setGameStats}
        />
      )}
      {gameState === 'ended' && (
        <EndScreen 
          gameStats={gameStats}
          onRestart={startGame}
          onHome={resetGame}
        />
      )}
    </div>
  );
}