import React from 'react';
import { Button } from './Button';
import { Check, X } from 'lucide-react';

interface CheckInModalProps {
  onCheckIn: (didOrder: boolean) => void;
}

export const CheckInModal: React.FC<CheckInModalProps> = ({ onCheckIn }) => {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-sm p-8 shadow-2xl transform transition-transform duration-300">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Daily Check-In 🔥</h2>
          <p className="text-gray-600">Did you order delivery yesterday?</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <button 
             onClick={() => onCheckIn(false)}
             className="flex flex-col items-center justify-center gap-3 p-6 bg-green-50 rounded-2xl border-2 border-green-100 hover:border-green-500 hover:bg-green-100 transition-all"
           >
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                <Check className="w-6 h-6" />
              </div>
              <span className="font-bold text-green-800">No, I didn't!</span>
           </button>

           <button 
             onClick={() => onCheckIn(true)}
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
};
