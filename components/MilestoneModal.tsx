import React, { useEffect, useState } from 'react';
import { Button } from './Button';

interface MilestoneModalProps {
  streak: number;
  totalSaved: number;
  cravingsResisted: number;
  onClose: () => void;
}

const MILESTONE_CONFIG: Record<number, { emoji: string; title: string; message: string }> = {
  7: { emoji: '🎊', title: 'First Week!', message: "A full week delivery-free. You're proving to yourself that you can do this." },
  30: { emoji: '🎉', title: 'One Month!', message: "30 days of discipline. You're in the top 12% of users who reach this milestone." },
  60: { emoji: '🏆', title: 'Two Months!', message: "60 days strong. This isn't a streak anymore — it's a lifestyle." },
  100: { emoji: '💯', title: '100 Days!', message: "Triple digits. You're in the top 5% of users. Absolutely incredible." },
};

interface ConfettiPiece {
  id: number;
  emoji: string;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

const CONFETTI_EMOJIS = ['🎉', '🎊', '✨', '🥳', '💪', '🔥', '⭐', '🌟', '💰', '🏆'];

export const MilestoneModal: React.FC<MilestoneModalProps> = ({
  streak,
  totalSaved,
  cravingsResisted,
  onClose,
}) => {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const config = MILESTONE_CONFIG[streak];

  useEffect(() => {
    setConfetti(
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        emoji: CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)],
        left: Math.random() * 100,
        delay: Math.random() * 2.5,
        duration: 2 + Math.random() * 3,
        size: 18 + Math.random() * 28,
      }))
    );
  }, []);

  if (!config) return null;

  const ordersAvoided = Math.round(totalSaved / 15);

  return (
    <div className="fixed inset-0 bg-white z-[70] flex flex-col items-center justify-center p-6 overflow-hidden animate-fade-in">
      {confetti.map((piece) => (
        <span
          key={piece.id}
          className="absolute pointer-events-none animate-confetti-fall"
          style={{
            left: `${piece.left}%`,
            top: '-40px',
            fontSize: `${piece.size}px`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        >
          {piece.emoji}
        </span>
      ))}

      <div className="relative z-10 text-center max-w-sm w-full">
        <div className="text-8xl mb-4">{config.emoji}</div>
        <h1 className="text-4xl font-black text-gray-900 mb-2">{config.title}</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">{config.message}</p>

        <div className="grid grid-cols-1 gap-3 mb-8">
          <div className="bg-green-50 rounded-2xl p-4 text-center">
            <p className="text-sm text-gray-500 mb-1">Money Saved</p>
            <p className="text-2xl font-bold text-green-600">${totalSaved.toFixed(0)}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-orange-50 rounded-2xl p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">Orders Avoided</p>
              <p className="text-xl font-bold text-orange-600">{ordersAvoided}</p>
            </div>
            <div className="bg-blue-50 rounded-2xl p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">Cravings Defeated</p>
              <p className="text-xl font-bold text-blue-600">{cravingsResisted}</p>
            </div>
          </div>
        </div>

        <Button fullWidth onClick={onClose} className="!rounded-2xl !py-4 !text-lg">
          Continue
        </Button>
      </div>
    </div>
  );
};

export const MILESTONES = [7, 30, 60, 100];
