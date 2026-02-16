import React from 'react';
import { AppState } from '../types';
import { Lock, TrendingUp, Calendar as CalIcon, Flame } from 'lucide-react';

interface StatsViewProps {
  state: AppState;
  onUpgrade: () => void;
}

export const StatsView: React.FC<StatsViewProps> = ({ state, onUpgrade }) => {
  // Mock calendar generation for visual
  const daysInMonth = 30;
  const currentDay = Math.min(state.streak.currentStreak, 30); // Simple visual logic
  
  return (
    <div className="space-y-6 pt-6 pb-24 animate-fade-in">
      
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex items-center gap-2 mb-2">
             <Flame className="w-4 h-4 text-orange-500" />
             <span className="text-xs font-bold uppercase text-gray-400">Current</span>
           </div>
           <p className="text-2xl font-black text-gray-900">{state.streak.currentStreak} Days</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex items-center gap-2 mb-2">
             <TrendingUp className="w-4 h-4 text-green-500" />
             <span className="text-xs font-bold uppercase text-gray-400">Saved</span>
           </div>
           <p className="text-2xl font-black text-gray-900">${state.streak.totalMoneySaved.toFixed(0)}</p>
        </div>
      </div>

      {/* Streak Calendar */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
           <h3 className="font-bold text-gray-900 flex items-center gap-2">
             <CalIcon className="w-5 h-5 text-gray-500" />
             Activity
           </h3>
           <span className="text-xs font-medium text-gray-400">This Month</span>
        </div>
        
        <div className="grid grid-cols-7 gap-2">
           {Array.from({ length: daysInMonth }).map((_, i) => {
             const dayNum = i + 1;
             // Mock logic: last X days are green
             const isActive = dayNum > (30 - state.streak.currentStreak);
             const isToday = dayNum === 30; // Pretend today is end of month for visual
             
             return (
               <div key={i} className="aspect-square flex flex-col items-center justify-center">
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all
                   ${isToday ? 'bg-black text-white ring-2 ring-offset-2 ring-black' : 
                     isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}
                 `}>
                   {dayNum}
                 </div>
               </div>
             );
           })}
        </div>
      </div>

      {/* Money Chart Placeholder */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
         <h3 className="font-bold text-gray-900 mb-4">Savings Growth</h3>
         <div className="h-32 flex items-end justify-between gap-1 px-2">
            {[10, 25, 40, 35, 50, 65, 80].map((h, i) => (
               <div key={i} className="w-full bg-green-500 rounded-t-sm opacity-20" style={{ height: `${h}%` }}></div>
            ))}
         </div>
         <p className="text-center text-xs text-gray-400 mt-4"> Projected: +${(state.settings.avgOrderCost * state.settings.orderFrequency * 4).toFixed(0)} next month</p>
      </div>

      {/* Trigger Analysis (Pro) */}
      <div className="relative overflow-hidden rounded-3xl border border-orange-200 bg-orange-50/50">
        <div className="p-6 filter blur-sm select-none opacity-50">
           <h3 className="font-bold text-gray-900 mb-4">Trigger Analysis</h3>
           <div className="flex gap-4">
              <div className="w-24 h-24 rounded-full border-8 border-orange-400"></div>
              <div className="space-y-2">
                 <div className="h-4 w-32 bg-gray-200 rounded"></div>
                 <div className="h-4 w-24 bg-gray-200 rounded"></div>
              </div>
           </div>
        </div>
        
        {!state.settings.isPro && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/60 p-6 text-center backdrop-blur-sm">
             <div className="bg-orange-100 p-3 rounded-full mb-3">
               <Lock className="w-6 h-6 text-orange-600" />
             </div>
             <h4 className="font-bold text-gray-900">Unlock Insights</h4>
             <p className="text-xs text-gray-600 mb-4 px-4">See exactly when and why you crave delivery.</p>
             <button 
               onClick={onUpgrade}
               className="bg-black text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg transform active:scale-95 transition-transform"
             >
               Unlock Pro
             </button>
          </div>
        )}
      </div>
    </div>
  );
};
