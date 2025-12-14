import { useState, useEffect, useCallback } from 'react';
import { toast } from '@/hooks/use-toast';
import {
  Message,
  ChatSession,
  createNewSession,
  getSession,
  saveSession,
  getCurrentSessionId,
  setCurrentSessionId,
  clearSessionMessages,
  generateId,
} from '@/lib/chatStorage';
import { PersonaId, personas } from '@/lib/personas';

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/persona-chat`;

export function useChat() {
  const [session, setSession] = useState<ChatSession | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');

  // Initialize or load session
  useEffect(() => {
    const currentId = getCurrentSessionId();
    if (currentId) {
      const existingSession = getSession(currentId);
      if (existingSession) {
        setSession(existingSession);
        return;
      }
    }
    // Create new session with default persona
    const newSession = createNewSession('comedy');
    setCurrentSessionId(newSession.id);
    setSession(newSession);
  }, []);

  const updateSession = useCallback((updates: Partial<ChatSession>) => {
    setSession((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates, updatedAt: Date.now() };
      saveSession(updated);
      return updated;
    });
  }, []);

  const changePersona = useCallback((personaId: PersonaId) => {
    const newSession = createNewSession(personaId);
    setCurrentSessionId(newSession.id);
    setSession(newSession);
  }, []);

  const startNewChat = useCallback(() => {
    if (!session) return;
    const newSession = createNewSession(session.personaId);
    setCurrentSessionId(newSession.id);
    setSession(newSession);
  }, [session]);

  const clearChat = useCallback(() => {
    if (!session) return;
    clearSessionMessages(session.id);
    setSession((prev) => (prev ? { ...prev, messages: [] } : null));
  }, [session]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!session || isLoading) return;

      const persona = personas[session.personaId];
      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content,
        timestamp: Date.now(),
      };

      // Add user message
      const updatedMessages = [...session.messages, userMessage];
      updateSession({ messages: updatedMessages });

      setIsLoading(true);
      setStreamingContent('');

      try {
        const response = await fetch(CHAT_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            persona: session.personaId,
            messages: updatedMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        if (!response.ok) {
          if (response.status === 429) {
            throw new Error('Rate limit exceeded. Please wait a moment and try again.');
          }
          if (response.status === 402) {
            throw new Error('Usage limit reached. Please add credits to continue.');
          }
          throw new Error('Failed to get response');
        }

        if (!response.body) throw new Error('No response body');

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let assistantContent = '';
        let textBuffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          textBuffer += decoder.decode(value, { stream: true });

          let newlineIndex: number;
          while ((newlineIndex = textBuffer.indexOf('\n')) !== -1) {
            let line = textBuffer.slice(0, newlineIndex);
            textBuffer = textBuffer.slice(newlineIndex + 1);

            if (line.endsWith('\r')) line = line.slice(0, -1);
            if (line.startsWith(':') || line.trim() === '') continue;
            if (!line.startsWith('data: ')) continue;

            const jsonStr = line.slice(6).trim();
            if (jsonStr === '[DONE]') break;

            try {
              const parsed = JSON.parse(jsonStr);
              const delta = parsed.choices?.[0]?.delta?.content as string | undefined;
              if (delta) {
                assistantContent += delta;
                setStreamingContent(assistantContent);
              }
            } catch {
              // Partial JSON, re-buffer and wait for more
              textBuffer = line + '\n' + textBuffer;
              break;
            }
          }
        }

        // Finalize assistant message
        const assistantMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: assistantContent,
          timestamp: Date.now(),
        };

        updateSession({ messages: [...updatedMessages, assistantMessage] });
      } catch (error) {
        console.error('Chat error:', error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error instanceof Error ? error.message : 'Failed to send message',
        });
      } finally {
        setIsLoading(false);
        setStreamingContent('');
      }
    },
    [session, isLoading, updateSession]
  );

  // Combine messages with streaming content for display
  const displayMessages = session?.messages || [];
  const messagesWithStreaming =
    isLoading && streamingContent
      ? [
          ...displayMessages,
          {
            id: 'streaming',
            role: 'assistant' as const,
            content: streamingContent,
            timestamp: Date.now(),
          },
        ]
      : displayMessages;

  return {
    session,
    messages: messagesWithStreaming,
    isLoading: isLoading && !streamingContent,
    currentPersona: session?.personaId || 'comedy',
    sendMessage,
    changePersona,
    startNewChat,
    clearChat,
  };
}
