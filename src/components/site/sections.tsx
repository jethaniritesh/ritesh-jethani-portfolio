import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck, Download, Mail } from "lucide-react";

import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { skills } from "@/data/skills";
import { withBase } from "@/lib/paths";

import { contactIcons, serviceIcons, skillIcons } from "./icons";
import { ProjectCard } from "./ProjectCard";
import { btn } from "./ui";
import { VideoPlayer } from "./VideoPlayer";

export function ResumeButton({
  variant = "outline",
}: {
  variant?: "outline" | "primary" | "ghostOnDark" | "onDark";
}) {
  return (
    <a
      href={withBase(profile.resumeUrl)}
      download={profile.resumeFileName}
      className={btn({ variant })}
    >
      <Download aria-hidden="true" />
      Download Resume
    </a>
  );
}

export function AboutBlock() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
      <div className="min-w-0 space-y-4 text-base leading-relaxed sm:text-lg">
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className="card-surface min-w-0 p-6 sm:p-8">
        <h3 className="text-base font-semibold">Areas of experience</h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {profile.aboutHighlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-navy">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-teal-strong" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SkillsGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill) => {
        const Icon = skillIcons[skill.icon];
        return (
          <li key={skill.name} className="card-surface flex min-w-0 gap-4 p-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold">{skill.name}</h3>
              <p className="mt-1 text-sm leading-relaxed">{skill.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectsGrid({ limit }: { limit?: number }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {list.map((project, i) => (
        <li key={project.slug} className="min-w-0">
          <ProjectCard project={project} index={i} />
        </li>
      ))}
    </ul>
  );
}

export function AchievementsStrip() {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-navy-foreground/15 bg-navy-foreground/15 md:grid-cols-3 lg:grid-cols-5">
      {profile.achievements.map((a, i) => (
        <div
          key={a.label}
          className={`flex flex-col-reverse justify-end gap-1 bg-navy p-5 sm:p-6 ${
            i === profile.achievements.length - 1 && profile.achievements.length % 2 === 1
              ? "col-span-2 md:col-span-1"
              : ""
          }`}
        >
          <dt className="text-sm leading-snug text-navy-muted">{a.label}</dt>
          <dd className="font-heading text-3xl font-semibold text-navy-foreground sm:text-4xl">
            {a.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ExperienceTimeline() {
  return (
    <ol className="relative space-y-8 border-l-2 border-border pl-6 sm:pl-8">
      {experience.map((item) => (
        <li key={`${item.company}-${item.role}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-1.5 -left-[calc(1.5rem+7px)] size-3 rounded-full bg-primary ring-4 ring-background sm:-left-[calc(2rem+7px)]"
          />
          <div className="card-surface p-5 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="text-lg font-semibold">{item.role}</h3>
              <p className="text-sm font-medium text-muted-foreground">{item.period}</p>
            </div>
            <p className="mt-1 text-sm font-semibold text-primary">
              {item.company}
              {item.location ? <span className="text-muted-foreground"> · {item.location}</span> : null}
            </p>
            <p className="mt-3 text-sm leading-relaxed">{item.summary}</p>
            {item.highlights.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-teal-strong" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function ServicesGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${detailed ? "" : "xl:grid-cols-4"}`}>
      {services.map((service) => {
        const Icon = serviceIcons[service.icon];
        return (
          <li key={service.title} className="card-surface flex min-w-0 flex-col p-6 sm:p-7">
            <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-navy-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-lg leading-snug font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{service.description}</p>
            {detailed ? (
              <ul className="mt-5 space-y-2 border-t border-border pt-5">
                {service.includes.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-teal-strong" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function IntroVideo() {
  return (
    <VideoPlayer
      url={profile.introVideo.url}
      title={profile.introVideo.title}
      poster={profile.introVideo.poster}
      placeholderText="Introduction video coming soon."
    />
  );
}

export function ContactLinks() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {profile.contactLinks.map((link) => {
        const Icon = contactIcons[link.icon];
        const external = link.icon !== "mail";
        return (
          <li key={link.label} className="min-w-0">
            <a
              href={link.url}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="card-surface group flex items-center gap-4 p-5 transition-shadow hover:shadow-card-hover"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-base font-semibold text-navy">
                  {link.label}
                </span>
                <span className="block truncate text-sm">{link.handle}</span>
              </span>
              <ArrowRight
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function ContactCta() {
  return (
    <div className="rounded-3xl bg-navy px-6 py-12 text-center sm:px-12 sm:py-16">
      <h2 className="mx-auto max-w-2xl text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-tight font-semibold text-balance text-navy-foreground">
        Need a dashboard or report that makes your data easy to act on?
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-navy-muted">
        Available for full-time roles and freelance Excel and Power BI projects.
      </p>
      <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <Link to="/contact" className={btn({ variant: "onDark" })}>
          <Mail aria-hidden="true" />
          Contact Me
        </Link>
        <ResumeButton variant="ghostOnDark" />
      </div>
    </div>
  );
}
