// src/services/api.ts
import { AgentRequest } from '../types/chat.types';

const API_BASE_URL = 'http://localhost:8000'; // Change to your backend URL

export class MCPAgentAPI {
    private baseURL: string;

    constructor(baseURL: string = API_BASE_URL) {
        this.baseURL = baseURL;
    }

    /**
     * Send message to MCP agent and receive streaming response
     */
    async sendMessage(
        sessionId: string,
        query: string,
        onChunk: (text: string) => void,
        modelName: string = 'claude-sonnet-4-20250514'
    ): Promise<void> {
        const payload: AgentRequest = {
            session_id: sessionId,
            query: query,
            model_name: modelName,
        };

        try {
            const response = await fetch(`${this.baseURL}/agent`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            if (!reader) {
                throw new Error('No response body');
            }

            let buffer = '';

            while (true) {
                const { done, value } = await reader.read();

                if (done) break;

                // Decode the chunk
                buffer += decoder.decode(value, { stream: true });

                // Split by newlines (each message is newline-delimited)
                const lines = buffer.split('\n');
                buffer = lines.pop() || ''; // Keep incomplete line in buffer

                for (const line of lines) {
                    if (line.trim()) {
                        try {
                            const parsed = JSON.parse(line);
                            // Extract the text delta from the response
                            if (parsed.parts && parsed.parts[0]?.content) {
                                onChunk(parsed.parts[0].content);
                            }
                        } catch (e) {
                            console.error('Failed to parse JSON:', e);
                        }
                    }
                }
            }
        } catch (error) {
            console.error('Error sending message:', error);
            throw error;
        }
    }
}

export const apiService = new MCPAgentAPI();