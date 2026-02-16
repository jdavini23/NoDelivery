import React from 'react';
import { X, Check, Lock } from 'lucide-react';
import { Button } from './Button';

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({ isOpen, onClose, onUpgrade }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-end sm:items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md p-6 shadow-2xl relative overflow-hidden">
        
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-500"></div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">PRO</span>
            <span className="font-bold text-gray-900">Unlock Full Potential</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-4 text-gray-900 leading-tight">
          Quit delivery for good with <span className="text-orange-500">Unlimited Access</span>
        </h2>

        <div className="space-y-3 mb-8">
           {[
             "Unlimited craving interventions (vs 3/day)",
             "Detailed trigger analysis & patterns",
             "Shareable progress cards for TikTok/Insta",
             "Advanced money stats & projections"
           ].map((item, idx) => (
             <div key={idx} className="flex items-start gap-3">
               <Check className="w-5 h-5 text-green-500 shrink-0" />
               <span className="text-gray-600 font-medium text-sm">{item}</span>
             </div>
           ))}
        </div>

        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 mb-6 text-center">
           <p className="text-sm text-orange-800 font-semibold mb-1">Total ROI Guarantee</p>
           <p className="text-xs text-orange-600">Save just one delivery and this pays for itself.</p>
        </div>

        <Button fullWidth onClick={onUpgrade} className="bg-gradient-to-r from-gray-900 to-black shadow-lg shadow-gray-200">
           Unlock Pro for $5.99/mo
        </Button>
        
        <p className="text-center text-xs text-gray-400 mt-4">No commitment. Cancel anytime.</p>
      </div>
    </div>
  );
};
