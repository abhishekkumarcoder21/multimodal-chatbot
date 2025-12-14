import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Persona } from '@/lib/personas';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  persona: Persona;
}

export function ChatInput({ onSend, disabled, persona }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    const trimmed = message.trim();
    if (trimmed && !disabled) {
      onSend(trimmed);
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [message]);

  return (
    <div className="border-t border-border bg-background/80 backdrop-blur-sm p-4">
      <div className="max-w-4xl mx-auto">
        <div
          className={cn(
            'flex items-end gap-2 bg-card rounded-2xl border border-border p-2 transition-all duration-300',
            'focus-within:border-opacity-50'
          )}
          style={{
            borderColor: `hsl(var(--persona-${persona.id}) / 0.3)`,
          }}
        >
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${persona.name}...`}
            disabled={disabled}
            rows={1}
            className={cn(
              'flex-1 bg-transparent text-foreground placeholder-muted-foreground',
              'px-3 py-2 resize-none outline-none',
              'min-h-[44px] max-h-[200px]',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          />
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={handleSubmit}
              disabled={!message.trim() || disabled}
              size="icon"
              className={cn(
                'w-10 h-10 rounded-xl transition-colors',
                persona.colorClass,
                'hover:opacity-90 disabled:opacity-30'
              )}
            >
              <Send className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
