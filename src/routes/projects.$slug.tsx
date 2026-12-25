import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, CircleCheck, Download, Github } from "lucide-react";
import type { ReactNode } from "react";

import { ProjectThumb } from "@/components/site/ProjectThumb";
import { ContactCta } from "@/components/site/sections";
import { Section } from "@/components/site/Section";
import { btn } from "@/components/site/ui";
import { VideoPlayer } from "@/components/site/VideoPlayer";
import { profile } from "@/data/profile";
import { getProject, projects } from "@/data/projects";
import { withBase } from "@/lib/paths";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project, index: projects.findIndex((p) => p.slug === project.slug) };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? seo({
          title: `${loaderData.project.title} — ${profile.name}`,
          description: loaderData.project.shortDescription,
          path: `/projects/${params.slug}`,
          type: "article",
        })
      : { meta: [{ title: `Project not found — ${profile.name}` }, { name: "robots", content: "noindex" }] },
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectNotFound,
});

function ProjectNotFound() {
  return (
    <Section>
      <h1 className="text-3xl font-semibold">Project not found</h1>
      <p className="mt-3">This project doesn't exist or has been moved.</p>
      <Link to="/portfolio" className={btn({ className: "mt-6" })}>
        <ArrowLeft aria-hidden="true" />
        Back to portfolio
      </Link>
    </Section>
  );
}

const pending = "Details for this section will be added soon.";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card-surface min-w-0 p-6 sm:p-7">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-3 text-sm leading-relaxed sm:text-base">{children}</div>
    </section>
  );
}

function Text({ value }: { value: string }) {
  return value ? <p>{value}</p> : <p className="text-muted-foreground italic">{pending}</p>;
}

function List({ items }: { items: string[] }) {
  if (items.length === 0) return <p className="text-muted-foreground italic">{pending}</p>;
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <CircleCheck className="mt-1 size-4 shrink-0 text-teal-strong" aria-hidden="true" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectPage() {
  const { project, index } = Route.useLoaderData();

  return (
    <article>
      <div className="border-b border-border bg-card">
        <div className="container-page grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to portfolio
            </Link>
            <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-teal-strong uppercase">
              {project.industry}
            </p>
            <h1 className="mt-2 text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] leading-tight font-semibold text-balance">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed sm:text-lg">{project.shortDescription}</p>
            <ul aria-label="Tools used" className="mt-5 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full bg-primary-soft px-3 py-1 text-sm font-medium text-navy"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className={btn({ variant: "navy" })}>
                  <Github aria-hidden="true" />
                  GitHub Repository
                </a>
              ) : (
                <span aria-disabled="true" className={btn({ variant: "outline", className: "cursor-not-allowed opacity-60" })}>
                  <Github aria-hidden="true" />
                  GitHub link coming soon
                </span>
              )}
              {project.excelDownloadUrl ? (
                <a href={withBase(project.excelDownloadUrl)} download className={btn({ variant: "outline" })}>
                  <Download aria-hidden="true" />
                  Download Excel File
                </a>
              ) : (
                <span aria-disabled="true" className={btn({ variant: "outline", className: "cursor-not-allowed opacity-60" })}>
                  <Download aria-hidden="true" />
                  Excel file coming soon
                </span>
              )}
            </div>
          </div>
          <div className="min-w-0 overflow-hidden rounded-2xl border border-border shadow-card">
            <ProjectThumb src={project.thumbnail} title={project.title} variant={index} eager />
          </div>
        </div>
      </div>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Block title="Project overview">
            <Text value={project.overview} />
          </Block>
          <Block title="Business problem">
            <Text value={project.businessProblem} />
          </Block>
          <Block title="Objectives">
            <List items={project.objectives} />
          </Block>
          <Block title="KPIs">
            <List items={project.kpis} />
          </Block>
          <Block title="Dashboard features">
            <List items={project.features} />
          </Block>
          <Block title="Business insights">
            <List items={project.insights} />
          </Block>
          <div className="lg:col-span-2">
            <Block title="Recommendations">
              <List items={project.recommendations} />
            </Block>
          </div>
        </div>

        <h2 className="mt-14 text-2xl font-semibold">Image gallery</h2>
        {project.images.length > 0 ? (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.images.map((image) => (
              <li key={image.src} className="min-w-0">
                <a
                  href={withBase(image.src)}
                  target="_blank"
                  rel="noreferrer"
                  className="block overflow-hidden rounded-xl border border-border shadow-card"
                >
                  <img
                    src={withBase(image.src)}
                    alt={image.alt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground italic">
            Dashboard screenshots will be added soon.
          </p>
        )}

        <h2 className="mt-14 text-2xl font-semibold">Dashboard video</h2>
        <div className="mt-6 max-w-4xl">
          <VideoPlayer
            url={project.videoUrl}
            title={`${project.title} walkthrough video`}
            placeholderText="Dashboard walkthrough video coming soon."
          />
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <ContactCta />
      </Section>
    </article>
  );
}
