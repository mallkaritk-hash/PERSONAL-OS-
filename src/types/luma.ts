export type EmotionTexture = 
  | 'Clear' 
  | 'Heavy' 
  | 'Warm' 
  | 'Sharp' 
  | 'Restless' 
  | 'Hopeful' 
  | 'Numb' 
  | 'Grounded' 
  | 'Curious' 
  | 'Courageous';

export interface EmotionCoordinates {
  x: number; // -1 (Calm) to 1 (Overwhelmed)
  y: number; // -1 (Low Energy) to 1 (High Energy)
  selectedTextures: EmotionTexture[];
  reflectionText: string;
  artworkSeed?: string;
  timestamp: string;
}

export interface HabitItem {
  id: string;
  pillar: 'Mind' | 'Body' | 'Knowledge' | 'Craft' | 'Spirit';
  name: string;
  frequency: string;
  weight: number; // 1 - 3
  completed: boolean;
  notes?: string;
}

export interface IdentityPillar {
  name: 'Mind' | 'Body' | 'Knowledge' | 'Craft' | 'Spirit';
  description: string;
  color: string;
  gradient: string;
  baseHeight: number;
  habits: HabitItem[];
}

export interface PriorityItem {
  id: string;
  title: string;
  category: 'Study' | 'Body' | 'Mind' | 'Craft' | 'Life';
  completed: boolean;
  timeEstimate?: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  duration: string;
  type: 'study' | 'body' | 'mind' | 'project' | 'reading' | 'reflection' | 'social';
  color: string;
  completed: boolean;
}

export interface StudySubject {
  id: string;
  name: string;
  iconName: string;
  hoursSpent: number;
  targetHours: number;
  progressPercent: number;
  weakness: string;
  upcomingRevision: string;
  notesCount: number;
  chapters: { id: string; title: string; mastered: boolean }[];
  flashcards: { question: string; answer: string }[];
  mistakes: string[];
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  date: string;
  elevation: number; // For mountain visualization
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  gradient: string;
  deadline: string;
  progress: number;
  milestones: Milestone[];
  tasks: { id: string; text: string; done: boolean }[];
  resources: { title: string; url: string }[];
  notes: string;
}

export interface ThoughtNode {
  id: string;
  text: string;
  category: 'vision' | 'question' | 'epiphany' | 'doubt' | 'plan';
  x: number;
  y: number;
  connectedTo: string[]; // Node IDs
}

export interface SleepRecord {
  bedtime: string;
  wakeTime: string;
  durationHours: number;
  qualityScore: number; // 1-100
  morningEnergy: 'Grounded' | 'Vibrant' | 'Slow' | 'Restless';
  dreamNotes: string;
  moonPhase: 'Full' | 'Waxing Gibbous' | 'First Quarter' | 'Waning Crescent' | 'New Moon';
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  currentPage: number;
  readingTimeMinutes: number;
  coverGradient: string;
  highlights: string[];
  quote: string;
}

export interface GalaxyStar {
  dayOfYear: number;
  dateString: string;
  month: string;
  balanceScore: number; // 0 - 100 (Brightness)
  primaryEmotion: string;
  color: string;
  summary: string;
  hoursStudied: number;
  habitsCompleted: number;
}

export interface UserProfile {
  name: string;
  age: number;
  role: 'Student' | 'Professional' | 'Creator' | 'Researcher';
  mainGoal: string;
  philosophy: string;
  accentPreference: string;
  hasOnboarded: boolean;
}
