import React, { useState, useEffect } from 'react';
import { X, Clock, AlertTriangle, CheckCircle2, Frown, Pizza } from 'lucide-react';
import { Button } from './Button';
import { CravingTrigger } from '../types';

interface CravingTimerProps {
  onComplete: (success: boolean, trigger?: string) => void;
  onCancel: () => void;
  avgOrderCost: number;
  currentStreak: number;
}

const MOTIVATIONS = [
  "Is there food at home?",
  "73% of cravings pass in 5 minutes.",
  "You're over halfway there.",
  "Think about the savings.",
  "Don't break the chain.",
  "Drink a glass of water first."
];

export const CravingTimer: React.FC<CravingTimerProps> = ({ onComplete, onCancel, avgOrderCost, currentStreak }) => {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [stage, setStage] = useState<'countdown' | 'decision' | 'logging'>('countdown');
  const [trigger, setTrigger] = useState<string>('');
  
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

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleDecision = (resisted: boolean) => {
    if (resisted) {
      onComplete(true, trigger || "Unknown");
    } else {
      setStage('logging');
    }
  };

  const handleFailedLog = () => {
    onComplete(false, trigger || "Other");
  };

  if (stage === 'logging') {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 animate-fade-in">
        <h2 className="text-2xl font-bold mb-2">No shame.</h2>
        <p className="text-gray-600 text-center mb-8">What made you order? Understanding helps us do better next time.</p>
        
        <div className="grid grid-cols-2 gap-3 w-full max-w-sm mb-8">
           {[
             { label: "Too Hungry", value: "Hungry" },
             { label: "Convenience", value: "Lazy" },
             { label: "Stressed", value: "Stressed" },
             { label: "Celebrating", value: "Habit" }
           ].map((option) => (
             <button
              key={option.value}
              onClick={() => {
                setTrigger(option.value);
                handleFailedLog(); // Immediately complete after selection for UX speed
              }}
              className="p-4 rounded-xl border border-gray-200 hover:bg-red-50 hover:border-red-200 font-medium"
             >
               {option.label}
             </button>
           ))}
        </div>
      </div>
    );
  }

  if (stage === 'decision') {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 animate-fade-in">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
          <Clock className="w-10 h-10 text-yellow-600" />
        </div>
        
        <h2 className="text-3xl font-bold mb-2">Timer Complete!</h2>
        <p className="text-gray-600 text-center mb-8">You made it through the hardest part.</p>
        
        <div className="bg-gray-50 p-6 rounded-2xl w-full max-w-sm mb-8">
          <p className="font-semibold text-center mb-4">Still want to order delivery?</p>
          <div className="flex gap-4">
            <Button variant="secondary" fullWidth onClick={() => handleDecision(false)}>
              Yes, order
            </Button>
            <Button fullWidth onClick={() => handleDecision(true)}>
              No, I'm good!
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[#f8f5f2] z-50 flex flex-col p-6">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
           <AlertTriangle className="w-5 h-5 text-orange-500"/>
           <span className="font-bold text-orange-700 tracking-wider text-sm">CRAVING INTERVENTION</span>
        </div>
        <button onClick={onCancel} className="p-2 bg-white rounded-full shadow-sm">
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Wait 5 minutes first.</h2>
          <p className="text-gray-600">Let the impulse pass.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 w-full mb-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gray-100">
            <div 
              className="h-full bg-orange-500 transition-all duration-1000 ease-linear"
              style={{ width: `${(timeLeft / 300) * 100}%` }}
            />
          </div>
          
          <div className="text-6xl font-black text-gray-900 font-mono mb-4 mt-4">
            {formatTime(timeLeft)}
          </div>
          
          <p className="text-gray-500 text-sm animate-pulse">
            {MOTIVATIONS[Math.floor((300 - timeLeft) / 50) % MOTIVATIONS.length]}
          </p>
        </div>

        <div className="w-full space-y-4">
           <div className="bg-white p-4 rounded-xl border-l-4 border-red-500 shadow-sm">
              <p className="text-sm text-gray-500 uppercase font-bold text-xs mb-1">If you order now</p>
              <div className="flex items-center gap-3 text-gray-900 font-medium">
                 <DollarSignIcon className="text-red-500 w-4 h-4" />
                 You lose ~${avgOrderCost}
              </div>
              <div className="flex items-center gap-3 text-gray-900 font-medium mt-2">
                 <Frown className="text-red-500 w-4 h-4" />
                 Reset {currentStreak} day streak
              </div>
           </div>

           <div className="text-center pt-4">
             <p className="text-gray-400 text-sm mb-2">Why do you want to order?</p>
             <div className="flex justify-center gap-2 flex-wrap">
                {Object.values(CravingTrigger).slice(0,3).map(t => (
                  <button 
                    key={t}
                    onClick={() => setTrigger(t)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${trigger === t ? 'bg-black text-white border-black' : 'bg-transparent text-gray-500 border-gray-300'}`}
                  >
                    {t}
                  </button>
                ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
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
    <line x1="12" x2="12" y1="2" y2="22"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);
