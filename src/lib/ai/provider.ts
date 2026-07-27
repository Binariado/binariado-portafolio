export function getModelString(): string {
  const provider = process.env.LLM_PROVIDER;
  const model = process.env.LLM_MODEL;

  if (!provider || !model) {
    throw new Error('LLM_PROVIDER and LLM_MODEL environment variables are required');
  }

  const validProviders = ['google', 'openai'];
  if (!validProviders.includes(provider)) {
    throw new Error(`Invalid LLM_PROVIDER: ${provider}. Valid options: ${validProviders.join(', ')}`);
  }

  return `${provider}/${model}`;
}
