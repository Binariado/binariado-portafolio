import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { profileData } from '@/src/lib/portfolio/profile-data';
import { normalizeTechnology } from '@/src/lib/portfolio/technology-aliases';
import { getRequestLanguage } from '../utils/get-request-language';

export const listProjects = createTool({
  id: 'listProjects',
  description:
    'List Brayan Salgado projects. Supports filtering by technology and featured projects only.',
  inputSchema: z.object({
    technology: z.string().trim().min(1).optional(),
    featuredOnly: z.boolean().default(false),
  }),
  execute: async ({ technology, featuredOnly }, context) => {
    const language = getRequestLanguage(context.requestContext);

    let projects = profileData.projects;

    if (featuredOnly) {
      projects = projects.filter((p) => p.featured);
    }

    if (technology) {
      const normalized = normalizeTechnology(technology);
      if (normalized) {
        projects = projects.filter((p) =>
          p.tech.some(
            (t) => t.toLowerCase() === normalized.toLowerCase(),
          ),
        );
      }
    }

    return {
      projects: projects.map((p) => ({
        id: p.id,
        name: p.name,
        summary: p.description[language],
        technologies: p.tech,
        featured: p.featured,
      })),
      total: projects.length,
    };
  },
});
