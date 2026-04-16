export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  energyScore: number;
  totalSavings: number;
  createdAt: string;
}

export interface Device {
  id: string;
  uid: string;
  name: string;
  powerWatts: number;
  hoursPerDay: number;
  category: string;
  createdAt: string;
}

export interface EnergyStats {
  totalKWhPerDay: number;
  totalKWhPerMonth: number;
  totalCostPerMonth: number;
  deviceBreakdown: {
    deviceId: string;
    deviceName: string;
    kWhPerDay: number;
    costPerMonth: number;
    percentage: number;
  }[];
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: number;
}

export type View = 'home' | 'dashboard' | 'input' | 'analytics' | 'advisor' | 'tips' | 'about' | 'profile' | 'onboarding' | 'scanner';
