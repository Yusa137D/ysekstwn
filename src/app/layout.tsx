import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { profileData } from "@/data/profile";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AppProvider } from "@/components/providers/app-provider";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profileData.name} — Portfolio`,
  description: profileData.tagline,
};

const themeInitScript = `
  (function() {
    try {
      var savedTheme = localStorage.getItem('portfolio-theme');
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      var savedLang = localStorage.getItem('portfolio-lang');
      if (savedLang === 'en' || savedLang === 'id') {
        document.documentElement.lang = savedLang;
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={inter.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans text-zinc-950 antialiased selection:bg-zinc-950 selection:text-white dark:text-zinc-50 dark:selection:bg-zinc-100 dark:selection:text-zinc-950">
        <AppProvider>
          <Navbar />
          <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col border-x-2 border-zinc-950 bg-white/80 backdrop-blur-[1px] dark:border-zinc-200 dark:bg-zinc-950/85">
            <main className="w-full flex-1 px-4 sm:px-8">{children}</main>
          </div>
          <Footer />
          <ScrollToTop />
        </AppProvider>
      </body>
    </html>
  );
}
