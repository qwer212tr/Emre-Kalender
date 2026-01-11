
export interface Message {
  role: 'user' | 'model';
  content: string;
}

export enum AppStatus {
  EMPTY = 'EMPTY',
  THINKING = 'THINKING',
  READY = 'READY',
  ABOUT = 'ABOUT',
  LEGAL = 'LEGAL'
}