import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { profileData } from '@/src/lib/portfolio/profile-data';

export const getProfile = createTool({
  id: 'getProfile',
  description: 'Get Brayan Salgado professional profile overview including name, title, location, and short biography.',
  inputSchema: z.object({}),
  execute: async (_input, context) => {
    const language =
      context.requestContext?.get('language') === 'es' ? 'es' : 'en';

    return {
      name: profileData.name,
      title: profileData.titles[language],
      location: profileData.location,
      shortBio: profileData.shortBio[language],
    };
  },
});
