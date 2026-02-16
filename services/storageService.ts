import { AppState, UserSettings, StreakData, CravingLog } from '../types';

const STORAGE_KEY = 'nodelivery_app_data_v2';

const DEFAULT_SETTINGS: UserSettings = {
  isOnboarded: false,
  name: '',
  avgOrderCost: 25,
  orderFrequency: 3,
  startDate: new Date().toISOString(),
  lastOrderDate: new Date().toISOString(),
  currency: '$',
  isPro: false,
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
};

export const getAppState = (): AppState => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      // Merge with defaults to handle new fields in future
      return {
        settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
        streak: { ...DEFAULT_STREAK, ...parsed.streak },
        logs: parsed.logs || [],
      };
    }
  } catch (e) {
    console.error("Failed to load state", e);
  }
  return {
    settings: DEFAULT_SETTINGS,
    streak: DEFAULT_STREAK,
    logs: [],
  };
};

export const saveAppState = (state: AppState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save state", e);
  }
};
