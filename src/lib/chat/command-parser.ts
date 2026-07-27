import { profileData } from '../portfolio/profile-data';
import { translations, Language } from '../i18n/translations';

export interface CommandResult {
  content: string;
  newLanguage?: Language;
  shouldClear?: boolean;
}

export const parseCommand = (
  input: string,
  lang: Language
): CommandResult | null => {
  const trimmed = input.trim();
  if (!trimmed.startsWith('/')) return null;

  const args = trimmed.slice(1).split(' ');
  const cmd = args[0].toLowerCase();

  const t = translations[lang];

  switch (cmd) {
    case 'help':
      return { content: t.commands.help.response };

    case 'about':
      return { content: profileData.shortBio[lang] };

    case 'experience':
      return {
        content:
          lang === 'es'
            ? 'Más de 7 años desarrollando software y 3+ años liderando equipos técnicos.'
            : '7+ years building software and 3+ years leading technical teams.',
      };

    case 'projects': {
      const projList = profileData.projects
        .map((p) => `- ${p.name}: ${p.description[lang]}`)
        .join('\n\n');
      return {
        content:
          lang === 'es'
            ? `Proyectos destacados:\n\n${projList}`
            : `Featured projects:\n\n${projList}`,
      };
    }

    case 'project':
      if (args.length < 2)
        return {
          content:
            lang === 'es'
              ? 'Uso: /project [nombre]'
              : 'Usage: /project [name]',
        };
      const target = args.slice(1).join(' ').toLowerCase();
      const project = profileData.projects.find(
        (p) =>
          p.id.includes(target) || p.name.toLowerCase().includes(target)
      );
      if (project) {
        return {
          content: `${project.name}\n\n${project.description[lang]}\nStack: ${project.tech.join(', ')}`,
        };
      }
      return {
        content:
          lang === 'es'
            ? `Proyecto '${target}' no encontrado.`
            : `Project '${target}' not found.`,
      };

    case 'skills':
    case 'stack':
      return {
        content:
          (lang === 'es' ? 'Tecnologías principales:\n' : 'Core Stack:\n') +
          profileData.coreStack.join(', '),
      };

    case 'leadership':
      return {
        content:
          lang === 'es'
            ? 'Experiencia coordinando tareas, entregas, despliegues y comunicación con equipos y clientes.'
            : 'Experience coordinating tasks, deliveries, deployments, and communication with teams and clients.',
      };

    case 'contact':
      return { content: `Email: ${profileData.socialLinks.email}` };

    case 'github':
      return { content: `GitHub: ${profileData.socialLinks.github}` };

    case 'linkedin':
      return {
        content: `LinkedIn: ${profileData.socialLinks.linkedin}`,
      };

    case 'language':
    case 'lang':
      if (args[1] === 'es')
        return {
          content: 'Idioma cambiado a español.',
          newLanguage: 'es',
        };
      if (args[1] === 'en')
        return {
          content: 'Language changed to English.',
          newLanguage: 'en',
        };
      return { content: 'Usage: /language [en|es]' };

    case 'clear':
      return { content: '', shouldClear: true };

    default:
      return {
        content:
          lang === 'es'
            ? `Comando desconocido: ${cmd}. Escribe /help para ver las opciones.`
            : `Unknown command: ${cmd}. Type /help for options.`,
      };
  }
};

export const commandSuggestions = [
  '/help',
  '/about',
  '/experience',
  '/projects',
  '/project xylomarquet',
  '/project ekklo',
  '/project quillora-suite',
  '/project pet-crush',
  '/skills',
  '/stack',
  '/leadership',
  '/contact',
  '/github',
  '/linkedin',
  '/language es',
  '/language en',
  '/clear',
];
