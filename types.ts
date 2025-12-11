export interface LoveReason {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface PoetryState {
  isLoading: boolean;
  content: string;
  error: string | null;
}

export enum AppSection {
  HERO = 'HERO',
  LETTER = 'LETTER',
  GALLERY = 'GALLERY',
  AI_POET = 'AI_POET'
}