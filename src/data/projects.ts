import { Language, Project } from "@/types";

export const projectsByLang: Record<Language, Project[]> = {
  id: [
    {
      id: "desa-bogem",
      title: "Portal Digital Desa Bogem",
      year: "2026",
      description:
        "Website resmi profil dan layanan informasi publik Desa Bogem untuk publikasi kegiatan desa, transparansi data, dan informasi administrasi warga.",
      imageUrl: "/images/project-1.jpg",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      demoUrl: "https://www.desabogem.my.id/",
      repoUrl: "https://github.com/Yusa137D",
    },
    {
      id: "craft-by-hanifa",
      title: "Craft by Hanifa — Web Katalog UMKM",
      year: "2026",
      description:
        "Website profil usaha dan katalog produk kerajinan tangan UMKM Craft by Hanifa yang responsif untuk memperluas jangkauan pemasaran digital.",
      imageUrl: "/images/project-2.jpg",
      techStack: ["Next.js", "Tailwind CSS", "Supabase"],
      demoUrl: "https://www.craftbyhanifa.com/",
      repoUrl: "https://github.com/Yusa137D",
    },
  ],
  en: [
    {
      id: "desa-bogem",
      title: "Desa Bogem Digital Portal",
      year: "2026",
      description:
        "Official village profile and public information portal for Desa Bogem, enabling village activity announcements, data transparency, and resident administration guides.",
      imageUrl: "/images/project-1.jpg",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      demoUrl: "https://www.desabogem.my.id/",
      repoUrl: "https://github.com/Yusa137D",
    },
    {
      id: "craft-by-hanifa",
      title: "Craft by Hanifa — SME Product Catalog",
      year: "2026",
      description:
        "Responsive business profile and handcrafted product catalog website for Craft by Hanifa to expand digital marketing reach.",
      imageUrl: "/images/project-2.jpg",
      techStack: ["Next.js", "Tailwind CSS", "Supabase"],
      demoUrl: "https://www.craftbyhanifa.com/",
      repoUrl: "https://github.com/Yusa137D",
    },
  ],
};

export const projectsData = projectsByLang.id;
