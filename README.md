# Web Portofolio — Next.js + Tailwind CSS + TypeScript

Template web portofolio modern yang rapi, responsif, mendukung dark/light mode, dan mudah dikustomisasi melalui file data di `src/data/`.

## Struktur Proyek

```
portfolio/
├── public/
│   ├── images/
│   │   ├── profile.jpg          # Ganti dengan foto profil Anda
│   │   ├── project-1.jpg        # Ganti dengan screenshot proyek 1
│   │   ├── project-2.jpg        # Ganti dengan screenshot proyek 2
│   │   └── project-3.jpg        # Ganti dengan screenshot proyek 3
│   └── cv.pdf                   # Letakkan file CV PDF Anda di sini
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/
│   │   │   ├── navbar.tsx
│   │   │   └── footer.tsx
│   │   ├── sections/
│   │   │   ├── hero.tsx
│   │   │   ├── about.tsx
│   │   │   ├── skills.tsx
│   │   │   ├── projects.tsx
│   │   │   └── contact.tsx
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── section-title.tsx
│   │       └── project-card.tsx
│   ├── data/
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   └── projects.ts
│   ├── lib/
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Cara Menjalankan

1. Install dependensi:
   ```bash
   npm install
   ```

2. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```

3. Buka `http://localhost:3000` di browser Anda.

## Kustomisasi Konten

- **Profil & Kontak**: Edit `src/data/profile.ts`
- **Daftar Keahlian**: Edit `src/data/skills.ts`
- **Daftar Proyek**: Edit `src/data/projects.ts`
- **Foto & CV**: Ganti file di `public/images/` dan `public/cv.pdf`
