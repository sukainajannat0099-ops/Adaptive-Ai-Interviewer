import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { InterviewRequest } from '../types/index.js';
import { generateInterviewResponse } from '../services/geminiService.js';

const router = Router();

// In-memory session storage
const sessions = new Map<string, any>();

// POST /api/interview
router.post('/', async (req, res) => {
  try {
    const body: InterviewRequest = req.body;

    // Initialize or retrieve session
    if (!sessions.has(body.sessionId)) {
      sessions.set(body.sessionId, {
        id: body.sessionId,
        candidateId: body.candidateId,
        startTime: new Date(),
        messages: [],
        status: 'in_progress',
      });
    }

    const session = sessions.get(body.sessionId);

    // Store user message
    if (body.message && body.action === 'respond') {
      session.messages.push({
        role: 'user',
        content: body.message,
        timestamp: new Date(),
      });
    }

    // Generate AI response
    const response = await generateInterviewResponse(body);

    // Store AI message
    session.messages.push({
      role: 'assistant',
      content: response.message,
      timestamp: new Date(),
    });

    // Update session status
    if (response.isComplete) {
      session.status = 'completed';
      session.endTime = new Date();
    }

    // Calculate duration
    const duration = session.startTime
      ? Math.floor((new Date().getTime() - session.startTime.getTime()) / 60000)
      : 0;

    res.json({
      ...response,
      sessionId: body.sessionId,
      duration,
    });
  } catch (error) {
    console.error('Interview API Error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to process interview request'
    });
  }
});

// GET /api/interview/session/:id
router.get('/session/:id', (req, res) => {
  const session = sessions.get(req.params.id);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  res.json(session);
});

// GET /api/health
router.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;
