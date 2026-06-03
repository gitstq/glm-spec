/**
 * GLM-5.1 API Client — Interface with Zhipu AI's GLM-5.1 model
 * Supports streaming, thinking mode, and function calling
 */
interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}
interface ChatCompletionResponse {
    choices: Array<{
        message: {
            content: string;
            reasoning_content?: string;
        };
        delta?: {
            content?: string;
            reasoning_content?: string;
        };
    }>;
    usage?: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
}
export declare class GLMClient {
    private apiKey;
    private baseUrl;
    private model;
    constructor();
    setApiKey(key: string): void;
    isConfigured(): boolean;
    /**
     * Send a chat completion request to GLM-5.1
     */
    chat(messages: ChatMessage[], options?: {
        stream?: boolean;
        thinking?: boolean;
        maxTokens?: number;
        temperature?: number;
        onThinking?: (content: string) => void;
        onChunk?: (content: string) => void;
    }): Promise<{
        content: string;
        thinking?: string;
        usage?: ChatCompletionResponse['usage'];
    }>;
    /**
     * Stream chat completion from GLM-5.1
     */
    private streamChat;
}
export {};
//# sourceMappingURL=glm-client.d.ts.map