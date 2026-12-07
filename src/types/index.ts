export type Language = "id" | "en";
export type Theme = "light" | "dark";

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Instagram" | string;
  url: string;
}

export interface Profile {
  brandName: string;
  name: string;
  role: string;
  location: string;
  availability: string;
  tagline: string;
  about: string[];
  avatarUrl: string;
  avatarSubtitle: string;
  email: string;
  socials: SocialLink[];
  pageHeaders: {
    projects: {
      badge: string;
      title: string;
      subtitle: string;
    };
    contact: {
      badge: string;
      title: string;
      subtitle: string;
    };
  };
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  year?: string;
  description: string;
  imageUrl: string;
  techStack: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface UiCopy {
  nav: {
    about: string;
    projects: string;
    contact: string;
    switchLangLabel: string;
    switchThemeToDark: string;
    switchThemeToLight: string;
  };
  aboutPage: {
    viewProjects: string;
    contactMe: string;
    educationTitle: string;
    experienceTitle: string;
    skillsTitle: string;
    profileAltPrefix: string;
  };
  projectsPage: {
    liveDemo: string;
    github: string;
    imageAltPrefix: string;
  };
  contactPage: {
    emailLabel: string;
  };
  footer: {
    rights: string;
  };
}
