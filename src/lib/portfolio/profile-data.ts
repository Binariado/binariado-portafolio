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
  workExperience: WorkOrganization[];
  projectExperience: ProjectExperience[];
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

export interface WorkRole {
  id: string;
  title: { es: string; en: string };
  startDate: string;
  endDate: string | null;
  location?: string;
  summary: { es: string; en: string };
  technologies: string[];
  leadership: boolean;
}

export interface WorkOrganization {
  id: string;
  company: string;
  roles: WorkRole[];
}

export interface ProjectExperience {
  id: string;
  name: string;
  role: { es: string; en: string };
  startDate: string;
  endDate: string | null;
  location?: string;
  summary: { es: string; en: string };
  technologies: string[];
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
  workExperience: [
    {
      id: 'goffay',
      company: 'Goffay',
      roles: [
        {
          id: 'goffay-team-leader',
          title: {
            es: 'Líder de equipo de desarrollo de software',
            en: 'Software Development Team Leader',
          },
          startDate: '2024-01',
          endDate: '2026-04',
          summary: {
            es: 'Coordiné el flujo de trabajo y las revisiones de código, mejorando la toma de decisiones técnicas para nuevas funcionalidades e impulsando la eficiencia del equipo. Desarrollé el frontend y el backend de la plataforma, implementando servicios REST API, microservicios y Docker, y gestionando su configuración y despliegue en producción.',
            en: 'Coordinated team workflow and code reviews, improving technical decision-making for new features and driving team efficiency. Developed the platform frontend and backend, implementing REST APIs, microservices, and Docker, and managing configuration and deployment to production.',
          },
          technologies: [
            'Python',
            'React',
            'C#',
            'PostgreSQL',
            'Next.js',
            'Node.js',
            'AWS',
            'Google Cloud',
          ],
          leadership: true,
        },
        {
          id: 'goffay-software-developer',
          title: {
            es: 'Desarrollador de software',
            en: 'Software Developer',
          },
          startDate: '2022-11',
          endDate: '2023-12',
          location: 'Barranquilla',
          summary: {
            es: 'Lideré el desarrollo del frontend y el backend de la plataforma, integrando servicios REST API, microservicios y Docker, además de gestionar la configuración y el despliegue a producción.',
            en: 'Led frontend and backend development of the platform, integrating REST APIs, microservices, and Docker, and managing configuration and deployment to production.',
          },
          technologies: [
            'Python',
            'React',
            'C#',
            'PostgreSQL',
            'Next.js',
            'Node.js',
            'AWS',
            'Google Cloud',
          ],
          leadership: false,
        },
      ],
    },
    {
      id: 'tecnicall',
      company: 'Tecnicall',
      roles: [
        {
          id: 'tecnicall-full-stack-developer',
          title: {
            es: 'Programador full stack',
            en: 'Full Stack Developer',
          },
          startDate: '2023-10',
          endDate: '2024-08',
          location: 'Barranquilla, Atlántico, Colombia',
          summary: {
            es: 'Lideré el desarrollo del frontend de la aplicación web Pide y Pasa, además de contribuir al desarrollo del backend mediante la implementación de nuevas funcionalidades con NestJS.',
            en: 'Led frontend development of the Pide y Pasa web application, and contributed to backend development by implementing new features with NestJS.',
          },
          technologies: ['React Native', 'NestJS', 'PostgreSQL'],
          leadership: false,
        },
      ],
    },
    {
      id: 'lamac',
      company: 'LAMAC Gestión, Consultoría y Asesoría S.A.S.',
      roles: [
        {
          id: 'lamac-software-developer',
          title: {
            es: 'Desarrollador de software',
            en: 'Software Developer',
          },
          startDate: '2023-03',
          endDate: '2023-10',
          summary: {
            es: 'Desarrollé y mantuve microservicios utilizando Python y Go, implementando APIs escalables y contribuyendo al despliegue de soluciones en producción.',
            en: 'Developed and maintained microservices using Python and Go, implementing scalable APIs and contributing to the deployment of production solutions.',
          },
          technologies: [
            'Django',
            'Go',
            'GORM',
            'PostgreSQL'
          ],
          leadership: false,
        },
        {
          id: 'lamac-team-leader',
          title: {
            es: 'Líder de equipo de desarrollo de software',
            en: 'Software Development Team Leader',
          },
          startDate: '2023-06',
          endDate: '2023-08',
          location: 'Barranquilla',
          summary: {
            es: 'Impulsé la motivación del equipo y contribuí a mejorar la eficiencia de los procesos de desarrollo. Colaboré en el diseño, desarrollo e implementación de nuevas funcionalidades del sistema, asegurando su calidad y alineación con los objetivos del proyecto. Además, administré la configuración de los diferentes entornos y gestioné los procesos de despliegue a producción, garantizando implementaciones estables, confiables y la continuidad operativa de la plataforma.',
            en: 'Boosted team motivation and contributed to improving development process efficiency. Collaborated on the design, development, and implementation of new system features, ensuring quality and alignment with project objectives. Additionally, managed environment configuration and production deployment processes, ensuring stable, reliable implementations and operational continuity of the platform.',
          },
          technologies: [
            'C#',
            '.NET',
            'Angular',
            'SQL Server',
            'Windows Server',
          ],
          leadership: true,
        },
      ],
    },
    {
      id: 'ruedata',
      company: 'Ruedata',
      roles: [
        {
          id: 'ruedata-backend-developer',
          title: {
            es: 'Desarrollador backend',
            en: 'Back End Developer',
          },
          startDate: '2021-05',
          endDate: '2023-01',
          summary: {
            es: 'Desarrollo y mantenimiento del backend de la plataforma Ruedata, cuyo objetivo es ayudar a reducir el consumo de llantas mediante el análisis de datos.',
            en: 'Development and maintenance of the Ruedata platform backend, focused on helping reduce tire consumption through data analysis.',
          },
          technologies: ['Flask', 'Django', 'PostgreSQL'],
          leadership: false,
        },
      ],
    },
    {
      id: 'imuko',
      company: 'IMUKO',
      roles: [
        {
          id: 'imuko-mobile-developer',
          title: {
            es: 'Desarrollador de aplicaciones para móviles',
            en: 'Mobile Application Developer',
          },
          startDate: '2022-03',
          endDate: '2022-09',
          location: 'Barranquilla',
          summary: {
            es: 'Diseñé y desarrollé aplicaciones personalizadas, implementando APIs REST y servicios web, y gestionando la configuración y el despliegue de las aplicaciones en distintos entornos.',
            en: 'Designed and developed custom applications, implementing REST APIs and web services, and managing application configuration and deployment across different environments.',
          },
          technologies: ['React Native', 'React'],
          leadership: false,
        },
      ],
    },
    {
      id: 'fundacion-grupo-estudio',
      company: 'Fundación Grupo Estudio',
      roles: [
        {
          id: 'fundacion-grupo-estudio-software-developer',
          title: {
            es: 'Desarrollador de software',
            en: 'Software Developer',
          },
          startDate: '2020-10',
          endDate: '2021-04',
          summary: {
            es: 'Desarrollo y mantenimiento de plataformas administrativas para la fundación.',
            en: 'Development and maintenance of administrative platforms for the foundation.',
          },
          technologies: [
            'Laravel',
            'React',
            'Angular',
            'SQL Server',
            'MySQL',
          ],
          leadership: false,
        },
      ],
    },
    {
      id: 'bm-technology-solutions',
      company: 'BM Technology Solutions S.A.S.',
      roles: [
        {
          id: 'bm-php-developer',
          title: {
            es: 'Desarrollador PHP',
            en: 'PHP Developer',
          },
          startDate: '2020-01',
          endDate: '2020-08',
          location: 'Barranquilla',
          summary: {
            es: 'Desarrollo y mantenimiento del backend de la aplicación móvil Matecar.',
            en: 'Development and maintenance of the backend for the Matecar mobile application.',
          },
          technologies: ['Yii2', 'React Native', 'PostgreSQL'],
          leadership: false,
        },
      ],
    },
    {
      id: 'blackhost',
      company: 'BlackHost S.A.S.',
      roles: [
        {
          id: 'blackhost-full-stack-developer',
          title: {
            es: 'Desarrollador full stack',
            en: 'Full Stack Developer',
          },
          startDate: '2019-10',
          endDate: '2020-04',
          location: 'Barranquilla',
          summary: {
            es: 'Desarrollo full stack de diversas plataformas según los requerimientos de los clientes.',
            en: 'Full stack development of various platforms according to client requirements.',
          },
          technologies: ['Laravel', 'Django', 'React'],
          leadership: false,
        },
      ],
    },
    {
      id: 'gudand',
      company: 'Gudand S.A.S.',
      roles: [
        {
          id: 'gudand-web-developer',
          title: {
            es: 'Desarrollador web',
            en: 'Web Developer',
          },
          startDate: '2019-07',
          endDate: '2019-10',
          location: 'Barranquilla',
          summary: {
            es: 'Desarrollo de aplicaciones full stack para diversas plataformas solicitadas por los clientes.',
            en: 'Full stack application development for various platforms requested by clients.',
          },
          technologies: ['Laravel', 'MySQL'],
          leadership: false,
        },
      ],
    },
    {
      id: 'sena',
      company: 'SENA',
      roles: [
        {
          id: 'sena-unity-developer',
          title: {
            es: 'Desarrollador en Unity',
            en: 'Unity Developer',
          },
          startDate: '2017-05',
          endDate: '2017-10',
          location: 'Colombia',
          summary: {
            es: 'Desarrollo de un videojuego básico de demostración para la atención de personas con discapacidad en hoteles y restaurantes.',
            en: 'Development of a basic demonstration video game for assisting people with disabilities in hotels and restaurants.',
          },
          technologies: ['C#', 'MySQL'],
          leadership: false,
        },
      ],
    },
  ],
  projectExperience: [
    {
      id: 'ekklo-ops',
      name: 'EKKLO OPS',
      role: {
        es: 'Ingeniero de software',
        en: 'Software Developer',
      },
      startDate: '2026-01',
      endDate: null,
      location: 'Colombia',
      summary: {
        es: 'Diseño y desarrollo de una plataforma para administrar servicios, conteo de asistentes, vehículos, asistencia de equipos, configuración, reportes, auditoría y dispositivos. Implementación de una aplicación de escritorio con operación local, persistencia de datos y sincronización de procesos. Participación en la arquitectura técnica, diseño de módulos, lógica backend e infraestructura del proyecto.',
        en: 'Design and development of a platform for managing services, attendee counting, vehicles, team attendance, configuration, reporting, auditing, and devices. Implementation of a desktop application with local operation, data persistence, and process synchronization. Participation in technical architecture, module design, backend logic, and project infrastructure.',
      },
      technologies: [
        'Go',
        'Tauri',
        'Rust',
        'React',
        'TypeScript',
        'SQLite',
        'Zustand',
        'Tailwind CSS',
        'PostgreSQL',
      ],
    },
    {
      id: 'e-uphorbia',
      name: 'Proyecto E-uphorbia',
      role: {
        es: 'Ingeniero de software',
        en: 'Software Developer',
      },
      startDate: '2025-04',
      endDate: null,
      location: 'Colombia',
      summary: {
        es: 'Diseño de la arquitectura y desarrollo de servicios backend utilizando Go. Implementación de APIs, lógica de negocio y persistencia de información. Construcción de una solución enfocada en modularidad, mantenibilidad y crecimiento progresivo.',
        en: 'Architecture design and backend service development using Go. Implementation of APIs, business logic, and data persistence. Construction of a solution focused on modularity, maintainability, and progressive growth.',
      },
      technologies: ['Go', 'React', 'React Native', 'PostgreSQL'],
    },
  ],
};
