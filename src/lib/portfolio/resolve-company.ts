import { profileData } from './profile-data';

const companyAliases: Record<string, string> = {
  goffay: 'goffay',
  tecnicall: 'tecnicall',
  lamac: 'lamac',
  'lamac gestión': 'lamac',
  'lamac gestión, consultoría y asesoría s.a.s.': 'lamac',
  'lamac gestion': 'lamac',
  'lamac gestion, consultoria y asesoria s.a.s.': 'lamac',
  ruedata: 'ruedata',
  imuko: 'imuko',
  'fundación grupo estudio': 'fundacion-grupo-estudio',
  'fundacion grupo estudio': 'fundacion-grupo-estudio',
  'grupo estudio': 'fundacion-grupo-estudio',
  'bm technology solutions': 'bm-technology-solutions',
  'bm technology solutions s.a.s.': 'bm-technology-solutions',
  'bm technology': 'bm-technology-solutions',
  bm: 'bm-technology-solutions',
  blackhost: 'blackhost',
  'blackhost s.a.s.': 'blackhost',
  'black host': 'blackhost',
  gudand: 'gudand',
  'gudand s.a.s.': 'gudand',
  sena: 'sena',
};

export function resolveCompanyId(input: string): string | null {
  const normalized = input.toLowerCase().trim();

  const byAlias = companyAliases[normalized];
  if (byAlias) return byAlias;

  const byId = profileData.workExperience.find(
    (org) => org.id === normalized,
  );
  if (byId) return byId.id;

  const byName = profileData.workExperience.find(
    (org) => org.company.toLowerCase() === normalized,
  );
  if (byName) return byName.id;

  return null;
}
