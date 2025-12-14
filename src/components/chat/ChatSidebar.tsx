import { motion } from 'framer-motion';
import { Plus, Trash2, MessageSquare, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PersonaCard } from './PersonaCard';
import { personaList, PersonaId, personas } from '@/lib/personas';
import { cn } from '@/lib/utils';

interface ChatSidebarProps {
  currentPersona: PersonaId;
  onPersonaChange: (id: PersonaId) => void;
  onNewChat: () => void;
  onClearChat: () => void;
  hasMessages: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

export function ChatSidebar({
  currentPersona,
  onPersonaChange,
  onNewChat,
  onClearChat,
  hasMessages,
  isOpen,
  onToggle,
}: ChatSidebarProps) {
  const persona = personas[currentPersona];

  return (
    <>
      {/* Mobile toggle button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 md:hidden bg-card/80 backdrop-blur-sm border border-border"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : -320,
        }}
        className={cn(
          'fixed md:relative z-40 w-72 h-full bg-sidebar border-r border-sidebar-border',
          'flex flex-col transition-transform md:transform-none'
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center',
                persona.colorClass
              )}
            >
              <MessageSquare className="w-5 h-5 text-background" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">PersonaChat</h1>
              <p className="text-xs text-muted-foreground">AI with personality</p>
            </div>
          </div>
        </div>

        {/* Persona selector */}
        <ScrollArea className="flex-1 p-3">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground px-1 mb-3">
              SELECT PERSONA
            </p>
            {personaList.map((p) => (
              <PersonaCard
                key={p.id}
                persona={p}
                isSelected={p.id === currentPersona}
                onSelect={() => onPersonaChange(p.id)}
              />
            ))}
          </div>
        </ScrollArea>

        {/* Actions */}
        <div className="p-3 border-t border-sidebar-border space-y-2">
          <Button
            onClick={onNewChat}
            className={cn('w-full gap-2', persona.colorClass, 'hover:opacity-90')}
          >
            <Plus className="w-4 h-4" />
            New Chat
          </Button>
          {hasMessages && (
            <Button
              onClick={onClearChat}
              variant="ghost"
              className="w-full gap-2 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
              Clear Chat
            </Button>
          )}
        </div>
      </motion.aside>
    </>
  );
}
