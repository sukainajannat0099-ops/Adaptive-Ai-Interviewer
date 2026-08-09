import { useInterviewStore } from '@/store/interviewStore';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Badge } from '@/components/ui/Badge';
import { User, BookOpen, Clock, BarChart3, Target, Layers } from 'lucide-react';

export function InterviewSidebar() {
  const { selectedCandidate, session } = useInterviewStore();

  if (!selectedCandidate || !session) return null;

  const currentQ = session.questions[session.currentQuestionIndex];
  const answeredCount = session.questions.filter((q) => q.answered).length;
  const totalQuestions = session.questions.length;

  return (
    <div className="space-y-4">
      <GlassCard className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-semibold">
            {selectedCandidate.avatar}
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{selectedCandidate.name}</h3>
            <p className="text-xs text-text-secondary">{selectedCandidate.role}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" /> Curriculum
            </span>
            <span className="text-text-primary font-medium">
              Day {selectedCandidate.curriculumDays}/{selectedCandidate.totalCurriculumDays}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${(selectedCandidate.curriculumDays / selectedCandidate.totalCurriculumDays) * 100}%` }}
            />
          </div>
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <h4 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-primary" /> Session Progress
        </h4>
        <div className="flex justify-center mb-4">
          <ProgressRing
            progress={(answeredCount / totalQuestions) * 100}
            size={100}
            strokeWidth={6}
          />
        </div>
        <div className="text-center text-sm text-text-secondary mb-4">
          Question {Math.min(answeredCount + 1, totalQuestions)} of {totalQuestions}
        </div>
        <div className="space-y-2">
          {session.questions.map((q, i) => (
            <div
              key={q.id}
              className={`flex items-center gap-2 text-xs p-2 rounded-lg transition-colors ${
                q.answered
                  ? 'bg-success/5 text-success'
                  : i === session.currentQuestionIndex
                  ? 'bg-primary/5 text-primary border border-primary/20'
                  : 'text-text-secondary'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-medium ${
                  q.answered
                    ? 'bg-success/10'
                    : i === session.currentQuestionIndex
                    ? 'bg-primary/10'
                    : 'bg-white/5'
                }`}
              >
                {q.answered ? '✓' : i + 1}
              </div>
              <span className="truncate flex-1">{q.topic}</span>
              <Badge
                variant={
                  q.difficulty === 'easy'
                    ? 'success'
                    : q.difficulty === 'medium'
                    ? 'warning'
                    : 'danger'
                }
                className="text-[10px]"
              >
                {q.difficulty}
              </Badge>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <h4 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
          <Target className="w-4 h-4 text-secondary" /> Current Focus
        </h4>
        {currentQ && (
          <div className="space-y-2">
            <Badge variant="primary">{currentQ.topic}</Badge>
            <p className="text-xs text-text-secondary">Day {currentQ.day} of curriculum</p>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <Layers className="w-3.5 h-3.5" />
              <span>Difficulty: <span className="text-text-primary capitalize">{currentQ.difficulty}</span></span>
            </div>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
