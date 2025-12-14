import { useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from './ChatMessage';
import { TypingIndicator } from './TypingIndicator';
import { Message } from '@/lib/chatStorage';
import { Persona } from '@/lib/personas';

interface ChatWindowProps {
  messages: Message[];
  persona: Persona;
  isTyping: boolean;
}

export function ChatWindow({ messages, persona, isTyping }: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <ScrollArea className="flex-1" ref={scrollRef}>
      <div className="max-w-4xl mx-auto px-4 py-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div
              className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-6 ${persona.colorClass} ${persona.glowClass}`}
            >
              {persona.emoji}
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Chat with {persona.name}
            </h2>
            <p className="text-muted-foreground max-w-md">
              {persona.description}. Start a conversation and experience a unique AI personality!
            </p>
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <ChatMessage
                key={message.id}
                message={message}
                persona={persona}
                isLatest={index === messages.length - 1}
              />
            ))}
            <AnimatePresence>
              {isTyping && <TypingIndicator persona={persona} />}
            </AnimatePresence>
          </>
        )}
      </div>
    </ScrollArea>
  );
}
