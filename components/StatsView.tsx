import React from 'react';
import { AppState } from '../types';
import { Lock, TrendingUp, Calendar as CalIcon, Flame, Target } from 'lucide-react';

interface StatsViewProps {
  state: AppState;
  onUpgrade: () => void;
}

export const StatsView: React.FC<StatsViewProps> = ({ state, onUpgrade }) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const todayDate = now.getDate();

  const dayHistoryMap = new Map<string, typeof state.dayHistory[number]>();
  state.dayHistory.forEach(d => dayHistoryMap.set(d.date, d));

  const getDateString = (day: number) => {
    const m = (month + 1).toString().padStart(2, '0');
    const d = day.toString().padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const totalSuccessful = state.logs.filter(l => l.successful).length;
  const totalCravings = state.logs.length;
  const successRate = totalCravings > 0 ? Math.round((totalSuccessful / totalCravings) * 100) : 0;

  const thisWeekDays = state.dayHistory.filter(d => {
    const date = new Date(d.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return date >= weekAgo && d.deliveryFree;
  }).length;

  const thisMonthDays = state.dayHistory.filter(d => {
    return d.date.startsWith(`${year}-${(month + 1).toString().padStart(2, '0')}`) && d.deliveryFree;
  }).length;

  const last7DaysSavings = (() => {
    const result: { label: string; value: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const record = dayHistoryMap.get(dateStr);
      result.push({
        label: dayNames[d.getDay()],
        value: record?.moneySaved || 0,
      });
    }
    return result;
  })();

  const maxSaving = Math.max(...last7DaysSavings.map(d => d.value), 1);

  const triggerCounts = (() => {
    const counts: Record<string, { total: number; resisted: number }> = {};
    state.logs.forEach(l => {
      if (!counts[l.trigger]) counts[l.trigger] = { total: 0, resisted: 0 };
      counts[l.trigger].total += 1;
      if (l.successful) counts[l.trigger].resisted += 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1].total - a[1].total)
      .slice(0, 5);
  })();

  const totalTriggerCount = triggerCounts.reduce((sum, [, c]) => sum + c.total, 0);

  return (
    <div className="space-y-6 pt-6 pb-24 animate-fade-in">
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

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
          <p className="text-xs font-bold text-gray-400 uppercase mb-1">This Week</p>
          <p className="text-xl font-bold text-gray-900">{thisWeekDays} days clean</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
          <p className="text-xs font-bold text-gray-400 uppercase mb-1">This Month</p>
          <p className="text-xl font-bold text-gray-900">{thisMonthDays} days clean</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <CalIcon className="w-5 h-5 text-gray-500" />
            Activity
          </h3>
          <span className="text-xs font-medium text-gray-400">
            {new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <div key={i} className="text-center text-[10px] font-bold text-gray-400 py-1">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateStr = getDateString(dayNum);
            const record = dayHistoryMap.get(dateStr);
            const isToday = dayNum === todayDate;
            const isFuture = dayNum > todayDate;
            const isSuccess = record?.deliveryFree === true;
            const isFail = record?.deliveryFree === false;

            return (
              <div key={dayNum} className="aspect-square flex items-center justify-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all
                  ${isToday ? 'bg-black text-white ring-2 ring-offset-2 ring-black' :
                    isSuccess ? 'bg-green-100 text-green-700' :
                    isFail ? 'bg-red-100 text-red-600' :
                    isFuture ? 'bg-gray-50 text-gray-300' :
                    'bg-gray-100 text-gray-400'}
                `}>
                  {isSuccess ? '✓' : isFail ? '✗' : dayNum}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-900 mb-4">Last 7 Days Savings</h3>
        <div className="h-32 flex items-end justify-between gap-2 px-1">
          {last7DaysSavings.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className={`w-full rounded-t-md transition-all ${d.value > 0 ? 'bg-green-500' : 'bg-gray-200'}`}
                style={{ height: `${Math.max((d.value / maxSaving) * 100, 4)}%` }}
              />
              <span className="text-[10px] text-gray-500 font-medium">{d.label}</span>
            </div>
          ))}
        </div>
        {state.dayHistory.length > 0 && (
          <p className="text-center text-xs text-gray-400 mt-4">
            Projected: +${(state.settings.avgOrderCost * state.settings.orderFrequency * 4).toFixed(0)} next month
          </p>
        )}
      </div>

      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-900 mb-1">Craving Stats</h3>
        <p className="text-xs text-gray-400 mb-4">Based on {totalCravings} logged cravings</p>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{totalSuccessful}</p>
            <p className="text-xs text-gray-500">Resisted</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{successRate}%</p>
            <p className="text-xs text-gray-500">Success Rate</p>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-orange-200 bg-orange-50/50">
        {state.settings.isPro && triggerCounts.length > 0 ? (
          <div className="p-6">
            <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-500" />
              Trigger Analysis
            </h3>
            <p className="text-xs text-gray-400 mb-4">Why you crave delivery</p>
            <div className="space-y-3">
              {triggerCounts.map(([trigger, counts]) => {
                const pct = totalTriggerCount > 0 ? Math.round((counts.total / totalTriggerCount) * 100) : 0;
                const successPct = counts.total > 0 ? Math.round((counts.resisted / counts.total) * 100) : 0;
                return (
                  <div key={trigger}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{trigger}</span>
                      <span className="text-gray-500">{pct}% · {successPct}% resisted</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-400 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            <div className="p-6 filter blur-sm select-none opacity-50">
              <h3 className="font-bold text-gray-900 mb-4">Trigger Analysis</h3>
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-full border-8 border-orange-400"></div>
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-gray-200 rounded"></div>
                  <div className="h-4 w-24 bg-gray-200 rounded"></div>
                  <div className="h-4 w-28 bg-gray-200 rounded"></div>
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
          </>
        )}
      </div>
    </div>
  );
};
