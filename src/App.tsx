import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { LandingPage } from '@/pages/LandingPage';
import { CandidateSelectionPage } from '@/pages/CandidateSelectionPage';
import { InterviewWorkspace } from '@/pages/InterviewWorkspace';
import { FeedbackDashboard } from '@/pages/FeedbackDashboard';
import { useInterviewStore } from '@/store/interviewStore';

function App() {
  const error = useInterviewStore((state) => state.error);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navbar />
        {error && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl bg-warning/10 border border-warning/20 text-warning text-sm font-medium animate-fade-in">
            {error}
          </div>
        )}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/candidates" element={<CandidateSelectionPage />} />
          <Route path="/interview" element={<InterviewWorkspace />} />
          <Route path="/feedback" element={<FeedbackDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
