"use client";

import { useAppContext } from "@/components/providers/app-provider";

export function Footer() {
  const { profile, copy } = useAppContext();

  return (
    <footer className="border-t-2 border-zinc-950 bg-white dark:border-zinc-200 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 border-x-2 border-zinc-950 px-4 py-5 text-center text-xs font-medium text-zinc-600 sm:flex-row sm:px-8 sm:py-6 sm:text-left dark:border-zinc-200 dark:text-zinc-400">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. {copy.footer.rights}
        </p>
        <p>{profile.location}</p>
      </div>
    </footer>
  );
}
