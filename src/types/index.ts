export interface Candidate {
  id: string;
  name: string;
  role: string;
  experience: string;
  education: string;
  avatar: string;
  completedMissions: number;
  totalMissions: number;
  skippedTopics: string[];
  learningSignals: string[];
  progress: number;
  skills: string[];
  curriculumDays: number;
  totalCurriculumDays: number;
}

export interface Question {
  id: string;
  text: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  day: number;
  answered: boolean;
  correct?: boolean;
  response?: string;
  aiFeedback?: string;
}

export interface InterviewSession {
  id: string;
  candidateId: string;
  status: 'idle' | 'in_progress' | 'completed';
  currentQuestionIndex: number;
  questions: Question[];
  startTime?: Date;
  endTime?: Date;
  messages: Message[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface Feedback {
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  knowledgeGaps: string[];
  recommendedTopics: string[];
  nextLearningSteps: string[];
  performanceByTopic: { topic: string; score: number }[];
  difficultyDistribution: { difficulty: string; count: number; correct: number }[];
  duration: number;
  curriculumCoverage: number;
}

export interface CurriculumDay {
  day: number;
  title: string;
  topics: string[];
  completed: boolean;
}
