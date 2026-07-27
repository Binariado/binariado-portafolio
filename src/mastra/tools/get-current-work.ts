import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { profileData } from '@/src/lib/portfolio/profile-data';
import { getRequestLanguage } from '../utils/get-request-language';

export const getCurrentWork = createTool({
  id: 'getCurrentWork',
  description:
    'Get information about what Brayan Salgado is currently working on, his active projects, and current professional focus.',
  inputSchema: z.object({}),
  execute: async (_input, context) => {
    const language = getRequestLanguage(context.requestContext);
    const { currentWork } = profileData;

    if (
      !currentWork.activeProjectIds.length &&
      !currentWork.focus.en
    ) {
      return {
        hasCurrentWorkData: false,
        message:
          language === 'es'
            ? 'No hay información registrada sobre el trabajo actual de Brayan.'
            : "There is no registered information about Brayan's current work.",
      };
    }

    const activeProjects = currentWork.activeProjectIds
      .map((id) => {
        const project = profileData.projects.find(
          (p) => p.id === id,
        );
        if (!project) return null;
        return {
          id: project.id,
          name: project.name,
          description: project.description[language],
          technologies: project.tech,
          featured: project.featured,
        };
      })
      .filter(
        (p): p is NonNullable<typeof p> => p !== null,
      );

    return {
      hasCurrentWorkData: true,
      focus: currentWork.focus[language] || null,
      activeProjects,
      activeProjectCount: activeProjects.length,
      lastUpdated: currentWork.lastUpdated || null,
    };
  },
});
