import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { profileData } from '@/src/lib/portfolio/profile-data';
import { normalizeTechnology } from '@/src/lib/portfolio/technology-aliases';
import { getRequestLanguage } from '../utils/get-request-language';

export const getExperience = createTool({
  id: 'getExperience',
  description:
    'Get Brayan Salgado professional experience information. Supports general experience overview and filtering by specific technology.',
  inputSchema: z.object({
    technology: z.string().trim().min(1).optional(),
  }),
  execute: async ({ technology }, context) => {
    const language = getRequestLanguage(context.requestContext);

    if (!technology) {
      return {
        found: true,
        queryType: 'general' as const,
        totalYears: profileData.experience.totalYears,
        leadershipYears: profileData.experience.leadershipYears,
        areas: profileData.experience.areas,
        summary: profileData.shortBio[language],
        technologies: profileData.coreStack,
      };
    }

    const normalized = normalizeTechnology(technology);
    if (!normalized) {
      return {
        found: false,
        technology,
        message: 'Could not normalize the provided technology name.',
      };
    }

    const inCoreStack = profileData.coreStack.some(
      (t) => t.toLowerCase() === normalized.toLowerCase(),
    );

    const projectsWithTech = profileData.projects
      .filter((p) =>
        p.tech.some(
          (t) => t.toLowerCase() === normalized.toLowerCase(),
        ),
      )
      .map((p) => ({ id: p.id, name: p.name }));

    const isKnown =
      inCoreStack || projectsWithTech.length > 0;

    if (!isKnown) {
      return {
        found: false,
        queryType: 'byTechnology' as const,
        technology,
        normalizedTechnology: normalized,
        inCoreStack: false,
        usedInProjects: [] as { id: string; name: string }[],
        specificYearsAvailable: false,
        message: `No verified experience was found for ${technology}.`,
      };
    }

    return {
      found: true,
      queryType: 'byTechnology' as const,
      technology,
      normalizedTechnology: normalized,
      inCoreStack,
      usedInProjects: projectsWithTech,
      projectCount: projectsWithTech.length,
      specificYearsAvailable: false,
    };
  },
});
