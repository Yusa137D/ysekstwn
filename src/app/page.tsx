"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { useAppContext } from "@/components/providers/app-provider";
import { withBasePath } from "@/lib/utils";

export default function AboutPage() {
  const { profile, copy, education, experience, skills } = useAppContext();

  return (
    <div className="space-y-6 py-6 sm:space-y-8 sm:py-12">
      {/* Kartu Utama: Profil & Bio */}
      <section className="card-3d rounded-2xl p-5 sm:p-8">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
          {/* Kolom Foto Profil 3D */}
          <div className="md:col-span-4">
            <div className="mx-auto max-w-[210px] rounded-2xl border-2 border-zinc-950 bg-zinc-50 p-2.5 shadow-[4px_4px_0px_0px_#09090b] sm:max-w-[240px] md:max-w-none dark:border-zinc-200 dark:bg-zinc-900 dark:shadow-[4px_4px_0px_0px_#e4e4e7]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border-2 border-zinc-950 bg-zinc-200 dark:border-zinc-200 dark:bg-zinc-800">
                <Image
                  src={withBasePath(profile.avatarUrl)}
                  alt={`${copy.aboutPage.profileAltPrefix} ${profile.name}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 240px, 280px"
                  priority
                />
              </div>
              <div className="mt-2.5 px-1 text-center">
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  {profile.avatarSubtitle}
                </span>
              </div>
            </div>
          </div>

          {/* Kolom Identitas & Deskripsi */}
          <div className="md:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-zinc-950 bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-950 dark:border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100">
              <span className="h-2 w-2 rounded-full bg-zinc-950 dark:bg-zinc-100" />
              {profile.availability}
            </span>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              {profile.name}
            </h1>

            <p className="mt-1.5 text-sm font-semibold text-zinc-700 sm:text-base dark:text-zinc-300">
              {profile.role}
            </p>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {profile.about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/projects" className="btn-3d-primary w-full sm:w-auto">
                <span>{copy.aboutPage.viewProjects}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn-3d-outline w-full sm:w-auto">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{copy.aboutPage.contactMe}</span>
              </Link>
            </div>

            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              <MapPin
                className="h-4 w-4 text-zinc-950 dark:text-zinc-100"
                aria-hidden="true"
              />
              <span>{profile.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Kartu Pendidikan */}
      <section className="card-3d rounded-2xl p-5 sm:p-8">
        <h2 className="text-lg font-extrabold text-zinc-950 dark:text-zinc-50">
          {copy.aboutPage.educationTitle}
        </h2>
        <div className="mt-4 space-y-4">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="flex flex-col justify-between gap-3 rounded-xl border-2 border-zinc-950 bg-zinc-50 p-4 sm:flex-row sm:items-start dark:border-zinc-200 dark:bg-zinc-900"
            >
              <div>
                <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
                  {edu.degree}
                </h3>
                <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  {edu.institution}
                </p>
                {edu.description && (
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                    {edu.description}
                  </p>
                )}
              </div>
              <span className="w-fit shrink-0 rounded-lg border border-zinc-950 bg-white px-3 py-1 text-xs font-bold text-zinc-950 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100">
                {edu.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Kartu Pengalaman Magang */}
      <section className="card-3d rounded-2xl p-5 sm:p-8">
        <h2 className="text-lg font-extrabold text-zinc-950 dark:text-zinc-50">
          {copy.aboutPage.experienceTitle}
        </h2>
        <div className="mt-4 space-y-4">
          {experience.map((exp) => (
            <div
              key={exp.id}
              className="flex flex-col justify-between gap-3 rounded-xl border-2 border-zinc-950 bg-zinc-50 p-4 sm:flex-row sm:items-start dark:border-zinc-200 dark:bg-zinc-900"
            >
              <div>
                <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  {exp.company}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                  {exp.description}
                </p>
              </div>
              <span className="w-fit shrink-0 rounded-lg border border-zinc-950 bg-white px-3 py-1 text-xs font-bold text-zinc-950 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100">
                {exp.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Kartu Keahlian & Teknologi */}
      <section className="card-3d rounded-2xl p-5 sm:p-8">
        <h2 className="text-lg font-extrabold text-zinc-950 dark:text-zinc-50">
          {copy.aboutPage.skillsTitle}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border-2 border-zinc-950 bg-zinc-50 p-4 dark:border-zinc-200 dark:bg-zinc-900"
            >
              <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-zinc-950 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-900 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
