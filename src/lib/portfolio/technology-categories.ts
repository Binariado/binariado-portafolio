const categories: Record<string, string[]> = {
  'Node.js': ['backend'],
  NestJS: ['backend'],
  Go: ['backend'],
  Python: ['backend'],
  React: ['frontend'],
  'Next.js': ['frontend'],
  PostgreSQL: ['data'],
  Redis: ['data'],
  Docker: ['infrastructure'],
  Microservices: ['architecture'],
  'Software Architecture': ['architecture'],
  'REST APIs': ['integration'],
  GraphQL: ['integration'],
  WebSockets: ['integration'],
  'AI Integration': ['ai'],
  TypeScript: ['language'],
};

export function getCategoriesForTechnology(tech: string): string[] {
  return categories[tech] ?? [];
}
