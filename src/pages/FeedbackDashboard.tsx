import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInterviewStore } from '@/store/interviewStore';
import { generateMockFeedback } from '@/lib/data';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { RadarChart } from '@/components/charts/RadarChart';
import { BarChart } from '@/components/charts/BarChart';
import { AreaChart } from '@/components/charts/AreaChart';
import {
  ArrowLeft,
  Trophy,
  Target,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock,
  Zap,
  RotateCcw,
  BarChart3,
} from 'lucide-react';

export function FeedbackDashboard() {
  const { selectedCandidate, feedback, reset } = useInterviewStore();
  const navigate = useNavigate();

  // Use mock feedback if none exists
  const data = feedback || generateMockFeedback();

  useEffect(() => {
    if (!selectedCandidate) {
      navigate('/candidates');
    }
  }, [selectedCandidate, navigate]);

  if (!selectedCandidate) return null;

  const areaData = [
    { x: 'Q1', y: 65 },
    { x: 'Q2', y: 72 },
    { x: 'Q3', y: 68 },
    { x: 'Q4', y: 80 },
    { x: 'Q5', y: 75 },
    { x: 'Q6', y: 82 },
    { x: 'Q7', y: 85 },
    { x: 'Q8', y: 78 },
  ];

  const difficultyData = data.difficultyDistribution.map((d) => ({
    label: d.difficulty,
    value: d.count,
    color: d.difficulty === 'Easy' ? '#22C55E' : d.difficulty === 'Medium' ? '#F59E0B' : '#EF4444',
  }));

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-text-primary">Interview Feedback</h1>
              <p className="text-text-secondary">Detailed analysis for {selectedCandidate.name}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate('/interview')} icon={<ArrowLeft className="w-4 h-4" />}>
              Back
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                reset();
                navigate('/candidates');
              }}
              icon={<RotateCcw className="w-4 h-4" />}
            >
              New Interview
            </Button>
          </div>
        </div>

        {/* Score Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <GlassCard className="p-6 flex items-center gap-4">
            <ProgressRing progress={data.overallScore} size={72} strokeWidth={5} />
            <div>
              <div className="text-sm text-text-secondary">Overall Score</div>
              <div className="text-2xl font-bold text-text-primary">{data.overallScore}/100</div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <div className="text-sm text-text-secondary">Duration</div>
              <div className="text-2xl font-bold text-text-primary">{data.duration}m</div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-success/10 flex items-center justify-center">
              <Target className="w-6 h-6 text-success" />
            </div>
            <div>
              <div className="text-sm text-text-secondary">Coverage</div>
              <div className="text-2xl font-bold text-text-primary">{data.curriculumCoverage}%</div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-warning/10 flex items-center justify-center">
              <Zap className="w-6 h-6 text-warning" />
            </div>
            <div>
              <div className="text-sm text-text-secondary">Questions</div>
              <div className="text-2xl font-bold text-text-primary">
                {data.difficultyDistribution.reduce((a, d) => a + d.count, 0)}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" /> Performance by Topic
            </h3>
            <div className="flex justify-center">
              <RadarChart data={data.performanceByTopic} size={350} />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-secondary" /> Difficulty Distribution
            </h3>
            <div className="flex justify-center">
              <BarChart data={difficultyData} height={250} />
            </div>
          </GlassCard>
        </div>

        {/* Performance Timeline */}
        <GlassCard className="p-6 mb-8">
          <h3 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Performance Timeline
          </h3>
          <AreaChart data={areaData} height={250} />
        </GlassCard>

        {/* Strengths & Weaknesses */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" /> Strengths
            </h3>
            <div className="space-y-3">
              {data.strengths.map((strength, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl bg-success/5 border border-success/10 animate-slide-up"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-text-primary">{strength}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-danger" /> Areas for Improvement
            </h3>
            <div className="space-y-3">
              {data.weaknesses.map((weakness, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl bg-danger/5 border border-danger/10 animate-slide-up"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <XCircle className="w-4 h-4 text-danger flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-text-primary">{weakness}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Knowledge Gaps */}
        <GlassCard className="p-6 mb-8">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-warning" /> Knowledge Gaps
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.knowledgeGaps.map((gap, i) => (
              <Badge key={i} variant="warning" className="text-sm py-1 px-3">
                {gap}
              </Badge>
            ))}
          </div>
        </GlassCard>

        {/* Recommendations */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-secondary" /> Recommended Topics
            </h3>
            <div className="space-y-3">
              {data.recommendedTopics.map((topic, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-secondary/5 border border-secondary/10"
                >
                  <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center text-xs text-secondary font-medium">
                    {i + 1}
                  </div>
                  <span className="text-sm text-text-primary">{topic}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" /> Next Learning Steps
            </h3>
            <div className="space-y-3">
              {data.nextLearningSteps.map((step, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/10"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary font-medium">
                    {i + 1}
                  </div>
                  <span className="text-sm text-text-primary">{step}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-center gap-4">
          <Button
            variant="outline"
            onClick={() => {
              reset();
              navigate('/candidates');
            }}
            icon={<RotateCcw className="w-4 h-4" />}
          >
            Start New Interview
          </Button>
        </div>
      </div>
    </div>
  );
}
