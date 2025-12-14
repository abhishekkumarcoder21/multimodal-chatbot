import { motion } from 'framer-motion';
import { Persona } from '@/lib/personas';
import { cn } from '@/lib/utils';

interface PersonaCardProps {
  persona: Persona;
  isSelected: boolean;
  onSelect: () => void;
}

export function PersonaCard({ persona, isSelected, onSelect }: PersonaCardProps) {
  return (
    <motion.button
      onClick={onSelect}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'w-full p-3 rounded-xl text-left transition-all duration-300',
        'border-2 hover:border-opacity-60',
        isSelected
          ? `${persona.glowClass} border-current bg-card`
          : 'border-transparent bg-sidebar-accent hover:bg-accent'
      )}
      style={{
        borderColor: isSelected ? `hsl(var(--persona-${persona.id}))` : undefined,
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center text-xl',
            persona.colorClass,
            'text-background'
          )}
        >
          {persona.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-foreground truncate">{persona.name}</h3>
          <p className="text-xs text-muted-foreground truncate">{persona.description}</p>
        </div>
      </div>
    </motion.button>
  );
}
