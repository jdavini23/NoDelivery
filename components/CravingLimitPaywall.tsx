import React from 'react';
import { X, Check, Lock, AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface CravingLimitPaywallProps {
  onClose: () => void;
  onUpgrade: () => void;
}

export const CravingLimitPaywall: React.FC<CravingLimitPaywallProps> = ({ onClose, onUpgrade }) => {
  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-end sm:items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 to-orange-500"></div>

        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-red-500" />
            <span className="font-bold text-gray-900">Daily Limit Reached</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-gray-900">You've used 3/3 free craving delays today</h2>
          <p className="text-gray-600">Right now you REALLY want to order delivery. This is when you need support most.</p>
        </div>

        <div className="space-y-3 mb-6">
          {[
            "Unlimited craving delays",
            "See why you're tempted (trigger patterns)",
            "Never hit a limit again",
            "2.3x higher success rate",
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 shrink-0" />
              <span className="text-gray-700 font-medium text-sm">{item}</span>
            </div>
          ))}
        </div>

        <div className="bg-orange-50 p-3 rounded-xl mb-6 text-center">
          <p className="text-sm text-orange-800 font-semibold">$5.99/month — less than one delivery order</p>
        </div>

        <Button fullWidth onClick={onUpgrade} className="!bg-red-500 hover:!bg-red-600 !text-white !rounded-2xl !py-4 !text-lg !shadow-lg">
          Unlock Pro Now
        </Button>

        <button onClick={onClose} className="w-full text-center text-gray-400 text-sm mt-4 py-2">
          Close — resist without help
        </button>
      </div>
    </div>
  );
};
