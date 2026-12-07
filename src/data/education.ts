import { Education, Language } from "@/types";

export const educationByLang: Record<Language, Education[]> = {
  id: [
    {
      id: "unesa",
      degree: "S1 Teknik Informatika",
      institution: "Universitas Negeri Surabaya (PSDKU Magetan)",
      period: "2024 — Sekarang",
      description:
        "Berfokus pada pengembangan perangkat lunak (Software Engineering), struktur data, dan arsitektur aplikasi web maupun mobile.",
    },
    {
      id: "smkn-takeran",
      degree: "Computer Network Engineering (Teknik Komputer & Jaringan)",
      institution: "SMK Negeri Takeran",
      period: "Lulusan SMK",
      description:
        "Mempelajari administrasi infrastruktur jaringan, konfigurasi perangkat keras jaringan, serta dasar sistem operasi.",
    },
  ],
  en: [
    {
      id: "unesa",
      degree: "B.Sc. in Informatics",
      institution: "Universitas Negeri Surabaya (PSDKU Magetan)",
      period: "2024 — Present",
      description:
        "Focused on Software Engineering, data structures, and web as well as mobile application architecture.",
    },
    {
      id: "smkn-takeran",
      degree: "Computer Network Engineering",
      institution: "SMK Negeri Takeran",
      period: "Vocational High School Graduate",
      description:
        "Studied network infrastructure administration, networking hardware configuration, and operating system fundamentals.",
    },
  ],
};

export const educationData = educationByLang.id;
