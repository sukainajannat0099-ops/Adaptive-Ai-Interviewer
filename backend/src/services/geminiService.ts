import { GoogleGenerativeAI } from '@google/generative-ai';
import { InterviewRequest, InterviewResponse } from '../types/index.js';
import { buildSystemPrompt, buildFeedbackPrompt } from '../utils/promptBuilder.js';

const apiKey = process.env.GOOGLE_API_KEY;
const isGoogleKey = apiKey && apiKey.startsWith('AIza');

let genAI: GoogleGenerativeAI | null = null;
let model: any = null;

if (apiKey && apiKey !== 'your_google_ai_studio_api_key_here') {
  try {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    console.log('✅ Gemini model initialized');
  } catch (err) {
    console.error('❌ Failed to initialize Gemini:', err);
  }
} else {
  console.log('⚠️  No valid GOOGLE_API_KEY found. Running in demo mode.');
}

export async function generateInterviewResponse(
  req: InterviewRequest
): Promise<InterviewResponse> {
  // Try real API first
  if (model) {
    try {
      if (req.action === 'complete') {
        return await generateRealFeedback(req);
      }
      return await generateRealResponse(req);
    } catch (err) {
      console.error('Real API failed, falling back to mock:', err);
    }
  }

  // Fallback to mock
  return generateMockResponse(req);
}

async function generateRealResponse(req: InterviewRequest): Promise<InterviewResponse> {
  const systemPrompt = buildSystemPrompt(req);

  const chat = model.startChat({
    history: [
      { role: 'user', parts: [{ text: systemPrompt }] },
      { role: 'model', parts: [{ text: 'Understood. I will conduct the interview professionally.' }] },
      ...req.previousMessages.map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'model' as const,
        parts: [{ text: msg.content }],
      })),
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 500,
    },
  });

  const result = await chat.sendMessage(req.message || 'Start the interview.');
  const response = await result.response;
  const text = response.text();

  const isComplete = text.toLowerCase().includes('interview complete') ||
                     text.toLowerCase().includes('concludes our interview');

  return {
    message: text,
    isComplete,
  };
}

async function generateRealFeedback(req: InterviewRequest): Promise<InterviewResponse> {
  const prompt = buildFeedbackPrompt(req);

  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 2000,
    },
  });

  const response = await result.response;
  const text = response.text();

  let feedback;
  try {
    // Try to extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      feedback = JSON.parse(jsonMatch[0]);
    } else {
      feedback = JSON.parse(text);
    }
  } catch {
    feedback = getMockFeedback();
  }

  return {
    message: 'Interview completed. Here is your detailed feedback.',
    feedback,
    isComplete: true,
  };
}

function generateMockResponse(req: InterviewRequest): InterviewResponse {
  const questions = [
    { text: 'Explain the self-attention mechanism in transformers. How does it differ from cross-attention?', difficulty: 'medium', topic: 'Transformers', day: 8 },
    { text: 'Describe the vanishing gradient problem in RNNs and how LSTMs address it.', difficulty: 'medium', topic: 'RNNs & LSTMs', day: 7 },
    { text: 'What is the bias-variance tradeoff? How does it relate to model complexity?', difficulty: 'easy', topic: 'Introduction to ML', day: 1 },
    { text: 'Explain backpropagation through time (BPTT) and its computational challenges.', difficulty: 'hard', topic: 'Backpropagation', day: 5 },
    { text: 'Compare ResNet, VGG, and Inception. What are their key innovations?', difficulty: 'hard', topic: 'CNNs', day: 6 },
    { text: 'How does batch normalization work? Why does it help with training deep networks?', difficulty: 'medium', topic: 'Regularization', day: 12 },
    { text: 'Explain transfer learning in NLP. How does BERT use it effectively?', difficulty: 'easy', topic: 'BERT & GPT', day: 10 },
    { text: 'Design a distributed training strategy for a large language model.', difficulty: 'hard', topic: 'Distributed Training', day: 17 },
  ];

  const isLast = req.questionIndex >= questions.length - 1;
  const nextQ = isLast ? null : questions[req.questionIndex + 1];

  if (req.action === 'start') {
    return {
      message: `Hello ${req.candidateName}! I'm your AI interviewer today. We'll be covering topics from your curriculum. Let's start with your first question.\n\n**Question 1:** ${questions[0].text}`,
      isComplete: false,
    };
  }

  if (isLast || req.action === 'complete') {
    return {
      message: `Thank you for your response. That concludes our interview session. Your answers have been recorded and I'll prepare your detailed feedback now.\n\n**Interview Complete**`,
      feedback: getMockFeedback(),
      isComplete: true,
    };
  }

  return {
    message: `Thank you for your response. Let's move to the next question.\n\n**Question ${req.questionIndex + 2}:** ${nextQ?.text}`,
    isComplete: false,
  };
}

function getMockFeedback() {
  return {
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
  };
}
