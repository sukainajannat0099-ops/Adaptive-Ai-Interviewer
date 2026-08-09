export interface InterviewRequest {
  sessionId: string;
  candidateId: string;
  candidateName: string;
  candidateRole: string;
  candidateSkills: string[];
  curriculumDays: number;
  totalCurriculumDays: number;
  completedMissions: number;
  totalMissions: number;
  skippedTopics: string[];
  learningSignals: string[];
  message: string;
  questionIndex: number;
  totalQuestions: number;
  previousMessages: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
  currentQuestion: {
    text: string;
    difficulty: string;
    topic: string;
    day: number;
  };
  action: 'start' | 'respond' | 'next' | 'complete';
}

export interface InterviewResponse {
  message: string;
  feedback?: {
    overallScore: number;
    strengths: string[];
    weaknesses: string[];
    knowledgeGaps: string[];
    recommendedTopics: string[];
    nextLearningSteps: string[];
    performanceByTopic: Array<{ topic: string; score: number }>;
    difficultyDistribution: Array<{ difficulty: string; count: number; correct: number }>;
    duration: number;
    curriculumCoverage: number;
  };
  nextQuestion?: {
    text: string;
    difficulty: string;
    topic: string;
    day: number;
  };
  isComplete: boolean;
}

export interface SessionData {
  id: string;
  candidateId: string;
  startTime: Date;
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }>;
  questions: Array<{
    text: string;
    difficulty: string;
    topic: string;
    day: number;
    answered: boolean;
    response?: string;
  }>;
  currentQuestionIndex: number;
  status: 'idle' | 'in_progress' | 'completed';
}
