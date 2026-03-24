import { Session, AnalyticsData } from "@/types";

export const MOCK_SESSIONS: Session[] = [
  { id: '1', date: '2024-03-20', duration: '45m', avgStress: 42, mood: 'Focused', insights: 'High alertness maintained during highway driving.' },
  { id: '2', date: '2024-03-19', duration: '20m', avgStress: 78, mood: 'Anxious', insights: 'Traffic congestion detected. Breathing exercises suggested.' },
  { id: '3', date: '2024-03-18', duration: '1h 10m', avgStress: 30, mood: 'Calm', insights: 'Optimal recovery session during evening commute.' },
];

export const MOCK_ANALYTICS: AnalyticsData[] = [
  { name: 'Mon', stress: 45, focus: 80, heartRate: 72 },
  { name: 'Tue', stress: 52, focus: 75, heartRate: 75 },
  { name: 'Wed', stress: 38, focus: 90, heartRate: 68 },
  { name: 'Thu', stress: 65, focus: 60, heartRate: 82 },
  { name: 'Fri', stress: 48, focus: 85, heartRate: 70 },
  { name: 'Sat', stress: 30, focus: 95, heartRate: 64 },
  { name: 'Sun', stress: 25, focus: 98, heartRate: 60 },
];