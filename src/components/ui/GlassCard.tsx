import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({ children, className, hover = false, glow = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-2xl border border-border bg-panel backdrop-blur-xl',
        hover && 'transition-all duration-300 hover:bg-glass-panel hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5',
        glow && 'animate-pulse-glow',
        className
      )}
    >
      {children}
    </div>
  );
}
