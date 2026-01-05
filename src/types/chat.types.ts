// src/types/chat.types.ts
export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export interface AgentRequest {
    session_id: string;
    query: string;
    model_name?: string;
}

export interface ChatState {
    messages: Message[];
    sessionId: string;
    isLoading: boolean;
    error: string | null;
}