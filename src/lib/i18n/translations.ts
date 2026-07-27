export type Language = 'en' | 'es';

export const translations = {
  en: {
    status: {
      online: 'agent online',
      offline: 'agent offline',
      processing: 'processing request',
      retrieving: 'retrieving context',
      generating: 'generating response',
    },
    sidebar: {
      status: 'STATUS',
      location: 'LOCATION',
      coreStack: 'CORE STACK',
      commands: 'COMMANDS',
    },
    initial: {
      booting: '> booting personal agent...',
      loading: '> loading professional context...',
      loaded: '> context loaded successfully',
      experience: '7+ years building software',
      leadership: '3+ years leading technical teams',
      selectedProjects: 'Selected projects:',
      hint: 'Ask me about my experience, projects or technical background.\nType /help to see available commands.',
    },
    chat: {
      placeholder: 'Ask about my experience or type /help',
      visitor: 'visitor',
      agent: 'brayan-agent',
      system: 'system',
      error:
        'Unable to reach the agent provider. Try again or use a local command.',
    },
    commands: {
      help: {
        description: 'Shows all available commands',
        response:
          'Available commands:\n/about - Professional summary\n/experience - Experience overview\n/projects - Featured projects\n/skills - Technical skills\n/stack - Core technologies\n/leadership - Leadership experience\n/contact - Contact information\n/github - GitHub profile link\n/linkedin - LinkedIn profile link\n/language [en|es] - Change interface language\n/clear - Clear terminal history\n/help - Show this message',
      },
      about: 'about',
      experience: 'experience',
      projects: 'projects',
      skills: 'skills',
      stack: 'stack',
      leadership: 'leadership',
      contact: 'contact',
      github: 'github',
      linkedin: 'linkedin',
      clear: 'clear',
      language: 'language',
    },
  },
  es: {
    status: {
      online: 'agente en línea',
      offline: 'agente desconectado',
      processing: 'procesando solicitud',
      retrieving: 'recuperando contexto',
      generating: 'generando respuesta',
    },
    sidebar: {
      status: 'ESTADO',
      location: 'UBICACIÓN',
      coreStack: 'TECNOLOGÍAS',
      commands: 'COMANDOS',
    },
    initial: {
      booting: '> iniciando agente personal...',
      loading: '> cargando contexto profesional...',
      loaded: '> contexto cargado exitosamente',
      experience: 'Más de 7 años desarrollando software',
      leadership: 'Aproximadamente 3 años liderando equipos',
      selectedProjects: 'Proyectos destacados:',
      hint: 'Pregúntame sobre mi experiencia, proyectos o perfil técnico.\nEscribe /help para ver los comandos disponibles.',
    },
    chat: {
      placeholder: 'Pregúntame sobre mi experiencia o escribe /help',
      visitor: 'visitante',
      agent: 'brayan-agent',
      system: 'sistema',
      error:
        'No fue posible conectar con el proveedor del agente. Intenta nuevamente o utiliza un comando local.',
    },
    commands: {
      help: {
        description: 'Muestra todos los comandos disponibles',
        response:
          'Comandos disponibles:\n/about - Resumen profesional\n/experience - Resumen de experiencia\n/projects - Proyectos destacados\n/skills - Habilidades técnicas\n/stack - Tecnologías principales\n/leadership - Experiencia de liderazgo\n/contact - Información de contacto\n/github - Enlace al perfil de GitHub\n/linkedin - Enlace al perfil de LinkedIn\n/language [en|es] - Cambiar idioma de la interfaz\n/clear - Limpiar el historial\n/help - Mostrar este mensaje',
      },
      about: 'acerca de',
      experience: 'experiencia',
      projects: 'proyectos',
      skills: 'habilidades',
      stack: 'stack',
      leadership: 'liderazgo',
      contact: 'contacto',
      github: 'github',
      linkedin: 'linkedin',
      clear: 'limpiar',
      language: 'idioma',
    },
  },
};
