export interface UserSettings {
  isOnboarded: boolean;
  name: string;
  avgOrderCost: number;
  orderFrequency: number; // times per week
  startDate: string; // ISO string
  lastOrderDate: string; // ISO string (for streak calculation)
  currency: string;
  isPro: boolean;
  goals: string[]; // Why are they quitting?
  notificationsEnabled: boolean;
  checkInTime: string; // "21:00"
}

export interface StreakData {
  currentStreak: number;
  bestStreak: number;
  lastCheckInDate: string | null; // ISO string YYYY-MM-DD
  totalMoneySaved: number;
  cravingsResisted: number;
}

export interface CravingLog {
  id: string;
  timestamp: string;
  trigger: string; // e.g., "Hungry", "Bored", "Stressed"
  successful: boolean; // true if resisted, false if ordered
  notes?: string;
}

export enum CravingTrigger {
  HUNGRY = "Hungry",
  BORED = "Bored",
  STRESSED = "Stressed",
  TIRED = "Tired",
  LAZY = "Lazy",
  HABIT = "Habit"
}

export interface AppState {
  settings: UserSettings;
  streak: StreakData;
  logs: CravingLog[];
}
