import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { profileData } from '@/src/lib/portfolio/profile-data';
import { resolveProjectId } from '@/src/lib/portfolio/resolve-project';
import { getRequestLanguage } from '../utils/get-request-language';

export const getProjectDetails = createTool({
  id: 'getProjectDetails',
  description:
    'Get detailed information about a specific Brayan Salgado project by its ID, name, or alias.',
  inputSchema: z.object({
    projectId: z.string().trim().min(1),
  }),
  execute: async ({ projectId }, context) => {
    const language = getRequestLanguage(context.requestContext);

    const resolvedId = resolveProjectId(projectId);

    if (!resolvedId) {
      return {
        found: false,
        requestedProject: projectId,
        availableProjects: profileData.projects.map((p) => ({
          id: p.id,
          name: p.name,
        })),
      };
    }

    const project = profileData.projects.find(
      (p) => p.id === resolvedId,
    );

    if (!project) {
      return {
        found: false,
        requestedProject: projectId,
        resolvedId,
        availableProjects: profileData.projects.map((p) => ({
          id: p.id,
          name: p.name,
        })),
      };
    }

    return {
      found: true,
      project: {
        id: project.id,
        name: project.name,
        description: project.description[language],
        technologies: project.tech,
        featured: project.featured,
      },
    };
  },
});
