import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { profileData } from '@/src/lib/portfolio/profile-data';
import { normalizeTechnology } from '@/src/lib/portfolio/technology-aliases';
import { resolveCompanyId } from '@/src/lib/portfolio/resolve-company';
import { getRequestLanguage } from '../utils/get-request-language';

export const getWorkExperience = createTool({
  id: 'getWorkExperience',
  description:
    'Get Brayan Salgado employment history, including companies, organizations, roles, responsibilities, technologies used professionally, and leadership experience.',
  inputSchema: z.object({
    company: z.string().trim().min(1).optional(),
    technology: z.string().trim().min(1).optional(),
    leadershipOnly: z.boolean().default(false),
    currentOnly: z.boolean().default(false),
    roleTitle: z.string().trim().min(1).optional(),
  }),
  execute: async (filters, context) => {
    const language = getRequestLanguage(context.requestContext);

    const requestedTech = filters.technology
      ? normalizeTechnology(filters.technology)
      : undefined;

    const normalizedRole = filters.roleTitle?.toLowerCase().trim();

    let organizations = profileData.workExperience;

    if (filters.company) {
      const companyId = resolveCompanyId(filters.company);
      if (!companyId) {
        return {
          found: false,
          queryType: 'company' as const,
          requestedCompany: filters.company,
          organizations: [],
          totalOrganizations: 0,
          totalRoles: 0,
        };
      }
      organizations = organizations.filter((o) => o.id === companyId);
    }

    const filteredOrganizations = organizations
      .map((org) => {
        let roles = org.roles;

        if (filters.currentOnly) {
          roles = roles.filter((r) => r.endDate === null);
        }

        if (filters.leadershipOnly) {
          roles = roles.filter((r) => r.leadership);
        }

        if (filters.technology && requestedTech) {
          roles = roles.filter((r) =>
            r.technologies.some(
              (t) => t.toLowerCase() === requestedTech.toLowerCase(),
            ),
          );
        }

        if (filters.roleTitle && normalizedRole) {
          roles = roles.filter(
            (r) =>
              r.title.es.toLowerCase().includes(normalizedRole) ||
              r.title.en.toLowerCase().includes(normalizedRole),
          );
        }

        return { ...org, roles };
      })
      .filter((org) => org.roles.length > 0);

    const totalRoles = filteredOrganizations.reduce(
      (sum, org) => sum + org.roles.length,
      0,
    );

    const queryType = filters.company
      ? ('company' as const)
      : filters.technology
        ? ('technology' as const)
        : filters.leadershipOnly
          ? ('leadership' as const)
          : filters.currentOnly
            ? ('current' as const)
            : filters.roleTitle
              ? ('role' as const)
              : ('all' as const);

    if (totalRoles === 0) {
      return {
        found: false,
        queryType,
        requestedCompany: filters.company ?? undefined,
        requestedTechnology: filters.technology ?? undefined,
        requestedRole: filters.roleTitle ?? undefined,
        organizations: [],
        totalOrganizations: 0,
        totalRoles: 0,
      };
    }

    return {
      found: true,
      queryType,
      organizations: filteredOrganizations.map((org) => ({
        id: org.id,
        company: org.company,
        roles: org.roles.map((r) => ({
          id: r.id,
          title: r.title,
          startDate: r.startDate,
          endDate: r.endDate,
          current: r.endDate === null,
          location: r.location ?? null,
          summary: r.summary,
          technologies: r.technologies,
          leadership: r.leadership,
        })),
      })),
      totalOrganizations: filteredOrganizations.length,
      totalRoles,
      filters: {
        company: filters.company ?? null,
        technology: filters.technology ?? null,
        leadershipOnly: filters.leadershipOnly,
        currentOnly: filters.currentOnly,
        roleTitle: filters.roleTitle ?? null,
      },
    };
  },
});
