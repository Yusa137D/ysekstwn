import { Experience, Language } from "@/types";

export const experienceByLang: Record<Language, Experience[]> = {
  id: [
    {
      id: "bimakom-madiun",
      role: "Teknisi Magang / Praktik Kerja Lapangan (PKL)",
      company: "Bimakom Madiun (Bima Komputer)",
      period: "Masa SMK",
      description:
        "Menangani diagnostik dan perbaikan perangkat keras (laptop, PC, dan printer), instalasi sistem operasi serta perangkat lunak, perakitan unit komputer, dan pengecekan perangkat jaringan di pusat layanan IT & ritel komputer.",
    },
  ],
  en: [
    {
      id: "bimakom-madiun",
      role: "Technician Intern (Field Work Practice)",
      company: "Bimakom Madiun (Bima Komputer)",
      period: "Vocational High School",
      description:
        "Handled hardware diagnostics and repair (laptops, PCs, and printers), operating system and software installation, PC assembly, and network device troubleshooting at an IT service center and computer retail store.",
    },
  ],
};

export const experienceData = experienceByLang.id;
