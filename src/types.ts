export type Topic = 'anti-aliasing' | 'cpu-scheduling' | 'games' | 'home';

export interface Question {
  id: string;
  text: string;
  answer?: string;
  timestamp: number;
}

export interface Task {
  id: string;
  name: string;
  burstTime: number;
  priority: number;
  remainingTime: number;
  color: string;
}
