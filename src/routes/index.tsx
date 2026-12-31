import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, UserRound } from "lucide-react";

import {
  AboutBlock,
  AchievementsStrip,
  ContactCta,
  IntroVideo,
  ProjectsGrid,
  ResumeButton,
  ServicesGrid,
  SkillsGrid,
} from "@/components/site/sections";
import { Section, SectionHeading } from "@/components/site/Section";
import { btn } from "@/components/site/ui";
import { profile } from "@/data/profile";
import { withBase } from "@/lib/paths";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: `${profile.name} — ${profile.title}`,
      description: `${profile.tagline} ${profile.intro}`,
      path: "/",
      type: "profile",
    }),
  component: Index,
});

function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-md">
      <div
        aria-hidden="true"
        className="absolute -top-4 -right-4 size-28 rounded-3xl border-2 border-teal sm:size-36"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -left-4 size-24 rounded-3xl bg-primary-soft sm:size-32"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-navy shadow-card-hover">
        {profile.portrait ? (
          <img
            src={withBase(profile.portrait)}
            alt={`Portrait of ${profile.name}`}
            width={800}
            height={1000}
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`Portrait placeholder for ${profile.name}`}
            className="flex size-full flex-col items-center justify-center gap-4 text-navy-muted"
          >
            <span className="flex size-28 items-center justify-center rounded-full bg-navy-foreground/10 ring-1 ring-navy-foreground/20">
              <UserRound className="size-14" strokeWidth={1.25} aria-hidden="true" />
            </span>
            <span className="text-sm">Professional portrait</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="border-b border-border bg-card">
        <div className="container-page grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:py-24">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-3 py-1.5 text-xs font-semibold text-teal-strong">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-teal" />
              {profile.tagline}
            </p>
            <h1 className="mt-5 text-[clamp(2.25rem,1.4rem+4vw,4.25rem)] leading-[1.05] font-bold tracking-tight">
              {profile.name}
            </h1>
            <p className="mt-4 font-heading text-[clamp(1.05rem,0.9rem+0.8vw,1.5rem)] leading-snug font-medium text-primary">
              {profile.heroRoles.map((role) => (
                <span key={role} className="block">
                  {role}
                </span>
              ))}
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
              {profile.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ResumeButton />
            </div>

            </div>
            <Portrait />
            </div>
            </section>

      {/* ACHIEVEMENTS */}
      <section aria-label="Key achievements" className="bg-navy py-10 sm:py-12">
        <div className="container-page">
          <AchievementsStrip />
        </div>
      </section>

      <Section id="about">
        <SectionHeading
          eyebrow="About me"
          title="An MIS and reporting professional focused on clear, usable insight"
        />
        <div className="mt-10">
          <AboutBlock />
        </div>
      </Section>

      <Section id="skills" className="border-y border-border bg-card">
        <SectionHeading
          eyebrow="Skills"
          title="Tools and techniques I work with"
          description="From raw spreadsheets to finished dashboards."
        />
        <div className="mt-10">
          <SkillsGrid />
        </div>
      </Section>

      <Section id="portfolio">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected dashboard projects"
            description="Dashboards built across sales, healthcare, retail and digital payments."
          />
          <Link to="/portfolio" className={btn({ variant: "outline", className: "self-start sm:self-auto" })}>
            All projects
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10">
          <ProjectsGrid limit={4} />
        </div>
      </Section>

      <Section id="services" className="border-y border-border bg-card">
        <SectionHeading
          eyebrow="Services"
          title="How I can help your business"
          description="Reporting and dashboard work for recruiters, freelance clients and growing teams."
        />
        <div className="mt-10">
          <ServicesGrid />
        </div>
      </Section>

      <Section id="intro-video">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading
            eyebrow="Introduction"
            title="A quick introduction"
            description="A short video about my background, the way I work and the kind of reporting problems I enjoy solving."
          />
          <IntroVideo />
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <ContactCta />
      </Section>
      <Section id="feedback">
  <div className="mx-auto max-w-4xl">
    <SectionHeading
      eyebrow="Feedback"
      title="Share Your Feedback"
      description="Your perspective matters! Share your thoughts on my portfolio, dashboards, or areas where I can improve."
    />

    <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <iframe
        src="<iframe src="https://docs.google.com/forms/d/e/1FAIpQLSfh0YgveWj5eGWNQcDMQCvCgvh-zpp_JGseNT08aoTONIoB-w/viewform?embedded=true"
        title="Portfolio Feedback Form"
        width="100%"
        height="650"
        loading="lazy"
        className="w-full border-0"
      />
    </div>
  </div>
</Section>
      
    </>
  );
}
