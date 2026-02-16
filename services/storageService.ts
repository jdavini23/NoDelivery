import { AppState, UserSettings, StreakData } from '../types';

const STORAGE_KEY = 'nodelivery_app_data_v3';
const OLD_STORAGE_KEY = 'nodelivery_app_data_v2';

const DEFAULT_SETTINGS: UserSettings = {
  isOnboarded: false,
  name: '',
  avgOrderCost: 25,
  orderFrequency: 3,
  startDate: new Date().toISOString(),
  lastOrderDate: new Date().toISOString(),
  currency: '$',
  isPro: false,
  trialStartDate: new Date().toISOString(),
  goals: [],
  notificationsEnabled: false,
  checkInTime: "21:00"
};

const DEFAULT_STREAK: StreakData = {
  currentStreak: 0,
  bestStreak: 0,
  lastCheckInDate: null,
  totalMoneySaved: 0,
  cravingsResisted: 0,
  totalResets: 0,
  streakHistory: [],
};

export const getAppState = (): AppState => {
  try {
    let data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      const oldData = localStorage.getItem(OLD_STORAGE_KEY);
      if (oldData) {
        const parsed = JSON.parse(oldData);
        const migrated: AppState = {
          settings: { ...DEFAULT_SETTINGS, ...parsed.settings, trialStartDate: parsed.settings?.startDate || new Date().toISOString() },
          streak: { ...DEFAULT_STREAK, ...parsed.streak, totalResets: 0, streakHistory: [] },
          logs: (parsed.logs || []).map((l: any) => ({ ...l, date: l.date || l.timestamp?.split('T')[0] || '' })),
          dayHistory: [],
          lastMilestone: 0,
        };
        saveAppState(migrated);
        return migrated;
      }
    }
    if (data) {
      const parsed = JSON.parse(data);
      return {
        settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
        streak: { ...DEFAULT_STREAK, ...parsed.streak },
        logs: parsed.logs || [],
        dayHistory: parsed.dayHistory || [],
        lastMilestone: parsed.lastMilestone || 0,
      };
    }
  } catch (e) {
    console.error("Failed to load state", e);
  }
  return {
    settings: DEFAULT_SETTINGS,
    streak: DEFAULT_STREAK,
    logs: [],
    dayHistory: [],
    lastMilestone: 0,
  };
};

export const saveAppState = (state: AppState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save state", e);
  }
};

export const getTodayString = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const getCravingsToday = (state: AppState): number => {
  const today = getTodayString();
  return state.logs.filter(l => l.date === today).length;
};

export const getDayRecord = (state: AppState, date: string) => {
  return state.dayHistory.find(d => d.date === date);
};
