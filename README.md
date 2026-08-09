# AI Interview Agent

Enterprise-grade AI Interview Platform with Google AI Studio (Gemini) integration.

## Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **VS Code** ([Download](https://code.visualstudio.com/))
- **Google AI Studio API Key** ([Get Free Key](https://aistudio.google.com/app/apikey))

## Quick Start

### 1. Extract & Open in VS Code

```bash
cd ai-interview-agent
code .
```

### 2. Install Dependencies

Open **two terminals** in VS Code (`Ctrl + \``):

**Terminal 1 - Frontend:**
```bash
npm install
```

**Terminal 2 - Backend:**
```bash
cd backend
npm install
```

### 3. Add Your API Key

Open `backend/.env` and replace the placeholder:

```env
GOOGLE_API_KEY=your_actual_api_key_here
```

> Get your free API key from: https://aistudio.google.com/app/apikey

### 4. Run Both Servers

**Terminal 1 - Frontend:**
```bash
npm run dev
```
Opens at: `http://localhost:5173`

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```
Opens at: `http://localhost:3000`

### 5. Open Browser

Go to `http://localhost:5173` and start interviewing!

---

## Alternative: Run Both with One Command

If you have `concurrently` installed globally:

```bash
# From root directory
npm install -g concurrently
npm run install:all
npm run dev
```

---

## Project Structure

```
ai-interview-agent/
├── .env                          # Frontend env
├── package.json                  # Frontend deps
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── components/               # UI components
│   ├── pages/                    # Page components
│   ├── store/                    # Zustand store
│   ├── lib/                      # Utils & data
│   └── types/                    # TypeScript types
│
└── backend/
    ├── .env                      # Backend env (API KEY HERE)
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── index.ts              # Express server
        ├── routes/
        │   └── interview.ts      # API routes
        ├── services/
        │   └── geminiService.ts  # Gemini AI integration
        ├── utils/
        │   └── promptBuilder.ts  # AI prompts
        └── types/
            └── index.ts          # Backend types
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/interview` | Main interview endpoint |
| GET | `/api/interview/session/:id` | Get session data |
| GET | `/api/health` | Health check |

## How It Works

1. **Candidate Selection** - Pick from 6 pre-loaded students
2. **AI Interview** - Gemini generates adaptive questions based on:
   - Completed curriculum days
   - Known skills & skipped topics
   - Learning signals
   - Previous responses
3. **Real-time Feedback** - After completion, Gemini analyzes the entire conversation and generates:
   - Overall score (0-100)
   - Strengths & weaknesses
   - Knowledge gaps
   - Recommended topics
   - Next learning steps
   - Performance radar chart data

## Features

- **Adaptive AI** powered by Google Gemini 1.5 Flash
- **Curriculum-aligned** questioning
- **Real-time analytics** dashboard
- **Premium glassmorphism UI**
- **Responsive design** (Desktop, Tablet, Mobile)
- **In-memory session storage**
- **Mock fallback** if API is unavailable

## Tech Stack

**Frontend:** React 18, Vite, TypeScript, Tailwind CSS, Zustand, Framer Motion
**Backend:** Node.js, Express, TypeScript, Google Generative AI SDK
**AI:** Google Gemini 1.5 Flash (via AI Studio)

## Troubleshooting

**Backend won't start?**
- Check `backend/.env` has your `GOOGLE_API_KEY`
- Make sure port 3000 is free: `lsof -i :3000`

**Frontend can't connect to backend?**
- Ensure both servers are running
- Check `VITE_API_URL` in root `.env` matches backend port

**API errors?**
- Verify your API key is valid at https://aistudio.google.com/app/apikey
- Check backend console for error messages
- The app falls back to demo mode if API fails

## License

MIT
