import { GlassCard } from './GlassCard';

export function AIThinking() {
  return (
    <GlassCard className="p-4 max-w-md mx-auto my-4">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
          </div>
          <div className="absolute inset-0 rounded-full border border-primary/30 animate-ping" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-text-primary mb-2">AI is analyzing your response</p>
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-primary animate-typing"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-2">
        {['Evaluating technical accuracy', 'Assessing depth of knowledge', 'Generating follow-up'].map((step, i) => (
          <div key={step} className="flex items-center gap-2 text-xs text-text-secondary">
            <div
              className="w-1.5 h-1.5 rounded-full bg-primary/50"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
            <span
              className="animate-fade-in"
              style={{ animationDelay: `${i * 0.5}s`, animationFillMode: 'both' }}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
