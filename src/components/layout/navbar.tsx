"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import { useAppContext } from "@/components/providers/app-provider";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, theme, toggleTheme, profile, copy } =
    useAppContext();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { label: copy.nav.about, href: "/" },
    { label: copy.nav.projects, href: "/projects" },
    { label: copy.nav.contact, href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b-2 border-zinc-950 bg-white dark:border-zinc-200 dark:bg-zinc-950">
      <nav
        aria-label="Navigasi Utama"
        className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-2 border-x-2 border-zinc-950 px-4 sm:px-8 dark:border-zinc-200"
      >
        <Link
          href="/"
          className="shrink-0 rounded-lg border-2 border-zinc-950 bg-zinc-950 px-2.5 py-1 text-xs font-bold tracking-tight text-white shadow-[2px_2px_0px_0px_#71717a] transition-transform hover:-translate-y-0.5 sm:px-3 sm:text-sm dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
        >
          {profile.brandName}
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Nav Links */}
          <ul className="hidden items-center gap-2 sm:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={
                      isActive
                        ? "rounded-lg border-2 border-zinc-950 bg-zinc-950 px-3 py-1.5 text-sm font-semibold text-white shadow-[2px_2px_0px_0px_#71717a] dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                        : "rounded-lg border-2 border-transparent px-3 py-1.5 text-sm font-semibold text-zinc-600 transition-all hover:border-zinc-950 hover:bg-white hover:text-zinc-950 hover:shadow-[2px_2px_0px_0px_#09090b] dark:text-zinc-300 dark:hover:border-zinc-200 dark:hover:bg-zinc-900 dark:hover:text-zinc-50 dark:hover:shadow-[2px_2px_0px_0px_#e4e4e7]"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Language, Theme, Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:border-l-2 sm:border-zinc-200 sm:pl-3 dark:sm:border-zinc-800">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={copy.nav.switchLangLabel}
              title={copy.nav.switchLangLabel}
              className="inline-flex h-9 items-center gap-1 rounded-lg border-2 border-zinc-950 bg-white px-2.5 text-xs font-bold text-zinc-950 shadow-[2px_2px_0px_0px_#09090b] transition-all hover:-translate-y-0.5 hover:bg-zinc-50 active:translate-y-0 active:shadow-none dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:shadow-[2px_2px_0px_0px_#e4e4e7] dark:hover:bg-zinc-900"
            >
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{language === "id" ? "ID" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? copy.nav.switchThemeToDark
                  : copy.nav.switchThemeToLight
              }
              title={
                theme === "light"
                  ? copy.nav.switchThemeToDark
                  : copy.nav.switchThemeToLight
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-zinc-950 bg-white text-zinc-950 shadow-[2px_2px_0px_0px_#09090b] transition-all hover:-translate-y-0.5 hover:bg-zinc-50 active:translate-y-0 active:shadow-none dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:shadow-[2px_2px_0px_0px_#e4e4e7] dark:hover:bg-zinc-900"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-zinc-950 bg-white text-zinc-950 shadow-[2px_2px_0px_0px_#09090b] transition-all hover:bg-zinc-50 active:translate-y-0.5 active:shadow-none sm:hidden dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:shadow-[2px_2px_0px_0px_#e4e4e7] dark:hover:bg-zinc-900"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto max-w-4xl border-x-2 border-t-2 border-zinc-950 bg-white px-4 py-3 sm:hidden dark:border-zinc-200 dark:bg-zinc-950">
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={
                      isActive
                        ? "block w-full rounded-xl border-2 border-zinc-950 bg-zinc-950 px-4 py-2.5 text-sm font-bold text-white shadow-[2px_2px_0px_0px_#71717a] dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                        : "block w-full rounded-xl border-2 border-zinc-950 bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
