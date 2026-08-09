import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'secondary';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variant === 'default' && 'bg-white/5 text-text-secondary border border-border',
        variant === 'primary' && 'bg-primary/10 text-primary border border-primary/20',
        variant === 'success' && 'bg-success/10 text-success border border-success/20',
        variant === 'warning' && 'bg-warning/10 text-warning border border-warning/20',
        variant === 'danger' && 'bg-danger/10 text-danger border border-danger/20',
        variant === 'secondary' && 'bg-secondary/10 text-secondary border border-secondary/20',
        className
      )}
    >
      {children}
    </span>
  );
}
