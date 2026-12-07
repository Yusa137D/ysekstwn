import { Language, SkillCategory } from "@/types";

export const skillsByLang: Record<Language, SkillCategory[]> = {
  id: [
    {
      category: "Frontend",
      items: ["TypeScript", "JavaScript", "Next.js", "React", "Tailwind CSS", "Flutter"],
    },
    {
      category: "Backend & Database",
      items: ["Node.js", "Python (Flask/FastAPI)", "PHP (Laravel)", "PostgreSQL", "MySQL", "Supabase"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "REST API", "Linux", "Figma", "Vercel"],
    },
  ],
  en: [
    {
      category: "Frontend",
      items: ["TypeScript", "JavaScript", "Next.js", "React", "Tailwind CSS", "Flutter"],
    },
    {
      category: "Backend & Database",
      items: ["Node.js", "Python (Flask/FastAPI)", "PHP (Laravel)", "PostgreSQL", "MySQL", "Supabase"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "REST API", "Linux", "Figma", "Vercel"],
    },
  ],
};

export const skillsData = skillsByLang.id;
