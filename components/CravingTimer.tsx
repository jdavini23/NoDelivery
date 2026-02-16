import React, { useState, useEffect, useCallback } from 'react';
import { X, Clock, AlertTriangle, CheckCircle2, Frown, Shield, Heart, Timer } from 'lucide-react';
import { Button } from './Button';
import { CravingTrigger } from '../types';

interface CravingTimerProps {
  onComplete: (success: boolean, trigger?: string, defeatReason?: string) => void;
  onCancel: () => void;
  avgOrderCost: number;
  currentStreak: number;
  totalMoneySaved: number;
}

const TOTAL_TIME = 300;

const getMotivationalMessage = (timeLeft: number): string => {
  if (timeLeft > 210) return "Is there food at home? Think about that leftover pasta in the fridge.";
  if (timeLeft > 120) return "You're over halfway! The craving is weakening.";
  if (timeLeft > 30) return "Almost there. You're stronger than this craving.";
  return "Final push! You've got this.";
};

const TRIGGER_OPTIONS: CravingTrigger[] = [
  CravingTrigger.HUNGRY,
  CravingTrigger.BORED,
  CravingTrigger.STRESSED,
  CravingTrigger.TIRED,
  CravingTrigger.LAZY,
];

const SUCCESS_REASONS = [
  "Had food at home",
  "Realized I wasn't that hungry",
  "Didn't want to break streak",
  "Money wasn't worth it",
  "Other",
];

const FAILURE_REASONS = [
  "Too hungry",
  "Convenience won",
  "Social - friends ordering",
  "Celebrating",
  "Had a bad day",
  "Other",
];

type Stage = 'intro' | 'countdown' | 'decision' | 'success' | 'failure';

export const CravingTimer: React.FC<CravingTimerProps> = ({
  onComplete,
  onCancel,
  avgOrderCost,
  currentStreak,
  totalMoneySaved,
}) => {
  const [stage, setStage] = useState<Stage>('intro');
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [trigger, setTrigger] = useState<string>('');
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [defeatReason, setDefeatReason] = useState<string>('');
  const [confirmedOrder, setConfirmedOrder] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState<Array<{ id: number; emoji: string; left: number; delay: number }>>([]);

  const formatTime = useCallback((seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }, []);

  useEffect(() => {
    if (stage === 'countdown' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && stage === 'countdown') {
      setStage('decision');
    }
  }, [timeLeft, stage]);

  useEffect(() => {
    if (stage === 'success') {
      const emojis = ['🎉', '🎊', '🥳', '✨', '💪', '🔥', '⭐', '🏆'];
      const pieces = Array.from({ length: 24 }, (_, i) => ({
        id: i,
        emoji: emojis[i % emojis.length],
        left: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setConfettiPieces(pieces);
    }
  }, [stage]);

  const elapsedMinutes = Math.floor((TOTAL_TIME - timeLeft) / 60);
  const remainingMinutes = Math.ceil(timeLeft / 60);
  const progress = ((TOTAL_TIME - timeLeft) / TOTAL_TIME) * 100;

  if (stage === 'intro') {
    return (
      <div className="fixed inset-0 bg-[#f8f5f2] z-50 flex flex-col overflow-y-auto">
        <div className="flex justify-between items-center p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            <span className="font-bold text-orange-700 tracking-wider text-sm">CRAVING ALERT</span>
          </div>
          <button onClick={onCancel} className="p-2 bg-white rounded-full shadow-sm">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center px-6 pb-6 max-w-md mx-auto w-full">
          <div className="text-center mb-6 mt-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">You want to order delivery. We get it.</h2>
            <p className="text-gray-600 mb-1">Let's wait 5 minutes first.</p>
            <p className="text-gray-500 text-sm">If you still want it after 5 minutes, you can order. But 73% of cravings pass.</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 w-full mb-6 text-center">
            <div className="text-6xl font-black text-gray-900 font-mono">
              5:00
            </div>
            <p className="text-gray-400 text-sm mt-2">Timer not started</p>
          </div>

          <div className="w-full mb-6">
            <p className="text-gray-500 text-sm text-center mb-3">Why do you want to order right now?</p>
            <div className="flex justify-center gap-2 flex-wrap">
              {TRIGGER_OPTIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTrigger(t)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    trigger === t
                      ? 'bg-orange-500 text-white border-orange-500'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-orange-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border-l-4 border-red-500 shadow-sm w-full mb-6">
            <p className="text-xs text-gray-500 uppercase font-bold mb-2">If you order now</p>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-gray-900 font-medium">
                <DollarSignIcon className="text-red-500 w-4 h-4 flex-shrink-0" />
                <span>You lose ~${avgOrderCost}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-900 font-medium">
                <Frown className="text-red-500 w-4 h-4 flex-shrink-0" />
                <span>Streak at risk: {currentStreak} day{currentStreak !== 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-900 font-medium">
                <Shield className="text-red-500 w-4 h-4 flex-shrink-0" />
                <span>Money saved at risk: ${totalMoneySaved}</span>
              </div>
            </div>
          </div>

          <div className="w-full space-y-3">
            <Button
              fullWidth
              onClick={() => setStage('countdown')}
              className="!bg-green-600 hover:!bg-green-700 !text-white !rounded-2xl !py-4 !text-lg"
            >
              <Timer className="w-5 h-5 inline mr-2" />
              Start 5-Minute Timer
            </Button>
            <Button
              variant="secondary"
              fullWidth
              onClick={onCancel}
              className="!rounded-2xl !py-4"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'countdown') {
    return (
      <div className="fixed inset-0 bg-[#f8f5f2] z-50 flex flex-col">
        <div className="flex justify-between items-center p-4">
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-orange-500" />
            <span className="font-bold text-orange-700 tracking-wider text-sm">CRAVING TIMER</span>
          </div>
          <button onClick={() => setShowExitConfirm(true)} className="p-2 bg-white rounded-full shadow-sm">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 max-w-md mx-auto w-full">
          <div className="bg-white rounded-3xl shadow-xl p-8 w-full mb-6 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gray-100">
              <div
                className="h-full bg-green-500 transition-all duration-1000 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="relative w-48 h-48 mx-auto mb-4 mt-4">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" stroke="#e5e7eb" strokeWidth="6" fill="none" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="#22c55e"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                  className="transition-all duration-1000 ease-linear"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-5xl font-black text-gray-900 font-mono">{formatTime(timeLeft)}</span>
              </div>
            </div>

            <p className="text-gray-600 text-sm animate-pulse min-h-[40px]">
              {getMotivationalMessage(timeLeft)}
            </p>
          </div>

          {trigger && (
            <div className="bg-white/70 rounded-xl px-4 py-2 mb-3 text-sm text-gray-500">
              Trigger: <span className="font-medium text-gray-700">{trigger}</span>
            </div>
          )}

          <div className="flex gap-4 w-full mb-6">
            <div className="flex-1 bg-white rounded-xl p-3 text-center shadow-sm">
              <Shield className="w-4 h-4 text-green-600 mx-auto mb-1" />
              <p className="text-xs text-gray-500">Protecting</p>
              <p className="font-bold text-gray-900 text-sm">Day {currentStreak} streak</p>
            </div>
            <div className="flex-1 bg-white rounded-xl p-3 text-center shadow-sm">
              <DollarSignIcon className="text-green-600 w-4 h-4 mx-auto mb-1" />
              <p className="text-xs text-gray-500">Saving</p>
              <p className="font-bold text-gray-900 text-sm">${totalMoneySaved}</p>
            </div>
          </div>

          <Button
            fullWidth
            onClick={() => setStage('success')}
            className="!bg-green-600 hover:!bg-green-700 !text-white !rounded-2xl !py-4 !text-lg"
          >
            <CheckCircle2 className="w-5 h-5 inline mr-2" />
            I changed my mind ✓
          </Button>
        </div>

        {showExitConfirm && (
          <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-6">
            <div className="bg-white rounded-3xl shadow-2xl p-6 max-w-sm w-full animate-fade-in">
              <div className="text-center mb-6">
                <AlertTriangle className="w-10 h-10 text-orange-500 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Are you sure?</h3>
                <p className="text-gray-600">
                  You've resisted for {elapsedMinutes} minute{elapsedMinutes !== 1 ? 's' : ''} already.
                  Just {remainingMinutes} more to go.
                </p>
              </div>
              <div className="space-y-3">
                <Button
                  fullWidth
                  onClick={() => setShowExitConfirm(false)}
                  className="!bg-green-600 hover:!bg-green-700 !text-white !rounded-2xl !py-3"
                >
                  Keep waiting
                </Button>
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={onCancel}
                  className="!rounded-2xl !py-3"
                >
                  Close anyway
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (stage === 'decision') {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 animate-fade-in">
        <div className="text-6xl mb-6">🎉</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">You made it 5 minutes!</h2>
        <p className="text-gray-600 text-center mb-2">Most cravings pass in 5 minutes. Yours might have too.</p>
        <p className="text-gray-700 font-semibold text-center mb-8">Still want to order delivery?</p>

        <div className="w-full max-w-sm space-y-3">
          <Button
            fullWidth
            onClick={() => setStage('success')}
            className="!bg-green-600 hover:!bg-green-700 !text-white !rounded-2xl !py-4 !text-lg"
          >
            No, I'm good!
          </Button>
          <Button
            variant="danger"
            fullWidth
            onClick={() => setStage('failure')}
            className="!rounded-2xl !py-4 !text-lg !bg-red-500 hover:!bg-red-600"
          >
            Yes, order anyway
          </Button>
        </div>
      </div>
    );
  }

  if (stage === 'success') {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 animate-fade-in overflow-hidden">
        <div className="fixed inset-0 pointer-events-none z-[51]">
          {confettiPieces.map((piece) => (
            <div
              key={piece.id}
              className="absolute text-2xl animate-bounce"
              style={{
                left: `${piece.left}%`,
                top: '-10%',
                animation: `confettiFall 3s ease-in ${piece.delay}s forwards`,
              }}
            >
              {piece.emoji}
            </div>
          ))}
        </div>

        <style>{`
          @keyframes confettiFall {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
          }
        `}</style>

        <div className="relative z-[52] flex flex-col items-center w-full max-w-sm">
          <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-wide">CRAVING DEFEATED 🎊</h2>

          <div className="bg-green-50 rounded-2xl p-5 w-full mb-6 mt-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-sm">You just saved</span>
              <span className="text-green-700 font-bold text-lg">${avgOrderCost}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-sm">Total saved</span>
              <span className="text-green-700 font-bold text-lg">${totalMoneySaved + avgOrderCost}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-sm">Streak protected</span>
              <span className="text-green-700 font-bold text-lg">Day {currentStreak}</span>
            </div>
          </div>

          <p className="text-gray-500 text-sm mb-3">Quick: What made you change your mind?</p>
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {SUCCESS_REASONS.map((reason) => (
              <button
                key={reason}
                onClick={() => setDefeatReason(reason)}
                className={`px-3 py-2 rounded-full text-sm font-medium border transition-colors ${
                  defeatReason === reason
                    ? 'bg-green-600 text-white border-green-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-green-300'
                }`}
              >
                {reason}
              </button>
            ))}
          </div>

          <Button
            fullWidth
            onClick={() => onComplete(true, trigger || undefined, defeatReason || undefined)}
            className="!bg-green-600 hover:!bg-green-700 !text-white !rounded-2xl !py-4 !text-lg"
          >
            Done
          </Button>
        </div>
      </div>
    );
  }

  if (stage === 'failure') {
    if (!confirmedOrder) {
      return (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 animate-fade-in">
          <Frown className="w-16 h-16 text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">That's okay. Life happens.</h2>
          <p className="text-gray-600 text-center mb-8">Did you actually order delivery?</p>

          <div className="w-full max-w-sm space-y-3">
            <Button
              variant="danger"
              fullWidth
              onClick={() => setConfirmedOrder(true)}
              className="!rounded-2xl !py-4 !bg-red-500 hover:!bg-red-600"
            >
              Yes, I ordered
            </Button>
            <Button
              fullWidth
              onClick={() => setStage('success')}
              className="!bg-green-600 hover:!bg-green-700 !text-white !rounded-2xl !py-4"
            >
              No, I didn't
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 animate-fade-in">
        <Heart className="w-12 h-12 text-red-400 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Let's learn from this</h2>
        <p className="text-gray-600 text-center mb-6">What was the main reason?</p>

        <div className="flex flex-wrap gap-2 justify-center mb-8 max-w-sm">
          {FAILURE_REASONS.map((reason) => (
            <button
              key={reason}
              onClick={() => setDefeatReason(reason)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                defeatReason === reason
                  ? 'bg-red-500 text-white border-red-500'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-red-300'
              }`}
            >
              {reason}
            </button>
          ))}
        </div>

        <Button
          fullWidth
          onClick={() => onComplete(false, trigger || undefined, defeatReason || undefined)}
          className="!bg-gray-900 hover:!bg-gray-800 !text-white !rounded-2xl !py-4 !text-lg max-w-sm"
        >
          Reset Streak & Continue
        </Button>
      </div>
    );
  }

  return null;
};

const DollarSignIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="12" x2="12" y1="2" y2="22" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);
