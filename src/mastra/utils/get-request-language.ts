import type { RequestContext } from '@mastra/core/request-context';

export type SupportedLanguage = 'en' | 'es';

export function getRequestLanguage(
  requestContext: RequestContext | undefined,
): SupportedLanguage {
  return requestContext?.get('language') === 'es' ? 'es' : 'en';
}
