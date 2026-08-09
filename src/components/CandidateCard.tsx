import { Candidate } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { ArrowRight, BookOpen, SkipForward, Signal } from 'lucide-react';

interface CandidateCardProps {
  candidate: Candidate;
  onSelect: () => void;
}

export function CandidateCard({ candidate, onSelect }: CandidateCardProps) {
  return (
    <GlassCard hover className="p-6 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-semibold text-lg">
            {candidate.avatar}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">{candidate.name}</h3>
            <p className="text-sm text-text-secondary">{candidate.role}</p>
          </div>
        </div>
        <ProgressRing progress={candidate.progress} size={56} strokeWidth={4} />
      </div>

      <div className="space-y-3 mb-5">
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <BookOpen className="w-4 h-4" />
          <span>{candidate.education}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Signal className="w-4 h-4" />
          <span>{candidate.experience} experience</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {candidate.skills.slice(0, 4).map((skill) => (
          <Badge key={skill} variant="default">{skill}</Badge>
        ))}
        {candidate.skills.length > 4 && (
          <Badge variant="default">+{candidate.skills.length - 4}</Badge>
        )}
      </div>

      <div className="space-y-2 mb-5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-secondary">Missions</span>
          <span className="text-text-primary font-medium">
            {candidate.completedMissions}/{candidate.totalMissions}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-700"
            style={{ width: `${(candidate.completedMissions / candidate.totalMissions) * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-secondary">Curriculum</span>
          <span className="text-text-primary font-medium">
            Day {candidate.curriculumDays}/{candidate.totalCurriculumDays}
          </span>
        </div>
      </div>

      {candidate.skippedTopics.length > 0 && (
        <div className="flex items-center gap-2 mb-4 text-xs text-warning">
          <SkipForward className="w-3.5 h-3.5" />
          <span>Skipped: {candidate.skippedTopics.join(', ')}</span>
        </div>
      )}

      <Button
        onClick={onSelect}
        className="w-full justify-center"
        icon={<ArrowRight className="w-4 h-4" />}
      >
        Start Interview
      </Button>
    </GlassCard>
  );
}
