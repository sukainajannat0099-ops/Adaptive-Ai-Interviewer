import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import interviewRoutes from './routes/interview';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from backend folder explicitly
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const BASE_PORT = parseInt(process.env.PORT || '8080', 10);

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/interview', interviewRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'AI Interview Agent API',
    timestamp: new Date().toISOString(),
  });
});

// Error handling
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Try to start server, auto-increment port if busy
function startServer(port: number) {
  const server = app.listen(port, () => {
    console.log(`\n🚀 AI Interview Agent Server running on http://localhost:${port}`);
    console.log(`📡 API Endpoint: http://localhost:${port}/api/interview`);
    console.log(`🏥 Health Check: http://localhost:${port}/api/health\n`);

    if (!process.env.GOOGLE_API_KEY || process.env.GOOGLE_API_KEY === 'your_google_ai_studio_api_key_here') {
      console.warn('⚠️  WARNING: GOOGLE_API_KEY not set or is still the placeholder.');
      console.warn('   Add your key to backend/.env: GOOGLE_API_KEY=your_actual_key');
      console.warn('   Get free key: https://aistudio.google.com/app/apikey\n');
    } else {
      console.log('✅ Google AI Studio API Key configured\n');
    }
  });

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`⚠️  Port ${port} is busy, trying ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
}

startServer(BASE_PORT);
