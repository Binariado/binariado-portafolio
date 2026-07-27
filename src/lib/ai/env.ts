import { z } from 'zod';

const envSchema = z.object({
  LLM_PROVIDER: z.enum(['google', 'openai']),
  LLM_MODEL: z.string().min(1),
  GOOGLE_GENERATIVE_AI_API_KEY: z.string().optional(),
  GOOGLE_API_KEY: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
});

export function validateEnv() {
  const parsed = envSchema.parse(process.env);

  if (parsed.LLM_PROVIDER === 'google') {
    if (!parsed.GOOGLE_GENERATIVE_AI_API_KEY && !parsed.GOOGLE_API_KEY) {
      throw new Error(
        'GOOGLE_GENERATIVE_AI_API_KEY or GOOGLE_API_KEY is required for Google provider',
      );
    }
  }

  if (parsed.LLM_PROVIDER === 'openai') {
    if (!parsed.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is required for OpenAI provider');
    }
  }

  return parsed;
}
