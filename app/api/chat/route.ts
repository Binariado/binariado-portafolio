export const runtime = 'nodejs';

import { z } from 'zod';
import { handleChatStream } from '@mastra/ai-sdk';
import { createUIMessageStreamResponse, safeValidateUIMessages } from 'ai';
import { RequestContext } from '@mastra/core/request-context';
import { getMastra } from '@/src/mastra';
import type { PortfolioUIMessage } from '@/src/lib/ai/types';

const chatBodySchema = z.object({
  language: z.enum(['en', 'es']).default('en'),
});

export async function POST(req: Request) {
  const rawBody = await req.json();

  const bodyResult = chatBodySchema.safeParse(rawBody);

  if (!bodyResult.success) {
    return Response.json(
      { error: 'Invalid request body' },
      { status: 400 },
    );
  }

  const messagesResult = await safeValidateUIMessages<PortfolioUIMessage>({
    messages: rawBody.messages,
  });

  if (!messagesResult.success) {
    return Response.json(
      { error: 'Invalid chat messages' },
      { status: 400 },
    );
  }

  const requestContext = new RequestContext<{
    language: 'en' | 'es';
  }>();

  requestContext.set('language', bodyResult.data.language);

  const mastra = getMastra();

  const stream = await handleChatStream({
    mastra,
    agentId: 'portfolio-agent',
    version: 'v6',
    params: {
      messages: messagesResult.data,
      requestContext,
    },
    onError: (error) => {
      console.error('[portfolio-agent]', error);
      return 'An error occurred while processing your request. Please try again.';
    },
  });

  return createUIMessageStreamResponse({ stream });
}
