import { motion } from 'framer-motion';
import { Persona } from '@/lib/personas';
import { cn } from '@/lib/utils';

interface TypingIndicatorProps {
  persona: Persona;
}

export function TypingIndicator({ persona }: TypingIndicatorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex gap-3 py-4"
    >
      <div
        className={cn(
          'w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0',
          persona.colorClass
        )}
      >
        <span className="text-lg">{persona.emoji}</span>
      </div>

      <div className="bg-card rounded-2xl rounded-bl-md px-5 py-4 border border-border">
        <div className="flex gap-1.5">
          <span className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
          <span className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
          <span className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
        </div>
      </div>
    </motion.div>
  );
}
