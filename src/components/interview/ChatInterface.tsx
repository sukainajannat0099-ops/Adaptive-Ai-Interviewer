import { useState, useRef, useEffect } from 'react';
import { useInterviewStore } from '@/store/interviewStore';
import { GlassCard } from '@/components/ui/GlassCard';
import { ChatBubble } from '@/components/ui/ChatBubble';
import { AIThinking } from '@/components/ui/AIThinking';
import { Button } from '@/components/ui/Button';
import { Send, Mic, Paperclip } from 'lucide-react';

export function ChatInterface() {
  const { session, isAiThinking, sendMessage } = useInterviewStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session?.messages, isAiThinking]);

  const handleSend = () => {
    if (!input.trim() || isAiThinking) return;
    sendMessage(input.trim());
    setInput('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!session) return null;

  return (
    <div className="flex flex-col h-full">
      <GlassCard className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto p-6 space-y-2">
          {session.messages.map((msg, i) => (
            <ChatBubble
              key={msg.id}
              message={msg}
              isLast={i === session.messages.length - 1}
            />
          ))}
          {isAiThinking && <AIThinking />}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your response..."
                className="w-full bg-glass-panel border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 resize-none focus:outline-none focus:border-primary/50 transition-colors"
                rows={1}
                style={{ minHeight: '44px', maxHeight: '120px' }}
              />
            </div>
            <button className="p-3 rounded-xl bg-white/5 border border-border text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors">
              <Paperclip className="w-4 h-4" />
            </button>
            <button className="p-3 rounded-xl bg-white/5 border border-border text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors">
              <Mic className="w-4 h-4" />
            </button>
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isAiThinking}
              icon={<Send className="w-4 h-4" />}
            >
              Send
            </Button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
