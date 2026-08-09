import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInterviewStore } from '@/store/interviewStore';
import { interviewQuestions } from '@/lib/data';
import { InterviewSidebar } from '@/components/interview/InterviewSidebar';
import { InterviewTimeline } from '@/components/interview/InterviewTimeline';
import { ChatInterface } from '@/components/interview/ChatInterface';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import {
  ArrowLeft,
  Play,
  CheckCircle2,
  Trophy,
  Clock,
  BarChart3,
  Sparkles,
} from 'lucide-react';

export function InterviewWorkspace() {
  const {
    selectedCandidate,
    session,
    startInterview,
    feedback,
    reset,
  } = useInterviewStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!selectedCandidate) {
      navigate('/candidates');
    }
  }, [selectedCandidate, navigate]);

  if (!selectedCandidate) return null;

  // Not started state
  if (!session) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center">
        <div className="max-w-md w-full">
          <GlassCard className="p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
              <Sparkles className="w-10 h-10 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Ready to Interview {selectedCandidate.name}?
              </h2>
              <p className="text-text-secondary">
                The AI will ask {interviewQuestions.length} questions based on their curriculum progress
                and learning signals.
              </p>
            </div>
            <div className="space-y-3 text-left">
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                <span className="text-text-secondary">Curriculum Day {selectedCandidate.curriculumDays} aligned</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                <span className="text-text-secondary">Adaptive difficulty enabled</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                <span className="text-text-secondary">Real-time feedback analysis</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" onClick={() => navigate('/candidates')} icon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button onClick={startInterview} className="flex-1 justify-center" icon={<Play className="w-4 h-4" />}>
                Start Interview
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  // Completed state
  if (session.status === 'completed' || feedback) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center">
        <div className="max-w-lg w-full">
          <GlassCard className="p-8 text-center space-y-6 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-success/10 border border-success/20 flex items-center justify-center mx-auto">
              <Trophy className="w-10 h-10 text-success" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Interview Complete</h2>
              <p className="text-text-secondary">
                {selectedCandidate.name}'s interview has been successfully completed.
                View the detailed feedback and analytics.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/5 rounded-xl p-3">
                <Clock className="w-5 h-5 text-primary mx-auto mb-1" />
                <div className="text-lg font-bold text-text-primary">
                  {session.startTime && session.endTime
                    ? `${Math.floor((session.endTime.getTime() - session.startTime.getTime()) / 60000)}m`
                    : '45m'}
                </div>
                <div className="text-xs text-text-secondary">Duration</div>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <BarChart3 className="w-5 h-5 text-secondary mx-auto mb-1" />
                <div className="text-lg font-bold text-text-primary">
                  {session.questions.filter((q) => q.answered).length}/{session.questions.length}
                </div>
                <div className="text-xs text-text-secondary">Answered</div>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <Sparkles className="w-5 h-5 text-warning mx-auto mb-1" />
                <div className="text-lg font-bold text-text-primary">78</div>
                <div className="text-xs text-text-secondary">Score</div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => {
                  reset();
                  navigate('/candidates');
                }}
                className="flex-1 justify-center"
              >
                New Interview
              </Button>
              <Button
                onClick={() => navigate('/feedback')}
                className="flex-1 justify-center"
                icon={<BarChart3 className="w-4 h-4" />}
              >
                View Feedback
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  // Active interview state
  return (
    <div className="min-h-screen pt-20 pb-6 px-4 lg:px-6">
      <div className="max-w-[1600px] mx-auto h-[calc(100vh-6rem)]">
        <div className="grid lg:grid-cols-[280px_1fr_280px] gap-4 h-full">
          {/* Left Sidebar */}
          <div className="hidden lg:block overflow-y-auto">
            <InterviewSidebar />
          </div>

          {/* Center Chat */}
          <div className="min-h-0">
            <ChatInterface />
          </div>

          {/* Right Timeline */}
          <div className="hidden lg:block overflow-y-auto">
            <InterviewTimeline />
          </div>
        </div>
      </div>
    </div>
  );
}
