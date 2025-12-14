import { useState } from 'react';
import { ChatSidebar } from '@/components/chat/ChatSidebar';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { ChatInput } from '@/components/chat/ChatInput';
import { useChat } from '@/hooks/useChat';
import { personas } from '@/lib/personas';

const Index = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const {
    messages,
    isLoading,
    currentPersona,
    sendMessage,
    changePersona,
    startNewChat,
    clearChat,
  } = useChat();

  const persona = personas[currentPersona];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <ChatSidebar
        currentPersona={currentPersona}
        onPersonaChange={changePersona}
        onNewChat={startNewChat}
        onClearChat={clearChat}
        hasMessages={messages.length > 0}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header
          className="border-b border-border px-4 py-3 bg-card/50 backdrop-blur-sm flex items-center gap-3"
        >
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${persona.colorClass}`}
          >
            <span className="text-base">{persona.emoji}</span>
          </div>
          <div>
            <h2 className="font-medium text-foreground">{persona.name}</h2>
            <p className="text-xs text-muted-foreground">{persona.description}</p>
          </div>
        </header>

        {/* Chat window */}
        <ChatWindow messages={messages} persona={persona} isTyping={isLoading} />

        {/* Input */}
        <ChatInput onSend={sendMessage} disabled={isLoading} persona={persona} />
      </main>
    </div>
  );
};

export default Index;
