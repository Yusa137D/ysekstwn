"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useAppContext } from "@/components/providers/app-provider";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { language } = useAppContext();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 220);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const label = language === "id" ? "Kembali ke atas" : "Back to top";

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={label}
      title={label}
      className={`fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-zinc-950 bg-white text-zinc-950 shadow-[3px_3px_0px_0px_#09090b] transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-50 active:translate-y-0 active:shadow-none sm:bottom-7 sm:right-7 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:shadow-[3px_3px_0px_0px_#e4e4e7] dark:hover:bg-zinc-900 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
