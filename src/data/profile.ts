import { Language, Profile, UiCopy } from "@/types";

const sharedSocials = [
  {
    name: "GitHub",
    url: "https://github.com/Yusa137D",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/yusa-eka-setiawan-73b226422/",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/ysekstwn?lqvp=MWQ0dGxtcGVzYzh3YQ%3D%3D&utm_source=qr",
  },
];

export const profileByLang: Record<Language, Profile> = {
  id: {
    brandName: "Ysekstwn.dev",
    name: "Yusa Eka Setiawan",
    role: "Mahasiswa Teknik Informatika — Software Engineering Enthusiast",
    location: "Takeran, Magetan, Jawa Timur",
    availability: "Terbuka untuk Magang (Internship)",
    tagline:
      "Berawal dari latar belakang jaringan komputer, kini fokus mendalami rekayasa perangkat lunak untuk membangun aplikasi web dan mobile yang bersih serta terstruktur.",
    about: [
      "Saya merupakan lulusan SMK Negeri Takeran jurusan Computer Network Engineering (Teknik Komputer dan Jaringan) yang kini melanjutkan studi S1 Teknik Informatika di Universitas Negeri Surabaya (PSDKU Magetan).",
      "Berbekal pemahaman infrastruktur jaringan dari bangku SMK dan pengalaman praktik kerja lapangan, saat ini saya memfokuskan minat dan pengembangan diri di bidang Software Engineering—khususnya pengembangan aplikasi web full-stack dan mobile menggunakan arsitektur kode yang rapi serta mudah dipelihara.",
    ],
    avatarUrl: "/images/profile.jpg",
    avatarSubtitle: "Informatics '24",
    email: "yusaekasetiawan30@gmail.com",
    socials: sharedSocials,
    pageHeaders: {
      projects: {
        badge: "Portfolio",
        title: "Proyek Pilihan",
        subtitle: "Beberapa aplikasi dan website yang telah saya bangun dan deploy.",
      },
      contact: {
        badge: "Hubungi Saya",
        title: "Kontak",
        subtitle:
          "Tertarik berdiskusi atau memiliki kesempatan magang di bidang Software Engineering? Silakan hubungi saya melalui kanal berikut.",
      },
    },
  },
  en: {
    brandName: "Ysekstwn.dev",
    name: "Yusa Eka Setiawan",
    role: "Informatics Student — Software Engineering Enthusiast",
    location: "Takeran, Magetan, East Java, Indonesia",
    availability: "Open for Internship",
    tagline:
      "Starting from a computer networking background, now focused on software engineering to build clean, well-structured web and mobile applications.",
    about: [
      "I am a graduate of SMK Negeri Takeran majoring in Computer Network Engineering who is currently pursuing a Bachelor's degree in Informatics at Universitas Negeri Surabaya (PSDKU Magetan).",
      "Equipped with networking infrastructure fundamentals from vocational school and hands-on internship experience, I am now focusing my growth on Software Engineering—particularly full-stack web and mobile application development with clean, maintainable code architecture.",
    ],
    avatarUrl: "/images/profile.jpg",
    avatarSubtitle: "Informatics '24",
    email: "yusaekasetiawan30@gmail.com",
    socials: sharedSocials,
    pageHeaders: {
      projects: {
        badge: "Portfolio",
        title: "Selected Projects",
        subtitle: "Several applications and websites I have built and deployed.",
      },
      contact: {
        badge: "Get in Touch",
        title: "Contact",
        subtitle:
          "Interested in collaborating or have a Software Engineering internship opportunity? Feel free to reach out through the channels below.",
      },
    },
  },
};

export const uiCopyByLang: Record<Language, UiCopy> = {
  id: {
    nav: {
      about: "Tentang",
      projects: "Proyek",
      contact: "Kontak",
      switchLangLabel: "Ganti bahasa ke English",
      switchThemeToDark: "Aktifkan Dark Mode",
      switchThemeToLight: "Aktifkan Light Mode",
    },
    aboutPage: {
      viewProjects: "Lihat Proyek",
      contactMe: "Hubungi Saya",
      educationTitle: "Pendidikan",
      experienceTitle: "Pengalaman Magang",
      skillsTitle: "Keahlian & Teknologi",
      profileAltPrefix: "Foto profil",
    },
    projectsPage: {
      liveDemo: "Live Demo",
      github: "GitHub",
      imageAltPrefix: "Tampilan proyek",
    },
    contactPage: {
      emailLabel: "Email",
    },
    footer: {
      rights: "Hak cipta dilindungi.",
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      contact: "Contact",
      switchLangLabel: "Switch language to Indonesian",
      switchThemeToDark: "Switch to Dark Mode",
      switchThemeToLight: "Switch to Light Mode",
    },
    aboutPage: {
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      educationTitle: "Education",
      experienceTitle: "Internship Experience",
      skillsTitle: "Skills & Technologies",
      profileAltPrefix: "Profile photo of",
    },
    projectsPage: {
      liveDemo: "Live Demo",
      github: "GitHub",
      imageAltPrefix: "Project preview of",
    },
    contactPage: {
      emailLabel: "Email",
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
};

export const profileData = profileByLang.id;
