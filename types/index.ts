export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Session {
  id: string;
  date: string;
  duration: string;
  avgStress: number;
  mood: 'Calm' | 'Anxious' | 'Focused' | 'Fatigued';
  insights: string;
}

export interface AnalyticsData {
  name: string;
  stress: number;
  focus: number;
  heartRate: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}