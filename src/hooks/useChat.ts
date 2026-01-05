// src/hooks/useChat.ts
import { useCallback, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { apiService } from '../services/api';
import { ChatState, Message } from '../types/chat.types';

export function useChat() {
    const [state, setState] = useState<ChatState>({
        messages: [],
        sessionId: uuidv4(), // Generate UUID on first render
        isLoading: false,
        error: null,
    });

    const currentAssistantMessageRef = useRef<string>('');

    const sendMessage = useCallback(
        async (userMessage: string) => {
            if (!userMessage.trim() || state.isLoading) return;

            // Add user message
            const userMsg: Message = {
                id: uuidv4(),
                role: 'user',
                content: userMessage,
                timestamp: new Date(),
            };

            setState((prev) => ({
                ...prev,
                messages: [...prev.messages, userMsg],
                isLoading: true,
                error: null,
            }));

            // Create placeholder for assistant message
            const assistantMsgId = uuidv4();
            const assistantMsg: Message = {
                id: assistantMsgId,
                role: 'assistant',
                content: '',
                timestamp: new Date(),
            };

            setState((prev) => ({
                ...prev,
                messages: [...prev.messages, assistantMsg],
            }));

            // Reset accumulator
            currentAssistantMessageRef.current = '';

            try {
                await apiService.sendMessage(
                    state.sessionId,
                    userMessage,
                    (chunk: string) => {
                        // Accumulate the full message
                        currentAssistantMessageRef.current += chunk;

                        // Update the last message (assistant's message) with accumulated text
                        setState((prev) => {
                            const updatedMessages = [...prev.messages];
                            const lastIndex = updatedMessages.length - 1;

                            if (lastIndex >= 0 && updatedMessages[lastIndex].role === 'assistant') {
                                updatedMessages[lastIndex] = {
                                    ...updatedMessages[lastIndex],
                                    content: currentAssistantMessageRef.current,
                                };
                            }

                            return {
                                ...prev,
                                messages: updatedMessages,
                            };
                        });
                    }
                );

                setState((prev) => ({ ...prev, isLoading: false }));
            } catch (error) {
                console.error('Error:', error);
                setState((prev) => ({
                    ...prev,
                    isLoading: false,
                    error: 'Failed to send message. Please try again.',
                }));
            }
        },
        [state.sessionId, state.isLoading]
    );

    const clearChat = useCallback(() => {
        setState({
            messages: [],
            sessionId: uuidv4(), // Generate new session
            isLoading: false,
            error: null,
        });
    }, []);

    return {
        messages: state.messages,
        sessionId: state.sessionId,
        isLoading: state.isLoading,
        error: state.error,
        sendMessage,
        clearChat,
    };
}