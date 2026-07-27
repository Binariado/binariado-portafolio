import { profileData } from './profile-data';

const projectAliases: Record<string, string> = {
  'pet crush': 'pet-crush',
  petcrush: 'pet-crush',
  quillora: 'quillora-suite',
  'quillora suite': 'quillora-suite',
  quillorasuite: 'quillora-suite',
  ekklo: 'ekklo',
};

export function resolveProjectId(input: string): string | null {
  const normalized = input.toLowerCase().trim();

  const byId = profileData.projects.find((p) => p.id === normalized);
  if (byId) return byId.id;

  const byAlias = projectAliases[normalized];
  if (byAlias) return byAlias;

  const byName = profileData.projects.find(
    (p) => p.name.toLowerCase() === normalized,
  );
  if (byName) return byName.id;

  return null;
}
