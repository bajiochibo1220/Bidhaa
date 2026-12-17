export type LanguageCode = 'en' | 'sw' | (string & {});

export interface TranslationRequest {
  readonly text: string;
  readonly sourceLanguage: LanguageCode;
  readonly targetLanguage: LanguageCode;
}

export interface TranslationResult {
  readonly text: string;
  readonly sourceLanguage: LanguageCode;
  readonly targetLanguage: LanguageCode;
}

export interface TranslationProvider {
  translate(request: TranslationRequest): Promise<TranslationResult>;
}

export function validateTranslationRequest(request: TranslationRequest): TranslationRequest {
  if (request.text.trim().length === 0) {
    throw new Error('Translation text must not be empty');
  }
  if (request.sourceLanguage.trim().length === 0 || request.targetLanguage.trim().length === 0) {
    throw new Error('Translation language codes must not be empty');
  }
  return request;
}
