export type AIProviderKind = 'local' | 'remote-adapter';

export interface AIProviderConfig {
  readonly kind: AIProviderKind;
  readonly model: string;
  readonly temperature?: number;
}

export interface AIRequest {
  readonly prompt: string;
  readonly systemInstruction?: string;
  readonly maxOutputTokens?: number;
}

export interface AIResponse {
  readonly text: string;
  readonly provider: string;
  readonly model: string;
}

export interface AIProvider {
  readonly name: string;
  readonly config: AIProviderConfig;
  generate(request: AIRequest): Promise<AIResponse>;
}

export function validateAIProviderConfig(config: AIProviderConfig): AIProviderConfig {
  if (config.model.trim().length === 0) {
    throw new Error('AI provider model must not be empty');
  }
  if (config.temperature !== undefined && (config.temperature < 0 || config.temperature > 2)) {
    throw new Error('AI provider temperature must be between 0 and 2');
  }
  return config;
}
