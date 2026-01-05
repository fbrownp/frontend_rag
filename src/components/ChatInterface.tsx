// src/components/ChatInterface.tsx
import { useChat } from '../hooks/useChat';
import './ChatInterface.css';
import { InputBox } from './InputBox';
import { MessageList } from './MessageList';

export function ChatInterface() {
    const { messages, sessionId, isLoading, error, sendMessage, clearChat } = useChat();

    return (
        <div className="chat-interface">
            <header className="chat-header">
                <h1>MCP Agent Chat</h1>
                <div className="header-actions">
                    <span className="session-id" title={sessionId}>
                        Session: {sessionId.slice(0, 8)}...
                    </span>
                    <button onClick={clearChat} className="clear-button">
                        New Chat
                    </button>
                </div>
            </header>

            {error && (
                <div className="error-banner">
                    <span>⚠️ {error}</span>
                </div>
            )}

            <MessageList messages={messages} isLoading={isLoading} />
            <InputBox onSend={sendMessage} isLoading={isLoading} />
        </div>
    );
}