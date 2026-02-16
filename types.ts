export interface UserSettings {
  isOnboarded: boolean;
  name: string;
  avgOrderCost: number;
  orderFrequency: number;
  startDate: string;
  lastOrderDate: string;
  currency: string;
  isPro: boolean;
  trialStartDate: string;
  goals: string[];
  notificationsEnabled: boolean;
  checkInTime: string;
}

export interface DayRecord {
  date: string;
  checkedIn: boolean;
  deliveryFree: boolean;
  moneySaved: number;
  moneySpent: number;
  failReason?: string;
}

export interface StreakData {
  currentStreak: number;
  bestStreak: number;
  lastCheckInDate: string | null;
  totalMoneySaved: number;
  cravingsResisted: number;
  totalResets: number;
  streakHistory: StreakRecord[];
}

export interface StreakRecord {
  startDate: string;
  endDate: string;
  length: number;
}

export interface CravingLog {
  id: string;
  timestamp: string;
  date: string;
  trigger: string;
  successful: boolean;
  defeatReason?: string;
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
  dayHistory: DayRecord[];
  lastMilestone: number;
}
