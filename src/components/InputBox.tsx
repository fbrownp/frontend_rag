// src/components/InputBox.tsx
import { KeyboardEvent, useState } from 'react';
import './InputBox.css';

interface InputBoxProps {
    onSend: (message: string) => void;
    isLoading: boolean;
}

export function InputBox({ onSend, isLoading }: InputBoxProps) {
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (input.trim() && !isLoading) {
            onSend(input);
            setInput('');
        }
    };

    const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="input-box">
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
                disabled={isLoading}
                rows={1}
            />
            <button onClick={handleSend} disabled={isLoading || !input.trim()}>
                {isLoading ? '⏳' : '➤'}
            </button>
        </div>
    );
}