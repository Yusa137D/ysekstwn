"use client";

import { useAppContext } from "@/components/providers/app-provider";
import { ProjectCard } from "@/components/ui/project-card";

export default function ProjectsPage() {
  const { profile, projects } = useAppContext();
  const { projects: header } = profile.pageHeaders;

  return (
    <div className="py-6 sm:py-12">
      <div className="mb-6 sm:mb-8">
        <span className="inline-block rounded-md border border-zinc-950 bg-white px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-zinc-950 shadow-[2px_2px_0px_0px_#09090b] dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:shadow-[2px_2px_0px_0px_#e4e4e7]">
          {header.badge}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
          {header.title}
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {header.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
