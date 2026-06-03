/**
 * GLM-5.1 API Client — Interface with Zhipu AI's GLM-5.1 model
 * Supports streaming, thinking mode, and function calling
 */

import { getConfig } from '../utils/config.js';

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionRequest {
  model: string;
  messages: ChatMessage[];
  stream?: boolean;
  thinking?: { type: 'enabled' | 'disabled' };
  max_tokens?: number;
  temperature?: number;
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

export class GLMClient {
  private apiKey: string;
  private baseUrl: string;
  private model: string;

  constructor() {
    const config = getConfig();
    this.apiKey = config.apiKey || '';
    this.baseUrl = config.apiBaseUrl || 'https://open.bigmodel.cn/api/paas/v4';
    this.model = config.model || 'glm-5.1';
  }

  setApiKey(key: string): void {
    this.apiKey = key;
  }

  isConfigured(): boolean {
    return !!this.apiKey;
  }

  /**
   * Send a chat completion request to GLM-5.1
   */
  async chat(
    messages: ChatMessage[],
    options?: {
      stream?: boolean;
      thinking?: boolean;
      maxTokens?: number;
      temperature?: number;
      onThinking?: (content: string) => void;
      onChunk?: (content: string) => void;
    }
  ): Promise<{ content: string; thinking?: string; usage?: ChatCompletionResponse['usage'] }> {
    if (!this.isConfigured()) {
      throw new Error('GLM-5.1 API key not configured. Run `glm-spec configure` first.');
    }

    const body: ChatCompletionRequest = {
      model: this.model,
      messages,
      stream: options?.stream ?? false,
      thinking: { type: options?.thinking !== false ? 'enabled' : 'disabled' },
      max_tokens: options?.maxTokens ?? 65536,
      temperature: options?.temperature ?? 0.7,
    };

    if (body.stream) {
      return this.streamChat(body, options?.onThinking, options?.onChunk);
    }

    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`GLM-5.1 API error (${response.status}): ${errorText}`);
    }

    const data = (await response.json()) as ChatCompletionResponse;
    const choice = data.choices[0];

    return {
      content: choice.message.content || '',
      thinking: choice.message.reasoning_content,
      usage: data.usage,
    };
  }

  /**
   * Stream chat completion from GLM-5.1
   */
  private async streamChat(
    body: ChatCompletionRequest,
    onThinking?: (content: string) => void,
    onChunk?: (content: string) => void
  ): Promise<{ content: string; thinking?: string; usage?: ChatCompletionResponse['usage'] }> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`GLM-5.1 API error (${response.status}): ${errorText}`);
    }

    const reader = response.body?.getReader();
    if (!reader) throw new Error('No response body');

    let fullContent = '';
    let fullThinking = '';
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n').filter(l => l.startsWith('data: '));

      for (const line of lines) {
        const data = line.slice(6);
        if (data === '[DONE]') continue;

        try {
          const parsed = JSON.parse(data);
          const delta = parsed.choices?.[0]?.delta;
          
          if (delta?.reasoning_content) {
            fullThinking += delta.reasoning_content;
            onThinking?.(delta.reasoning_content);
          }
          if (delta?.content) {
            fullContent += delta.content;
            onChunk?.(delta.content);
          }
        } catch {
          // Skip malformed chunks
        }
      }
    }

    return {
      content: fullContent,
      thinking: fullThinking || undefined,
    };
  }
}