import type { Language } from "./config";

export interface UIStrings {
  documentTitle: string;
  profile: {
    role: string;
    tagline: string;
  };
  about: {
    title: string;
    skillsTitle: string;
    paragraphs: string[];
  };
  experience: {
    title: string;
  };
  education: {
    title: string;
    moreInfo: string;
  };
  projects: {
    title: string;
    featured: string;
  };
  footer: {
    text: string;
  };
  cv: {
    label: string;
    href: string;
  };
  switcher: {
    label: string;
  };
}

export const ui: Record<Language, UIStrings> = {
  en: {
    documentTitle: "Luar Jaén - Portfolio",
    profile: {
      role: "Full Stack Developer",
      tagline:
        "I build complete, robust, and scalable web applications, both on the frontend and backend.",
    },
    about: {
      title: "About Me",
      skillsTitle: "Technologies",
      paragraphs: [
        "Hi! I'm Luar, a Full Stack Developer with 2+ years of experience building SaaS applications and back-office systems. I build frontends with React and TypeScript, and RESTful APIs with Java and Spring Boot on PostgreSQL using a layered architecture.",
        "I also take those applications to production: I deploy and maintain them with Docker, Nginx and CI/CD pipelines (GitHub Actions) on Linux servers and VPS. I have worked on an AI-powered SaaS platform and use AI-assisted development tools daily.",
        "I speak Spanish and Catalan natively and English at B2 level. I also hold a driving licence and have my own vehicle, so I'm fully available to commute.",
      ],
    },
    experience: {
      title: "Work Experience",
    },
    education: {
      title: "Education",
      moreInfo: "Learn more",
    },
    projects: {
      title: "Projects",
      featured: "Featured project",
    },
    footer: {
      text: "Designed by Luar. Built with React and Tailwind CSS.",
    },
    cv: {
      label: "Download CV",
      href: "/documents/CV_Luar_Jaen_Full_Stack_React_Spring_Boot_EN.pdf",
    },
    switcher: {
      label: "Switch to Spanish",
    },
  },

  es: {
    documentTitle: "Luar Jaén - Portfolio",
    profile: {
      role: "Desarrollador Full Stack",
      tagline:
        "Desarrollo aplicaciones web completas, robustas y escalables, tanto en frontend como en backend.",
    },
    about: {
      title: "Sobre Mí",
      skillsTitle: "Tecnologías",
      paragraphs: [
        "¡Hola! Soy Luar, desarrollador Full Stack con más de 2 años de experiencia creando aplicaciones SaaS y sistemas de back-office. Desarrollo frontends con React y TypeScript, y APIs RESTful con Java y Spring Boot sobre PostgreSQL siguiendo una arquitectura por capas.",
        "También llevo esas aplicaciones a producción: las despliego y mantengo con Docker, Nginx y pipelines de CI/CD (GitHub Actions) en servidores Linux y VPS. He trabajado en una plataforma SaaS basada en IA y utilizo a diario herramientas de desarrollo asistido por IA.",
        "Hablo español y catalán como lenguas nativas e inglés con un nivel B2. Además, dispongo de carné de conducir y vehículo propio, por lo que tengo total disponibilidad para desplazarme.",
      ],
    },
    experience: {
      title: "Experiencia Laboral",
    },
    education: {
      title: "Educación",
      moreInfo: "Más información",
    },
    projects: {
      title: "Proyectos",
      featured: "Proyecto destacado",
    },
    footer: {
      text: "Diseñado por Luar. Hecho con React y Tailwind CSS.",
    },
    cv: {
      label: "Descargar CV",
      href: "/documents/CV_Luar_Jaen_Full_Stack_React_Spring_Boot.pdf",
    },
    switcher: {
      label: "Cambiar a inglés",
    },
  },
};
