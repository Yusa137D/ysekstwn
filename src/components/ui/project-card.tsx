"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/types";
import { SocialIcon } from "@/components/ui/social-icon";
import { useAppContext } from "@/components/providers/app-provider";
import { withBasePath } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { copy } = useAppContext();

  return (
    <article className="card-3d card-3d-hover flex flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-zinc-950 bg-zinc-100 dark:border-zinc-200 dark:bg-zinc-900">
        <Image
          src={withBasePath(project.imageUrl)}
          alt={`${copy.projectsPage.imageAltPrefix} ${project.title}`}
          fill
          className="object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-zinc-950 bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-900 dark:border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t-2 border-zinc-100 pt-4 sm:gap-3 dark:border-zinc-800">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border-2 border-zinc-950 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white shadow-[2px_2px_0px_0px_#71717a] transition-all hover:-translate-y-0.5 sm:flex-initial sm:py-1.5 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
            >
              <span>{copy.projectsPage.liveDemo}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border-2 border-zinc-950 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 shadow-[2px_2px_0px_0px_#09090b] transition-all hover:-translate-y-0.5 hover:bg-zinc-50 sm:flex-initial sm:py-1.5 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:shadow-[2px_2px_0px_0px_#e4e4e7] dark:hover:bg-zinc-900"
            >
              <SocialIcon name="GitHub" className="h-3.5 w-3.5" />
              <span>{copy.projectsPage.github}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
