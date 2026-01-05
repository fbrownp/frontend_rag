// src/components/MessageList.tsx
import { useEffect, useRef } from 'react';
import { Message } from '../types/chat.types';
import './MessageList.css';

interface MessageListProps {
    messages: Message[];
    isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="message-list">
            {messages.length === 0 && (
                <div className="empty-state">
                    <h2>Welcome to MCP Agent</h2>
                    <p>Start a conversation by typing a message below</p>
                </div>
            )}

            {messages.map((message) => (
                <div key={message.id} className={`message ${message.role}`}>
                    <div className="message-avatar">
                        {message.role === 'user' ? '👤' : '🤖'}
                    </div>
                    <div className="message-content">
                        <div className="message-text">{message.content}</div>
                        <div className="message-timestamp">
                            {message.timestamp.toLocaleTimeString()}
                        </div>
                    </div>
                </div>
            ))}

            {isLoading && (
                <div className="message assistant">
                    <div className="message-avatar">🤖</div>
                    <div className="message-content">
                        <div className="typing-indicator">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            )}

            <div ref={messagesEndRef} />
        </div>
    );
}