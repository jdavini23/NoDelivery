import React, { useState, useEffect } from 'react';
import { Onboarding } from './components/Onboarding';
import { CravingTimer } from './components/CravingTimer';
import { CheckInModal } from './components/CheckInModal';
import { PaywallModal } from './components/PaywallModal';
import { CravingLimitPaywall } from './components/CravingLimitPaywall';
import { MilestoneModal, MILESTONES } from './components/MilestoneModal';
import { StatsView } from './components/StatsView';
import { SettingsView } from './components/SettingsView';
import { Button } from './components/Button';
import { getAppState, saveAppState, getTodayString, getCravingsToday } from './services/storageService';
import { AppState, UserSettings, CravingLog, DayRecord } from './types';
import { Flame, Wallet, History, Home, BarChart2, Settings, AlertCircle, TrendingUp } from 'lucide-react';

const FREE_CRAVING_LIMIT = 3;

const App: React.FC = () => {
  const [state, setState] = useState<AppState | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'stats' | 'settings'>('home');

  const [isCravingMode, setIsCravingMode] = useState(false);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showCravingLimit, setShowCravingLimit] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [milestoneToShow, setMilestoneToShow] = useState<number | null>(null);

  useEffect(() => {
    const loadedState = getAppState();
    setState(loadedState);

    if (loadedState.settings.isOnboarded) {
      const today = getTodayString();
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

  const checkMilestone = (streak: number, lastMilestone: number): number | null => {
    for (const m of MILESTONES) {
      if (streak >= m && lastMilestone < m) {
        return m;
      }
    }
    return null;
  };

  const handleOnboardingComplete = (newSettings: Partial<UserSettings>) => {
    if (!state) return;

    let initialStreak = 1;
    if (newSettings.lastOrderDate) {
      const last = new Date(newSettings.lastOrderDate);
      const now = new Date();
      const diff = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
      initialStreak = Math.max(0, diff);
    }

    const today = getTodayString();
    const newState: AppState = {
      ...state,
      settings: { ...state.settings, ...newSettings, trialStartDate: new Date().toISOString() },
      streak: { ...state.streak, lastCheckInDate: today, currentStreak: initialStreak },
    };
    setState(newState);
  };

  const handleCravingButtonClick = () => {
    if (!state) return;

    if (!state.settings.isPro) {
      const todayCravings = getCravingsToday(state);
      if (todayCravings >= FREE_CRAVING_LIMIT) {
        setShowCravingLimit(true);
        return;
      }
    }
    setIsCravingMode(true);
  };

  const handleCravingComplete = (success: boolean, trigger: string = "Unknown", defeatReason?: string) => {
    if (!state) return;
    setIsCravingMode(false);

    const today = getTodayString();
    const newLog: CravingLog = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      date: today,
      trigger,
      successful: success,
      defeatReason,
    };

    let newStreak = { ...state.streak };
    let newSettings = { ...state.settings };
    let newDayHistory = [...state.dayHistory];

    if (success) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      newStreak.cravingsResisted += 1;
      newStreak.totalMoneySaved += state.settings.avgOrderCost;
    } else {
      if (newStreak.currentStreak > 0) {
        newStreak.streakHistory = [
          ...newStreak.streakHistory,
          {
            startDate: newSettings.lastOrderDate?.split('T')[0] || today,
            endDate: today,
            length: newStreak.currentStreak,
          },
        ];
      }
      newStreak.currentStreak = 0;
      newStreak.totalResets += 1;
      newSettings.lastOrderDate = new Date().toISOString();

      const existingIdx = newDayHistory.findIndex(d => d.date === today);
      if (existingIdx >= 0) {
        const existing = newDayHistory[existingIdx];
        if (existing.deliveryFree && existing.moneySaved > 0) {
          newStreak.totalMoneySaved = Math.max(0, newStreak.totalMoneySaved - existing.moneySaved);
        }
        newDayHistory[existingIdx] = {
          ...existing,
          deliveryFree: false,
          moneySaved: 0,
          moneySpent: existing.moneySpent + state.settings.avgOrderCost,
        };
      } else {
        newDayHistory.push({
          date: today,
          checkedIn: false,
          deliveryFree: false,
          moneySaved: 0,
          moneySpent: state.settings.avgOrderCost,
        });
      }
    }

    setState({
      ...state,
      settings: newSettings,
      streak: newStreak,
      logs: [newLog, ...state.logs],
      dayHistory: newDayHistory,
    });
  };

  const handleCheckIn = (didOrder: boolean, failReason?: string, amountSpent?: number) => {
    if (!state) return;
    setShowCheckIn(false);

    const today = getTodayString();
    let newStreak = { ...state.streak };
    let newSettings = { ...state.settings };
    let newDayHistory = [...state.dayHistory];
    let newLastMilestone = state.lastMilestone;

    const existingIdx = newDayHistory.findIndex(d => d.date === today);

    if (didOrder) {
      if (newStreak.currentStreak > 0) {
        newStreak.streakHistory = [
          ...newStreak.streakHistory,
          {
            startDate: newSettings.lastOrderDate?.split('T')[0] || today,
            endDate: today,
            length: newStreak.currentStreak,
          },
        ];
      }
      newStreak.currentStreak = 0;
      newStreak.totalResets += 1;
      newStreak.lastCheckInDate = today;
      newSettings.lastOrderDate = new Date().toISOString();

      const failRecord: DayRecord = {
        date: today,
        checkedIn: true,
        deliveryFree: false,
        moneySaved: 0,
        moneySpent: amountSpent || state.settings.avgOrderCost,
        failReason,
      };

      if (existingIdx >= 0) {
        const existing = newDayHistory[existingIdx];
        if (existing.deliveryFree && existing.moneySaved > 0) {
          newStreak.totalMoneySaved = Math.max(0, newStreak.totalMoneySaved - existing.moneySaved);
        }
        newDayHistory[existingIdx] = { ...failRecord, moneySpent: failRecord.moneySpent + (existing.moneySpent || 0) };
      } else {
        newDayHistory.push(failRecord);
      }
    } else {
      newStreak.currentStreak += 1;
      if (newStreak.currentStreak > newStreak.bestStreak) {
        newStreak.bestStreak = newStreak.currentStreak;
      }
      newStreak.lastCheckInDate = today;
      const dailySaving = (state.settings.avgOrderCost * state.settings.orderFrequency) / 7;
      newStreak.totalMoneySaved += dailySaving;

      const successRecord: DayRecord = {
        date: today,
        checkedIn: true,
        deliveryFree: true,
        moneySaved: dailySaving,
        moneySpent: 0,
      };

      if (existingIdx >= 0) {
        newDayHistory[existingIdx] = { ...newDayHistory[existingIdx], ...successRecord };
      } else {
        newDayHistory.push(successRecord);
      }

      const milestone = checkMilestone(newStreak.currentStreak, newLastMilestone);
      if (milestone) {
        newLastMilestone = milestone;
        setTimeout(() => setMilestoneToShow(milestone), 500);
      }
    }

    setState({
      ...state,
      settings: newSettings,
      streak: newStreak,
      dayHistory: newDayHistory,
      lastMilestone: newLastMilestone,
    });
  };

  const handleUpgrade = () => {
    if (!state) return;
    setState({
      ...state,
      settings: { ...state.settings, isPro: true },
    });
    setShowPaywall(false);
    setShowCravingLimit(false);
  };

  const handleSettingsChange = (updates: Partial<UserSettings>) => {
    if (!state) return;
    setState({
      ...state,
      settings: { ...state.settings, ...updates },
    });
  };

  const handleReset = () => {
    if (!state) return;
    if (window.confirm("Are you sure you want to reset your streak to 0?")) {
      const newStreak = { ...state.streak };
      if (newStreak.currentStreak > 0) {
        newStreak.streakHistory = [
          ...newStreak.streakHistory,
          {
            startDate: state.settings.lastOrderDate?.split('T')[0] || getTodayString(),
            endDate: getTodayString(),
            length: newStreak.currentStreak,
          },
        ];
      }
      newStreak.currentStreak = 0;
      newStreak.totalResets += 1;
      setState({
        ...state,
        streak: newStreak,
        settings: { ...state.settings, lastOrderDate: new Date().toISOString() },
        lastMilestone: 0,
      });
    }
  };

  if (!state) return null;

  if (!state.settings.isOnboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const todayCravings = getCravingsToday(state);
  const cravingsLeft = state.settings.isPro ? Infinity : Math.max(0, FREE_CRAVING_LIMIT - todayCravings);

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-gray-900 relative flex flex-col">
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

      <main className="flex-1 px-6 max-w-lg mx-auto w-full overflow-y-auto no-scrollbar pb-24">
        {activeTab === 'home' && (
          <div className="space-y-6 pt-4 animate-fade-in">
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

            <div className="bg-black text-white rounded-3xl p-6 shadow-xl shadow-black/10 flex justify-between items-center">
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Money Saved</p>
                <p className="text-3xl font-bold">${state.streak.totalMoneySaved.toFixed(0)}</p>
              </div>
              <div className="bg-white/10 p-3 rounded-full">
                <Wallet className="w-6 h-6 text-green-400" />
              </div>
            </div>

            <div className="py-2">
              <Button
                variant="danger"
                fullWidth
                className="shadow-red-500/20 shadow-xl py-6 text-lg relative overflow-hidden group"
                onClick={handleCravingButtonClick}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <AlertCircle className="w-6 h-6" />
                  I'm Craving Delivery
                </span>
              </Button>
              <p className="text-center text-xs text-gray-400 mt-3 font-medium">
                {state.settings.isPro
                  ? 'Tap if tempted — we\'ll help you through it'
                  : `${cravingsLeft} of ${FREE_CRAVING_LIMIT} free uses left today`}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col justify-between">
                <div className="bg-blue-50 w-8 h-8 rounded-full flex items-center justify-center text-blue-500 mb-2">
                  <History className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-2xl font-bold">{state.streak.cravingsResisted}</span>
                  <p className="text-xs text-gray-500 font-medium">Resisted</p>
                </div>
              </div>
              <div
                className={`bg-white p-4 rounded-2xl border border-gray-100 flex flex-col justify-between ${!state.settings.isPro ? 'opacity-60 cursor-pointer' : ''}`}
                onClick={() => !state.settings.isPro && setShowPaywall(true)}
              >
                <div className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center text-gray-500 mb-2">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-2xl font-bold">{state.settings.isPro && state.logs.length > 0 ? `${Math.round((state.streak.cravingsResisted / state.logs.length) * 100)}%` : '--'}</span>
                  <p className="text-xs text-gray-500 font-medium">{state.settings.isPro ? 'Success Rate' : 'Trends (Pro)'}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <StatsView state={state} onUpgrade={() => setShowPaywall(true)} />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            state={state}
            onUpgrade={() => setShowPaywall(true)}
            onReset={handleReset}
            onSettingsChange={handleSettingsChange}
          />
        )}
      </main>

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

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-start justify-center pt-20">
          <div className="text-6xl animate-bounce">🎉</div>
        </div>
      )}

      {isCravingMode && (
        <CravingTimer
          currentStreak={state.streak.currentStreak}
          avgOrderCost={state.settings.avgOrderCost}
          totalMoneySaved={state.streak.totalMoneySaved}
          onCancel={() => setIsCravingMode(false)}
          onComplete={handleCravingComplete}
        />
      )}

      {showCheckIn && (
        <CheckInModal
          onCheckIn={handleCheckIn}
          currentStreak={state.streak.currentStreak}
          avgOrderCost={state.settings.avgOrderCost}
          totalMoneySaved={state.streak.totalMoneySaved}
        />
      )}

      {showCravingLimit && (
        <CravingLimitPaywall
          onClose={() => setShowCravingLimit(false)}
          onUpgrade={handleUpgrade}
        />
      )}

      {milestoneToShow && (
        <MilestoneModal
          streak={milestoneToShow}
          totalSaved={state.streak.totalMoneySaved}
          cravingsResisted={state.streak.cravingsResisted}
          onClose={() => setMilestoneToShow(null)}
        />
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
