export type MessageRole = 'user' | 'assistant' | 'system' | 'command';
export type MessageStatus = 'pending' | 'streaming' | 'completed' | 'error';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: number;
  status?: MessageStatus;
  isCommand?: boolean;
}

export interface ChatOptions {
  language: 'en' | 'es';
  signal?: AbortSignal;
}

export interface ChatProvider {
  sendMessage(messages: ChatMessage[], options?: ChatOptions): Promise<string>;
  streamMessage?(
    messages: ChatMessage[],
    onChunk: (chunk: string) => void,
    options?: ChatOptions
  ): Promise<void>;
}
