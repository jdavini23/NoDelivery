import React, { useState, useEffect } from 'react';
import { Onboarding } from './components/Onboarding';
import { CravingTimer } from './components/CravingTimer';
import { CheckInModal } from './components/CheckInModal';
import { PaywallModal } from './components/PaywallModal';
import { StatsView } from './components/StatsView';
import { SettingsView } from './components/SettingsView';
import { Button } from './components/Button';
import { getAppState, saveAppState } from './services/storageService';
import { AppState, UserSettings, CravingLog } from './types';
import { Flame, Wallet, History, Home, BarChart2, Settings, AlertCircle, TrendingUp, Lock } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'stats' | 'settings'>('home');
  
  // Modals state
  const [isCravingMode, setIsCravingMode] = useState(false);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Initial Load
  useEffect(() => {
    const loadedState = getAppState();
    setState(loadedState);

    if (loadedState.settings.isOnboarded) {
      const today = new Date().toISOString().split('T')[0];
      if (loadedState.streak.lastCheckInDate !== today) {
         if (!loadedState.streak.lastCheckInDate || loadedState.streak.lastCheckInDate < today) {
            setShowCheckIn(true);
         }
      }
    }
  }, []);

  useEffect(() => {
    if (state) {
      saveAppState(state);
    }
  }, [state]);

  const handleOnboardingComplete = (newSettings: Partial<UserSettings>) => {
    if (!state) return;
    
    // Calculate initial streak if lastOrderDate is set
    let initialStreak = 1;
    if (newSettings.lastOrderDate) {
       const last = new Date(newSettings.lastOrderDate);
       const now = new Date();
       const diff = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
       initialStreak = Math.max(0, diff);
    }

    const newState = {
      ...state,
      settings: { ...state.settings, ...newSettings },
      streak: { ...state.streak, lastCheckInDate: new Date().toISOString().split('T')[0], currentStreak: initialStreak }
    };
    setState(newState);
  };

  const handleCravingComplete = (success: boolean, trigger: string = "Unknown") => {
    if (!state) return;
    setIsCravingMode(false);

    const newLog: CravingLog = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      trigger,
      successful: success
    };

    let newStreak = { ...state.streak };
    
    if (success) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      newStreak.cravingsResisted += 1;
      newStreak.totalMoneySaved += state.settings.avgOrderCost; 
    } else {
      newStreak.currentStreak = 0; 
      // Logic for reset date to today
      const today = new Date().toISOString();
      setState(prev => prev ? ({ ...prev, settings: { ...prev.settings, lastOrderDate: today }}) : null);
    }

    setState({
      ...state,
      streak: newStreak,
      logs: [newLog, ...state.logs]
    });
  };

  const handleCheckIn = (didOrder: boolean) => {
    if (!state) return;
    setShowCheckIn(false);
    
    const today = new Date().toISOString().split('T')[0];
    const newStreak = { ...state.streak };
    
    if (didOrder) {
      newStreak.currentStreak = 0;
      newStreak.lastCheckInDate = today;
      // Update last order date in settings
      const newState = { ...state, settings: { ...state.settings, lastOrderDate: new Date().toISOString() }, streak: newStreak };
      setState(newState);
      return;
    } else {
      newStreak.currentStreak += 1;
      if (newStreak.currentStreak > newStreak.bestStreak) {
        newStreak.bestStreak = newStreak.currentStreak;
      }
      newStreak.lastCheckInDate = today;
      newStreak.totalMoneySaved += (state.settings.avgOrderCost * state.settings.orderFrequency) / 7;
    }

    setState({
      ...state,
      streak: newStreak
    });
  };

  const handleUpgrade = () => {
    if(!state) return;
    setState({
        ...state,
        settings: { ...state.settings, isPro: true }
    });
    setShowPaywall(false);
  };

  const handleReset = () => {
    if(!state) return;
    if(window.confirm("Are you sure you want to reset your streak to 0?")) {
        setState({
            ...state,
            streak: { ...state.streak, currentStreak: 0 },
            settings: { ...state.settings, lastOrderDate: new Date().toISOString() }
        });
    }
  }

  if (!state) return null; 

  if (!state.settings.isOnboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-gray-900 relative flex flex-col">
      
      {/* Top Header (Dynamic based on Tab) */}
      <header className="px-6 pt-8 pb-2 flex justify-between items-center bg-[#fcfcfc]/90 backdrop-blur-md sticky top-0 z-10">
        <div>
          <h1 className="text-xl font-bold">NoDelivery</h1>
          <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
             {activeTab === 'home' ? 'Dashboard' : activeTab === 'stats' ? 'Your Progress' : 'Settings'}
          </p>
        </div>
        {activeTab === 'home' && (
           <button onClick={() => setShowCheckIn(true)} className="text-xs font-bold bg-gray-100 px-3 py-2 rounded-full text-gray-600">
             Check In
           </button>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-6 max-w-lg mx-auto w-full overflow-y-auto no-scrollbar pb-24">
        
        {activeTab === 'home' && (
          <div className="space-y-6 pt-4 animate-fade-in">
             {/* Main Streak Card */}
             <div 
               className="bg-white border border-gray-100 shadow-xl shadow-orange-500/10 rounded-3xl p-6 relative overflow-hidden active:scale-[0.98] transition-transform cursor-pointer"
               onClick={() => setActiveTab('stats')}
             >
                <div className="absolute top-0 right-0 p-4 opacity-5">
                   <Flame className="w-40 h-40 text-black" />
                </div>
                <div className="relative z-10 text-center py-4">
                   <p className="text-gray-500 font-medium uppercase tracking-widest text-xs mb-2">Current Streak</p>
                   <div className="flex items-center justify-center gap-2 mb-2">
                      <span className="text-7xl font-black tracking-tighter text-gray-900">{state.streak.currentStreak}</span>
                      <Flame className="w-10 h-10 text-orange-500 fill-orange-500 animate-pulse" />
                   </div>
                   <p className="text-orange-600 font-bold text-sm bg-orange-50 inline-block px-3 py-1 rounded-full">
                      Best: {state.streak.bestStreak} days
                   </p>
                </div>
             </div>

             {/* Money Saved */}
             <div className="bg-black text-white rounded-3xl p-6 shadow-xl shadow-black/10 flex justify-between items-center">
                 <div>
                   <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Money Saved</p>
                   <p className="text-3xl font-bold">${state.streak.totalMoneySaved.toFixed(0)}</p>
                 </div>
                 <div className="bg-white/10 p-3 rounded-full">
                    <Wallet className="w-6 h-6 text-green-400" />
                 </div>
             </div>

             {/* Craving Button */}
             <div className="py-2">
               <Button 
                 variant="danger" 
                 fullWidth 
                 className="shadow-red-500/20 shadow-xl py-6 text-lg relative overflow-hidden group"
                 onClick={() => setIsCravingMode(true)}
               >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <AlertCircle className="w-6 h-6" />
                    I'm Craving Delivery
                  </span>
               </Button>
               <p className="text-center text-xs text-gray-400 mt-3 font-medium">Tap if tempted - we'll help you through it</p>
             </div>

             {/* Quick Stats Row */}
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col justify-between">
                   <div className="bg-blue-50 w-8 h-8 rounded-full flex items-center justify-center text-blue-500 mb-2">
                      <History className="w-4 h-4"/>
                   </div>
                   <div>
                      <span className="text-2xl font-bold">{state.streak.cravingsResisted}</span>
                      <p className="text-xs text-gray-500 font-medium">Resisted</p>
                   </div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col justify-between opacity-60">
                   <div className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center text-gray-500 mb-2">
                      <TrendingUp className="w-4 h-4"/>
                   </div>
                   <div>
                      <span className="text-2xl font-bold">--</span>
                      <p className="text-xs text-gray-500 font-medium">Trends (Pro)</p>
                   </div>
                </div>
             </div>
          </div>
        )}

        {activeTab === 'stats' && (
           <StatsView state={state} onUpgrade={() => setShowPaywall(true)} />
        )}

        {activeTab === 'settings' && (
           <SettingsView state={state} onUpgrade={() => setShowPaywall(true)} onReset={handleReset} />
        )}

      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 px-6 py-4 pb-8 flex justify-between items-center z-40 shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
         <button 
           onClick={() => setActiveTab('home')}
           className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-black' : 'text-gray-400'}`}
         >
            <Home className={`w-6 h-6 ${activeTab === 'home' ? 'fill-black' : ''}`} />
            <span className="text-[10px] font-bold tracking-wide">Home</span>
         </button>
         <button 
           onClick={() => setActiveTab('stats')}
           className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'stats' ? 'text-black' : 'text-gray-400'}`}
         >
            <BarChart2 className={`w-6 h-6 ${activeTab === 'stats' ? 'fill-black' : ''}`} />
            <span className="text-[10px] font-bold tracking-wide">Stats</span>
         </button>
         <button 
           onClick={() => setActiveTab('settings')}
           className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'settings' ? 'text-black' : 'text-gray-400'}`}
         >
            <Settings className={`w-6 h-6 ${activeTab === 'settings' ? 'fill-black' : ''}`} />
            <span className="text-[10px] font-bold tracking-wide">Settings</span>
         </button>
      </div>

      {/* Confetti Overlay */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-start justify-center pt-20">
          <div className="text-6xl animate-bounce">🎉</div>
        </div>
      )}

      {/* Modals */}
      {isCravingMode && (
        <CravingTimer 
          currentStreak={state.streak.currentStreak}
          avgOrderCost={state.settings.avgOrderCost}
          onCancel={() => setIsCravingMode(false)}
          onComplete={handleCravingComplete}
        />
      )}

      {showCheckIn && (
        <CheckInModal onCheckIn={handleCheckIn} />
      )}

      <PaywallModal 
        isOpen={showPaywall && !state.settings.isPro} 
        onClose={() => setShowPaywall(false)}
        onUpgrade={handleUpgrade}
      />
    </div>
  );
};

export default App;
