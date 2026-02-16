import React, { useState } from 'react';
import { UserSettings } from '../types';
import { Button } from './Button';
import { ArrowRight, DollarSign, TrendingUp, Bell, Calendar, Target, Check, Star } from 'lucide-react';

interface OnboardingProps {
  onComplete: (settings: Partial<UserSettings>) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    avgOrderCost: 25,
    orderFrequency: 4,
    goals: [] as string[],
    notificationsEnabled: false,
    lastOrderDate: new Date().toISOString(),
    startTrial: true
  });

  const GOAL_OPTIONS = [
    "Saving money",
    "Eating healthier",
    "Losing weight",
    "Breaking bad habits",
    "Reducing waste"
  ];

  const calculateYearlyWasted = () => {
    return formData.avgOrderCost * formData.orderFrequency * 52;
  };

  const handleNext = () => {
    setStep(prev => prev + 1);
  };

  const toggleGoal = (goal: string) => {
    if (formData.goals.includes(goal)) {
      setFormData(prev => ({ ...prev, goals: prev.goals.filter(g => g !== goal) }));
    } else {
      setFormData(prev => ({ ...prev, goals: [...prev.goals, goal] }));
    }
  };

  const handleFinish = () => {
    // Calculate initial streak based on lastOrderDate
    const lastOrder = new Date(formData.lastOrderDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastOrder.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

    onComplete({
      avgOrderCost: formData.avgOrderCost,
      orderFrequency: formData.orderFrequency,
      startDate: new Date().toISOString(), // App start date
      lastOrderDate: formData.lastOrderDate,
      isOnboarded: true,
      goals: formData.goals,
      notificationsEnabled: formData.notificationsEnabled,
      isPro: formData.startTrial // Start with Pro if they accepted trial
    });
  };

  // Helper for quick date selection
  const setLastOrderDaysAgo = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    setFormData({ ...formData, lastOrderDate: d.toISOString() });
    handleNext();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6 bg-white max-w-md mx-auto relative">
      
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
         <div 
           className="h-full bg-black transition-all duration-500" 
           style={{ width: `${(step / 7) * 100}%` }}
         />
      </div>

      {/* Screen 1.1: Welcome */}
      {step === 1 && (
        <div className="space-y-8 text-center animate-fade-in w-full">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">👋</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome to NoDelivery</h1>
          <div className="space-y-4 text-left bg-gray-50 p-6 rounded-2xl">
             <div className="flex items-center gap-3">
               <DollarSign className="w-5 h-5 text-green-600"/>
               <span className="text-gray-700">Save thousands per year</span>
             </div>
             <div className="flex items-center gap-3">
               <Target className="w-5 h-5 text-red-600"/>
               <span className="text-gray-700">Break the delivery habit</span>
             </div>
             <div className="flex items-center gap-3">
               <TrendingUp className="w-5 h-5 text-blue-600"/>
               <span className="text-gray-700">Build your streak</span>
             </div>
          </div>
          <p className="text-sm text-gray-400">This is a 60-second setup. Let's go.</p>
          <Button fullWidth onClick={handleNext}>Continue</Button>
        </div>
      )}

      {/* Screen 1.2: Frequency */}
      {step === 2 && (
        <div className="space-y-8 w-full animate-fade-in">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">How often do you order?</h2>
            <p className="text-gray-500">This just helps calculate savings.</p>
          </div>

          <div className="space-y-3">
            {[
              { label: "Multiple times per day", val: 14 },
              { label: "Once per day", val: 7 },
              { label: "4-6 times per week", val: 5 },
              { label: "2-3 times per week", val: 2.5 },
              { label: "Once per week or less", val: 1 },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => setFormData({ ...formData, orderFrequency: opt.val })}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all flex justify-between items-center ${
                  formData.orderFrequency === opt.val 
                    ? 'border-black bg-gray-50' 
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <span className="font-medium">{opt.label}</span>
                {formData.orderFrequency === opt.val && <Check className="w-5 h-5 text-black" />}
              </button>
            ))}
          </div>

          <Button fullWidth onClick={handleNext}>Next</Button>
        </div>
      )}

      {/* Screen 1.3: Cost */}
      {step === 3 && (
        <div className="space-y-8 w-full animate-fade-in">
           <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">Cost per order?</h2>
            <p className="text-gray-500">Includes fees and tip.</p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl text-center">
            <span className="text-5xl font-bold text-gray-900">${formData.avgOrderCost}</span>
            <p className="text-sm text-gray-500 mt-2">per order</p>
          </div>

          <input
            type="range"
            min="10"
            max="60"
            step="1"
            value={formData.avgOrderCost}
            onChange={(e) => setFormData({ ...formData, avgOrderCost: parseInt(e.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
          />

          <div className="flex justify-between gap-2">
            {[15, 20, 25, 30].map(val => (
               <button 
                key={val} 
                onClick={() => setFormData({ ...formData, avgOrderCost: val })}
                className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200"
               >
                 ${val}
               </button>
            ))}
          </div>

          <div className="bg-red-50 p-4 rounded-xl text-center">
             <p className="text-red-600 text-sm font-semibold uppercase tracking-wider mb-1">Yearly Waste</p>
             <p className="text-3xl font-bold text-red-900">${calculateYearlyWasted().toLocaleString()}</p>
          </div>

          <Button fullWidth onClick={handleNext}>Next</Button>
        </div>
      )}

      {/* Screen 1.4: Goals */}
      {step === 4 && (
        <div className="space-y-8 w-full animate-fade-in">
           <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">Why are you quitting?</h2>
            <p className="text-gray-500">Select all that apply.</p>
          </div>

          <div className="space-y-3">
             {GOAL_OPTIONS.map(goal => (
               <button
                 key={goal}
                 onClick={() => toggleGoal(goal)}
                 className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-3 ${
                    formData.goals.includes(goal)
                      ? 'border-black bg-gray-50' 
                      : 'border-gray-100 hover:border-gray-200'
                 }`}
               >
                 <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${formData.goals.includes(goal) ? 'border-black bg-black text-white' : 'border-gray-300'}`}>
                    {formData.goals.includes(goal) && <Check className="w-3 h-3" />}
                 </div>
                 <span className="font-medium">{goal}</span>
               </button>
             ))}
          </div>

          <Button fullWidth onClick={handleNext} disabled={formData.goals.length === 0}>Next</Button>
        </div>
      )}

      {/* Screen 1.5: Notifications */}
      {step === 5 && (
        <div className="space-y-8 w-full text-center animate-fade-in">
           <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Bell className="w-10 h-10 text-blue-600" />
          </div>
          
          <div className="text-left space-y-4">
             <h2 className="text-2xl font-bold text-gray-900 text-center">Stay on track</h2>
             <ul className="space-y-3">
                {[
                  "Daily check-in reminders (9pm)",
                  "Meal prep reminders (Sunday 4pm)",
                  "Encouragement when tempted"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <Check className="w-5 h-5 text-blue-500" />
                    {item}
                  </li>
                ))}
             </ul>
             <p className="text-xs text-gray-400 text-center pt-4">We will NOT spam you.</p>
          </div>

          <Button fullWidth onClick={() => {
            setFormData({ ...formData, notificationsEnabled: true });
            // In a real app, request permission here
            handleNext();
          }}>Enable Notifications</Button>
          
          <button onClick={handleNext} className="text-gray-500 text-sm font-medium">Skip for now</button>
        </div>
      )}

      {/* Screen 1.6: Last Order Date */}
      {step === 6 && (
        <div className="space-y-8 w-full animate-fade-in">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">Last delivery order?</h2>
            <p className="text-gray-500">Be honest - we're building trust here.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button onClick={() => setLastOrderDaysAgo(0)} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-black font-semibold">Today</button>
             <button onClick={() => setLastOrderDaysAgo(1)} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-black font-semibold">Yesterday</button>
             <button onClick={() => setLastOrderDaysAgo(2)} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-black font-semibold">2 days ago</button>
             <button onClick={() => setLastOrderDaysAgo(3)} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-black font-semibold">3+ days</button>
          </div>
          
          <div className="bg-orange-50 p-4 rounded-xl flex items-start gap-3">
             <Calendar className="w-5 h-5 text-orange-600 mt-1 shrink-0" />
             <p className="text-sm text-orange-800 leading-relaxed">Setting an accurate date helps you feel proud of the streak you've already built.</p>
          </div>
        </div>
      )}

      {/* Screen 1.7: Free Trial Offer */}
      {step === 7 && (
        <div className="space-y-6 w-full text-center animate-fade-in">
           <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
            <Star className="w-10 h-10 text-yellow-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900">You're starting with<br/>7 days of Pro!</h2>
          <p className="text-gray-600">Experience everything for free.</p>
          
          <div className="bg-gray-50 rounded-2xl p-6 text-left space-y-3">
             {[
               "Unlimited craving support",
               "Trigger pattern analysis",
               "Advanced money stats",
               "Shareable progress cards"
             ].map((feat, i) => (
               <div key={i} className="flex items-center gap-3">
                  <div className="bg-black rounded-full p-1"><Check className="w-3 h-3 text-white" /></div>
                  <span className="font-medium text-gray-800">{feat}</span>
               </div>
             ))}
          </div>

          <div className="space-y-3">
            <Button fullWidth onClick={() => {
              setFormData({...formData, startTrial: true});
              handleFinish();
            }}>Start Free Trial</Button>
            
            <p className="text-xs text-gray-400">
               After 7 days: $5.99/mo or stay free. No credit card required now.
            </p>
            
            <button 
              onClick={() => {
                setFormData({...formData, startTrial: false});
                handleFinish();
              }} 
              className="text-gray-400 text-sm pt-2"
            >
              No thanks, continue with Free
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
