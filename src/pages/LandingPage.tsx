import { Link } from 'react-router-dom';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import {
  Brain,
  Zap,
  Shield,
  BarChart3,
  MessageSquare,
  Target,
  ChevronRight,
  Cpu,
  Network,
  Database,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export function LandingPage() {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>ABTalks AI Cohort Hackathon</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-text-primary leading-tight tracking-tight">
                AI-Powered
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Technical Interviews
                </span>
              </h1>

              <p className="text-lg text-text-secondary leading-relaxed max-w-xl">
                Conduct adaptive technical interviews for AI Engineering students based on their
                completed curriculum and learning progress. Intelligent, personalized, and
                enterprise-grade.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/candidates">
                  <Button size="lg" icon={<ArrowRight className="w-5 h-5" />}>
                    Start Interview
                  </Button>
                </Link>
                <Button variant="outline" size="lg">
                  View Demo
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-text-secondary">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  <span>Adaptive AI</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  <span>Real-time Analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  <span>Curriculum Aligned</span>
                </div>
              </div>
            </div>

            {/* Hero Preview Card */}
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-3xl" />
              <GlassCard className="relative p-6 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">Interview Workspace</h3>
                      <p className="text-xs text-text-secondary">Live Session</p>
                    </div>
                  </div>
                  <Badge variant="success">Active</Badge>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Brain className="w-4 h-4 text-secondary" />
                    </div>
                    <div className="bg-glass-panel rounded-xl p-3 flex-1">
                      <p className="text-sm text-text-primary">
                        Explain the self-attention mechanism in transformers. How does it differ from cross-attention?
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-4 h-4 text-primary" />
                    </div>
                    <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 flex-1">
                      <p className="text-sm text-text-primary">
                        Self-attention allows each position in a sequence to attend to all positions in the same sequence...
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-primary">78%</div>
                    <div className="text-xs text-text-secondary">Progress</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-secondary">Medium</div>
                    <div className="text-xs text-text-secondary">Difficulty</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-success">3/8</div>
                    <div className="text-xs text-text-secondary">Questions</div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">Intelligent Features</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Every component is designed to provide a premium interview experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Brain className="w-6 h-6" />,
                title: 'Adaptive AI',
                description: 'Questions dynamically adjust based on candidate performance and knowledge gaps.',
                color: 'text-primary',
                bg: 'bg-primary/10',
              },
              {
                icon: <Target className="w-6 h-6" />,
                title: 'Curriculum Aligned',
                description: 'Interviews are tailored to each student\'s completed coursework and progress.',
                color: 'text-secondary',
                bg: 'bg-secondary/10',
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: 'Real-time Analytics',
                description: 'Live performance tracking with detailed insights and progress visualization.',
                color: 'text-success',
                bg: 'bg-success/10',
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: 'Enterprise Security',
                description: 'Session data is handled with enterprise-grade security and privacy standards.',
                color: 'text-primary',
                bg: 'bg-primary/10',
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: 'Lightning Fast',
                description: 'Optimized for speed with sub-second response times and smooth animations.',
                color: 'text-warning',
                bg: 'bg-warning/10',
              },
              {
                icon: <MessageSquare className="w-6 h-6" />,
                title: 'Natural Conversation',
                description: 'AI engages in fluid, context-aware dialogue that feels human and professional.',
                color: 'text-secondary',
                bg: 'bg-secondary/10',
              },
            ].map((feature) => (
              <GlassCard key={feature.title} hover className="p-6 group">
                <div className={`w-12 h-12 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">{feature.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">How It Works</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              A streamlined process from candidate selection to detailed feedback
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Select Candidate', desc: 'Choose from pre-enrolled students with complete profiles' },
              { step: '02', title: 'AI Interview', desc: 'Engage in adaptive technical conversations powered by LLM' },
              { step: '03', title: 'Real-time Analysis', desc: 'Watch performance metrics update as the interview progresses' },
              { step: '04', title: 'Detailed Feedback', desc: 'Receive comprehensive analytics and learning recommendations' },
            ].map((item, i) => (
              <div key={i} className="relative">
                <GlassCard className="p-6 h-full">
                  <div className="text-4xl font-bold text-white/5 mb-4">{item.step}</div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{item.title}</h3>
                  <p className="text-sm text-text-secondary">{item.desc}</p>
                </GlassCard>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ChevronRight className="w-6 h-6 text-text-secondary/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Preview */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">Architecture</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Built with modern technologies for scale and performance
            </p>
          </div>

          <GlassCard className="p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">Frontend</h3>
                    <p className="text-xs text-text-secondary">React 18 + Vite</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-text-secondary">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>Tailwind CSS + shadcn/ui</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>Framer Motion animations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>Zustand state management</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Network className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">Backend</h3>
                    <p className="text-xs text-text-secondary">Node.js + Express</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-text-secondary">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>TypeScript API layer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>OpenRouter LLM integration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>In-memory session storage</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                    <Database className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">Data</h3>
                    <p className="text-xs text-text-secondary">Static + Session</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-text-secondary">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>Static curriculum.json</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>Static candidates.json</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>Real-time session state</span>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary" />
            </div>
            <span className="font-semibold text-text-primary">AI Interview Agent</span>
          </div>
          <p className="text-sm text-text-secondary">
            Built for ABTalks AI Cohort Hackathon
          </p>
        </div>
      </footer>
    </div>
  );
}
