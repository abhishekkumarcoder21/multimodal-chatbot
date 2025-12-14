import { PersonaId } from './personas';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  personaId: PersonaId;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'persona-chat-sessions';
const CURRENT_SESSION_KEY = 'persona-current-session';

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function getAllSessions(): ChatSession[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function getSession(id: string): ChatSession | null {
  const sessions = getAllSessions();
  return sessions.find(s => s.id === id) || null;
}

export function saveSession(session: ChatSession): void {
  const sessions = getAllSessions();
  const existingIndex = sessions.findIndex(s => s.id === session.id);
  
  if (existingIndex >= 0) {
    sessions[existingIndex] = { ...session, updatedAt: Date.now() };
  } else {
    sessions.unshift(session);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

export function deleteSession(id: string): void {
  const sessions = getAllSessions().filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

export function createNewSession(personaId: PersonaId): ChatSession {
  const session: ChatSession = {
    id: generateId(),
    personaId,
    messages: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  saveSession(session);
  return session;
}

export function getCurrentSessionId(): string | null {
  return localStorage.getItem(CURRENT_SESSION_KEY);
}

export function setCurrentSessionId(id: string): void {
  localStorage.setItem(CURRENT_SESSION_KEY, id);
}

export function addMessageToSession(sessionId: string, message: Omit<Message, 'id' | 'timestamp'>): Message {
  const session = getSession(sessionId);
  if (!session) throw new Error('Session not found');
  
  const newMessage: Message = {
    ...message,
    id: generateId(),
    timestamp: Date.now(),
  };
  
  session.messages.push(newMessage);
  saveSession(session);
  
  return newMessage;
}

export function updateLastAssistantMessage(sessionId: string, content: string): void {
  const session = getSession(sessionId);
  if (!session) return;
  
  const lastMessage = session.messages[session.messages.length - 1];
  if (lastMessage && lastMessage.role === 'assistant') {
    lastMessage.content = content;
    saveSession(session);
  }
}

export function clearSessionMessages(sessionId: string): void {
  const session = getSession(sessionId);
  if (!session) return;
  
  session.messages = [];
  saveSession(session);
}
