"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  Education,
  Experience,
  Language,
  Profile,
  Project,
  SkillCategory,
  Theme,
  UiCopy,
} from "@/types";
import { profileByLang, uiCopyByLang } from "@/data/profile";
import { educationByLang } from "@/data/education";
import { experienceByLang } from "@/data/experience";
import { projectsByLang } from "@/data/projects";
import { skillsByLang } from "@/data/skills";

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  profile: Profile;
  copy: UiCopy;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: SkillCategory[];
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const THEME_STORAGE_KEY = "portfolio-theme";
const LANG_STORAGE_KEY = "portfolio-lang";

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("id");
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      const initialTheme: Theme = savedTheme === "dark" ? "dark" : "light";
      setThemeState(initialTheme);
      document.documentElement.classList.toggle("dark", initialTheme === "dark");

      const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
      const initialLang: Language = savedLang === "en" ? "en" : "id";
      setLanguageState(initialLang);
      document.documentElement.lang = initialLang;
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    document.documentElement.lang = nextLang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "id" ? "en" : "id");
  }, [language, setLanguage]);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      theme,
      setTheme,
      toggleTheme,
      profile: profileByLang[language],
      copy: uiCopyByLang[language],
      education: educationByLang[language],
      experience: experienceByLang[language],
      projects: projectsByLang[language],
      skills: skillsByLang[language],
    }),
    [language, theme, setLanguage, toggleLanguage, setTheme, toggleTheme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return ctx;
}
