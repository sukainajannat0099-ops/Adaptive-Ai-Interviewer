import { create } from 'zustand';
import { Candidate, InterviewSession, Message, Question, Feedback } from '@/types';
import { generateId } from '@/lib/utils';
import { interviewQuestions } from '@/lib/data';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

interface InterviewStore {
  selectedCandidate: Candidate | null;
  session: InterviewSession | null;
  feedback: Feedback | null;
  isAiThinking: boolean;
  error: string | null;

  selectCandidate: (candidate: Candidate) => void;
  startInterview: () => void;
  sendMessage: (content: string) => void;
  nextQuestion: () => void;
  completeInterview: () => void;
  reset: () => void;
}

export const useInterviewStore = create<InterviewStore>((set, get) => ({
  selectedCandidate: null,
  session: null,
  feedback: null,
  isAiThinking: false,
  error: null,

  selectCandidate: (candidate) => {
    set({ selectedCandidate: candidate, session: null, feedback: null, error: null });
  },

  startInterview: async () => {
    const { selectedCandidate } = get();
    if (!selectedCandidate) return;

    const questions: Question[] = interviewQuestions.map((q) => ({
      ...q,
      id: generateId(),
      answered: false,
    }));

    const sessionId = generateId();
    const currentQ = questions[0];

    const session: InterviewSession = {
      id: sessionId,
      candidateId: selectedCandidate.id,
      status: 'in_progress',
      currentQuestionIndex: 0,
      questions,
      startTime: new Date(),
      messages: [],
    };

    set({ session, isAiThinking: true, error: null });

    try {
      const response = await fetch(`${API_URL}/interview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          candidateId: selectedCandidate.id,
          candidateName: selectedCandidate.name,
          candidateRole: selectedCandidate.role,
          candidateSkills: selectedCandidate.skills,
          curriculumDays: selectedCandidate.curriculumDays,
          totalCurriculumDays: selectedCandidate.totalCurriculumDays,
          completedMissions: selectedCandidate.completedMissions,
          totalMissions: selectedCandidate.totalMissions,
          skippedTopics: selectedCandidate.skippedTopics,
          learningSignals: selectedCandidate.learningSignals,
          message: '',
          questionIndex: 0,
          totalQuestions: questions.length,
          previousMessages: [],
          currentQuestion: {
            text: currentQ.text,
            difficulty: currentQ.difficulty,
            topic: currentQ.topic,
            day: currentQ.day,
          },
          action: 'start',
        }),
      });

      if (!response.ok) throw new Error('Failed to start interview');

      const data = await response.json();

      const aiMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
      };

      set({
        session: {
          ...session,
          messages: [aiMessage],
        },
        isAiThinking: false,
      });
    } catch (err) {
      console.error('Start interview error:', err);
      // Use mock fallback
      const aiMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: `Hello ${selectedCandidate.name}! I'm your AI interviewer today. We'll be covering topics from your curriculum. Let's start with your first question.\n\n**Question 1:** ${currentQ.text}`,
        timestamp: new Date(),
      };
      set({
        session: { ...session, messages: [aiMessage] },
        isAiThinking: false,
        error: 'Backend unavailable. Running in demo mode.',
      });
    }
  },

  sendMessage: async (content) => {
    const { session, selectedCandidate } = get();
    if (!session || !selectedCandidate) return;

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    const updatedMessages = [...session.messages, userMessage];
    const updatedQuestions = session.questions.map((q, i) =>
      i === session.currentQuestionIndex ? { ...q, answered: true, response: content } : q
    );

    set({
      session: {
        ...session,
        messages: updatedMessages,
        questions: updatedQuestions,
      },
      isAiThinking: true,
      error: null,
    });

    const nextIndex = session.currentQuestionIndex + 1;
    const isLastQuestion = nextIndex >= session.questions.length;
    const currentQ = session.questions[session.currentQuestionIndex];
    const nextQ = isLastQuestion ? null : session.questions[nextIndex];

    try {
      const response = await fetch(`${API_URL}/interview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: session.id,
          candidateId: selectedCandidate.id,
          candidateName: selectedCandidate.name,
          candidateRole: selectedCandidate.role,
          candidateSkills: selectedCandidate.skills,
          curriculumDays: selectedCandidate.curriculumDays,
          totalCurriculumDays: selectedCandidate.totalCurriculumDays,
          completedMissions: selectedCandidate.completedMissions,
          totalMissions: selectedCandidate.totalMissions,
          skippedTopics: selectedCandidate.skippedTopics,
          learningSignals: selectedCandidate.learningSignals,
          message: content,
          questionIndex: session.currentQuestionIndex,
          totalQuestions: session.questions.length,
          previousMessages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          currentQuestion: {
            text: currentQ.text,
            difficulty: currentQ.difficulty,
            topic: currentQ.topic,
            day: currentQ.day,
          },
          action: isLastQuestion ? 'complete' : 'respond',
        }),
      });

      if (!response.ok) throw new Error('Failed to get AI response');

      const data = await response.json();

      const aiMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
      };

      const newSession: InterviewSession = {
        ...session,
        messages: [...updatedMessages, aiMessage],
        questions: updatedQuestions,
      };

      if (data.isComplete || isLastQuestion) {
        newSession.status = 'completed';
        newSession.endTime = new Date();
        if (data.feedback) {
          set({
            session: newSession,
            feedback: data.feedback,
            isAiThinking: false,
          });
          return;
        }
      }

      if (!isLastQuestion && !data.isComplete) {
        newSession.currentQuestionIndex = nextIndex;
      }

      set({ session: newSession, isAiThinking: false });
    } catch (err) {
      console.error('Send message error:', err);
      // Fallback with actual next question
      let aiResponse = '';
      if (isLastQuestion) {
        aiResponse = `Thank you for your response. That concludes our interview session. Your answers have been recorded and I'll prepare your detailed feedback now.\n\n**Interview Complete**`;
      } else {
        aiResponse = `Thank you for your response. Let's move to the next question.\n\n**Question ${nextIndex + 1}:** ${nextQ?.text}`;
      }

      const aiMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      };

      const newSession: InterviewSession = {
        ...session,
        messages: [...updatedMessages, aiMessage],
        questions: updatedQuestions,
      };

      if (isLastQuestion) {
        newSession.status = 'completed';
        newSession.endTime = new Date();
        get().completeInterview();
        return;
      }

      newSession.currentQuestionIndex = nextIndex;

      set({
        session: newSession,
        isAiThinking: false,
        error: 'Backend unavailable. Running in demo mode.',
      });
    }
  },

  nextQuestion: () => {
    const { session } = get();
    if (!session) return;

    const nextIndex = session.currentQuestionIndex + 1;
    if (nextIndex >= session.questions.length) {
      get().completeInterview();
      return;
    }

    set({
      session: {
        ...session,
        currentQuestionIndex: nextIndex,
      },
    });
  },

  completeInterview: () => {
    const { session } = get();
    if (!session) return;

    set({
      session: {
        ...session,
        status: 'completed',
        endTime: new Date(),
      },
      feedback: {
        overallScore: 78,
        strengths: [
          'Strong understanding of transformer architectures',
          'Excellent grasp of attention mechanisms',
          'Good knowledge of optimization techniques',
          'Solid mathematical foundation',
        ],
        weaknesses: [
          'Limited exposure to generative models',
          'Needs deeper understanding of reinforcement learning',
          'Could improve on distributed training concepts',
        ],
        knowledgeGaps: [
          'GANs and VAEs',
          'Policy gradient methods',
          'Model parallelism strategies',
          'Advanced regularization techniques',
        ],
        recommendedTopics: [
          'Generative Adversarial Networks',
          'Deep Reinforcement Learning',
          'Distributed Deep Learning',
          'Advanced Optimization Methods',
        ],
        nextLearningSteps: [
          'Complete Day 13: Generative Models',
          'Review Day 14: Reinforcement Learning',
          'Practice implementing GAN from scratch',
          'Study distributed training frameworks',
        ],
        performanceByTopic: [
          { topic: 'Transformers', score: 92 },
          { topic: 'CNNs', score: 85 },
          { topic: 'Optimization', score: 80 },
          { topic: 'RNNs', score: 75 },
          { topic: 'Generative Models', score: 55 },
          { topic: 'RL', score: 60 },
          { topic: 'MLOps', score: 70 },
          { topic: 'Ethics', score: 88 },
        ],
        difficultyDistribution: [
          { difficulty: 'Easy', count: 3, correct: 3 },
          { difficulty: 'Medium', count: 4, correct: 3 },
          { difficulty: 'Hard', count: 3, correct: 2 },
        ],
        duration: 45,
        curriculumCoverage: 75,
      },
    });
  },

  reset: () => {
    set({
      selectedCandidate: null,
      session: null,
      feedback: null,
      isAiThinking: false,
      error: null,
    });
  },
}));
