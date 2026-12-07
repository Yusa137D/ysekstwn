"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { useAppContext } from "@/components/providers/app-provider";
import { SocialIcon } from "@/components/ui/social-icon";

export default function ContactPage() {
  const { profile, copy } = useAppContext();
  const { contact } = profile.pageHeaders;

  return (
    <div className="py-6 sm:py-12">
      <div className="card-3d rounded-2xl p-5 sm:p-8">
        <span className="inline-block rounded-md border border-zinc-950 bg-zinc-100 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-zinc-950 dark:border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100">
          {contact.badge}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
          {contact.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          {contact.subtitle}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="card-3d card-3d-hover flex min-w-0 items-center justify-between gap-3 rounded-xl p-3.5 sm:p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  {copy.contactPage.emailLabel}
                </p>
                <p className="truncate text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  {profile.email}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-zinc-950 dark:text-zinc-100"
              aria-hidden="true"
            />
          </a>

          {profile.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-3d card-3d-hover flex min-w-0 items-center justify-between gap-3 rounded-xl p-3.5 sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950">
                  <SocialIcon name={social.name} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                    {social.name}
                  </p>
                  <p className="truncate text-sm font-bold text-zinc-950 dark:text-zinc-50">
                    {social.url.replace("https://", "")}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-zinc-950 dark:text-zinc-100"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
