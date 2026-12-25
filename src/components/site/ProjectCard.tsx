import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import type { Project } from "@/data/projects";

import { ProjectThumb } from "./ProjectThumb";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="card-surface group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-card-hover">
      <div className="overflow-hidden border-b border-border">
        <ProjectThumb src={project.thumbnail} title={project.title} variant={index} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-[0.12em] text-teal-strong uppercase">
          {project.industry}
        </p>
        <h3 className="mt-2 text-lg leading-snug font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed">{project.shortDescription}</p>
        <ul aria-label="Tools used" className="mt-4 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <li
              key={tool}
              className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-navy"
            >
              {tool}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            aria-label={`View details: ${project.title}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            View Details
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
