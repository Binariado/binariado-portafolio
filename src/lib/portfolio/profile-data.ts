export interface ProfileData {
  name: string;
  titles: {
    en: string;
    es: string;
  };
  location: string;
  status: {
    en: string;
    es: string;
  };
  shortBio: {
    en: string;
    es: string;
  };
  experience: {
    totalYears: string;
    leadershipYears: {
      value: number;
      qualifier: 'approximately';
    };
    areas: string[];
  };
  currentWork: CurrentWork;
  coreStack: string[];
  projects: Project[];
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
    resume: string;
  };
}

export interface CurrentWork {
  focus: {
    en: string;
    es: string;
  };
  activeProjectIds: string[];
  lastUpdated: string;
}

export interface Project {
  id: string;
  name: string;
  description: {
    en: string;
    es: string;
  };
  tech: string[];
  featured: boolean;
}

export const profileData: ProfileData = {
  name: 'Brayan Salgado',
  titles: {
    en: 'Technical Leader · Backend & Platform Developer',
    es: 'Líder Técnico · Desarrollador Backend y de Plataformas',
  },
  location: 'Colombia',
  status: {
    en: 'Available',
    es: 'Disponible',
  },
  shortBio: {
    en: 'Software developer with 7+ years of experience, specialized in backend, platforms, software architecture, microservices, and AI integration. 3+ years leading technical teams and coordinating development processes from planning to delivery.',
    es: 'Desarrollador de software con más de 7 años de experiencia, especializado en backend, plataformas, arquitectura de software, microservicios e integración de inteligencia artificial. Tengo aproximadamente 3 años de experiencia liderando equipos técnicos y coordinando procesos de desarrollo desde la planificación hasta la entrega.',
  },
  experience: {
    totalYears: '7+',
    leadershipYears: {
      value: 3,
      qualifier: 'approximately' as const,
    },
    areas: ['backend', 'platform', 'ai'],
  },
  currentWork: {
    focus: {
      es: 'Actualmente Brayan está desarrollando EKKLO, Quillora Suite y Pet Crush, tres proyectos enfocados en plataformas digitales, colaboración, gestión e integración tecnológica.',
      en: 'Brayan is currently developing EKKLO, Quillora Suite, and Pet Crush, three projects focused on digital platforms, collaboration, management, and technology integration.',
    },
    activeProjectIds: ['ekklo', 'quillora-suite', 'pet-crush'],
    lastUpdated: '2026-07-27',
  },
  coreStack: [
    'TypeScript',
    'Node.js',
    'NestJS',
    'Go',
    'Python',
    'React',
    'Next.js',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Microservices',
    'REST APIs',
    'GraphQL',
    'WebSockets',
    'Software Architecture',
    'AI Integration',
  ],
  projects: [
    {
      id: 'xylomarquet',
      name: 'Xylomarquet',
      description: {
        en: 'Headless online store developed with Next.js and TypeScript, integrated with WooCommerce. Includes a chat connected with an LLM agent.',
        es: 'Tienda online headless desarrollada con Next.js y TypeScript, integrada con WooCommerce. Incluye un chat conectado con un agente basado en un modelo LLM.',
      },
      tech: ['Next.js', 'TypeScript', 'WooCommerce', 'LLM', 'React'],
      featured: true,
    },
    {
      id: 'ekklo',
      name: 'EKKLO',
      description: {
        en: 'Technological ecosystem for churches. Includes EKKLO OPS, an application developed with Tauri, React, and Rust to manage services, attendance, equipment, reporting, auditing, and devices.',
        es: 'Ecosistema tecnológico para iglesias. Incluye EKKLO OPS, una aplicación desarrollada con Tauri, React y Rust para gestionar servicios, conteo de personas, vehículos, asistencia, equipos, reportes, auditoría y dispositivos.',
      },
      tech: ['Tauri', 'React', 'Rust', 'TypeScript'],
      featured: true,
    },
    {
      id: 'quillora-suite',
      name: 'Quillora Suite',
      description: {
        en: 'Collaborative productivity suite with multi-tenant architecture. Includes collaborative documents, forms, spreadsheets, APIs, real-time collaboration, and AI integration.',
        es: 'Suite de productividad colaborativa con arquitectura multi-tenant. Incluye documentos colaborativos, formularios, hojas de cálculo, APIs, colaboración en tiempo real e integración de inteligencia artificial.',
      },
      tech: ['Node.js', 'React', 'WebSockets', 'Multi-tenant', 'AI Integration'],
      featured: true,
    },
    {
      id: 'pet-crush',
      name: 'Pet Crush',
      description: {
        en: 'Digital platform focused on services and products for pets and veterinary clinics.',
        es: 'Plataforma digital enfocada en servicios y productos para mascotas y veterinarias.',
      },
      tech: ['TypeScript', 'Node.js', 'React', 'PostgreSQL'],
      featured: true,
    },
  ],
  socialLinks: {
    github: 'https://github.com/placeholder',
    linkedin: 'https://linkedin.com/in/placeholder',
    email: 'email@example.com',
    resume: '',
  },
};
