import { useInterviewStore } from '@/store/interviewStore';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Clock, TrendingUp, Brain, CheckCircle2 } from 'lucide-react';

export function InterviewTimeline() {
  const { session, selectedCandidate } = useInterviewStore();

  if (!session || !selectedCandidate) return null;

  const answeredCount = session.questions.filter((q) => q.answered).length;
  const correctCount = session.questions.filter((q) => q.answered && q.correct !== false).length;
  const accuracy = answeredCount > 0 ? (correctCount / answeredCount) * 100 : 0;

  return (
    <div className="space-y-4">
      <GlassCard className="p-5">
        <h4 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" /> Interview Timeline
        </h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Duration</span>
            <span className="text-text-primary font-medium">
              {session.startTime
                ? `${Math.floor((Date.now() - session.startTime.getTime()) / 60000)}m`
                : '0m'}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Questions</span>
            <span className="text-text-primary font-medium">
              {answeredCount}/{session.questions.length}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Accuracy</span>
            <span className="text-text-primary font-medium">{Math.round(accuracy)}%</span>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <h4 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-secondary" /> Performance
        </h4>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-text-secondary">Completion</span>
              <span className="text-text-primary">{Math.round((answeredCount / session.questions.length) * 100)}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${(answeredCount / session.questions.length) * 100}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-text-secondary">Curriculum Coverage</span>
              <span className="text-text-primary">
                {Math.round((selectedCandidate.curriculumDays / selectedCandidate.totalCurriculumDays) * 100)}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full bg-secondary transition-all duration-500"
                style={{
                  width: `${(selectedCandidate.curriculumDays / selectedCandidate.totalCurriculumDays) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <h4 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Brain className="w-4 h-4 text-primary" /> Adaptive AI Status
        </h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-success">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Difficulty adaptation active</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-success">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Context memory enabled</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-success">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Real-time evaluation</span>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <h4 className="text-sm font-semibold text-text-primary mb-3">Covered Topics</h4>
        <div className="flex flex-wrap gap-1.5">
          {session.questions
            .filter((q) => q.answered)
            .map((q) => (
              <Badge key={q.id} variant="primary" className="text-[10px]">
                {q.topic}
              </Badge>
            ))}
          {answeredCount === 0 && (
            <span className="text-xs text-text-secondary">No topics covered yet</span>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
