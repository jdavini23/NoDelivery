import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { Check, X } from 'lucide-react';

interface CheckInModalProps {
  onCheckIn: (didOrder: boolean, failReason?: string, amountSpent?: number) => void;
  currentStreak: number;
  avgOrderCost: number;
  totalMoneySaved: number;
}

type Stage = 'ask' | 'success' | 'failure';

const CONFETTI_EMOJIS = ['🎉', '🎊', '✨', '🥳', '💪', '🔥', '⭐', '🌟', '💰', '🎯'];

const FAIL_REASONS = [
  'Convenience - too tired to cook',
  'Social - friends/family ordered',
  'Nothing at home to eat',
  'Celebrating something',
  'Bad day/stress',
  'Other',
];

interface ConfettiPiece {
  id: number;
  emoji: string;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

const generateConfetti = (count: number): ConfettiPiece[] =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    emoji: CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)],
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 3,
    size: 16 + Math.random() * 24,
  }));

export const CheckInModal: React.FC<CheckInModalProps> = ({
  onCheckIn,
  currentStreak,
  avgOrderCost,
  totalMoneySaved,
}) => {
  const [stage, setStage] = useState<Stage>('ask');
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [amountSpent, setAmountSpent] = useState<string>('');
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (stage === 'success') {
      setConfetti(generateConfetti(30));
    }
  }, [stage]);

  if (stage === 'ask') {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
        <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-sm p-8 shadow-2xl transform transition-transform duration-300">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Daily Check-In 🔥</h2>
            <p className="text-gray-600 mb-3">Did you order delivery yesterday?</p>
            <p className="text-sm font-medium text-gray-500">
              Current streak: <span className="text-black font-bold">{currentStreak} days</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setStage('success')}
              className="flex flex-col items-center justify-center gap-3 p-6 bg-green-50 rounded-2xl border-2 border-green-100 hover:border-green-500 hover:bg-green-100 transition-all"
            >
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                <Check className="w-6 h-6" />
              </div>
              <span className="font-bold text-green-800">No, I didn't!</span>
            </button>

            <button
              onClick={() => setStage('failure')}
              className="flex flex-col items-center justify-center gap-3 p-6 bg-gray-50 rounded-2xl border-2 border-gray-100 hover:border-red-500 hover:bg-red-50 transition-all"
            >
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                <X className="w-6 h-6" />
              </div>
              <span className="font-bold text-gray-600">Yes, I failed</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'success') {
    const newDay = currentStreak + 1;
    const savedToday = avgOrderCost;

    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 overflow-hidden animate-fade-in">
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

        <div className="text-center max-w-sm w-full relative z-10">
          <h1 className="text-4xl font-bold mb-8">🎉 Day {newDay} Complete!</h1>

          <div className="grid grid-cols-1 gap-3 mb-8">
            <div className="bg-gray-50 rounded-2xl p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">Tomorrow</p>
              <p className="text-xl font-bold">Day {newDay + 1}</p>
            </div>
            <div className="bg-green-50 rounded-2xl p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">Money saved today</p>
              <p className="text-xl font-bold text-green-600">${savedToday.toFixed(2)}</p>
            </div>
            <div className="bg-green-50 rounded-2xl p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">Total saved</p>
              <p className="text-xl font-bold text-green-600">${(totalMoneySaved + savedToday).toFixed(2)}</p>
            </div>
          </div>

          <p className="text-gray-500 mb-8">You're building something here. See you tomorrow.</p>

          <Button fullWidth onClick={() => onCheckIn(false)}>
            Done
          </Button>
        </div>
      </div>
    );
  }

  if (stage === 'failure') {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-start p-6 overflow-y-auto animate-fade-in">
        <div className="max-w-sm w-full py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-3">It happens. No shame.</h1>
            <p className="text-gray-500">Life gets in the way sometimes. Let's learn from it.</p>
          </div>

          <div className="mb-6">
            <p className="font-semibold mb-3">What made you order?</p>
            <div className="grid grid-cols-2 gap-2">
              {FAIL_REASONS.map((reason) => (
                <button
                  key={reason}
                  onClick={() => setSelectedReason(reason === selectedReason ? null : reason)}
                  className={`p-3 rounded-xl text-sm font-medium text-left transition-all border-2 ${
                    selectedReason === reason
                      ? 'border-black bg-black text-white'
                      : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <p className="font-semibold mb-2">How much did you spend?</p>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={amountSpent}
                onChange={(e) => setAmountSpent(e.target.value)}
                className="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-black focus:outline-none transition-colors text-lg"
              />
            </div>
          </div>

          <p className="text-gray-400 text-sm text-center mb-6">
            Your streak resets, but you learned something. Tomorrow is Day 1 again.
          </p>

          <Button
            fullWidth
            onClick={() =>
              onCheckIn(
                true,
                selectedReason ?? undefined,
                amountSpent ? parseFloat(amountSpent) : undefined,
              )
            }
          >
            Reset & Start Over
          </Button>
        </div>
      </div>
    );
  }

  return null;
};
