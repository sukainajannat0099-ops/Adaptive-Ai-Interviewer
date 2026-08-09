import { cn } from '@/lib/utils';
import { Message } from '@/types';
import { User, Bot } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface ChatBubbleProps {
  message: Message;
  isLast?: boolean;
}

export function ChatBubble({ message, isLast }: ChatBubbleProps) {
  const isUser = message.role === 'user';
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current && isLast && !isUser) {
      contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [message.content, isLast, isUser]);

  return (
    <div
      className={cn(
        'flex gap-3 mb-6 animate-fade-in',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      <div
        className={cn(
          'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
          isUser ? 'bg-primary/10' : 'bg-secondary/10'
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-primary" />
        ) : (
          <Bot className="w-4 h-4 text-secondary" />
        )}
      </div>
      <div
        className={cn(
          'max-w-[80%] rounded-2xl px-5 py-3.5',
          isUser
            ? 'bg-primary/10 border border-primary/20 text-text-primary'
            : 'bg-glass-panel border border-border text-text-primary'
        )}
      >
        <div ref={contentRef} className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.content}
        </div>
        <div className="mt-2 text-xs text-text-secondary">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}
