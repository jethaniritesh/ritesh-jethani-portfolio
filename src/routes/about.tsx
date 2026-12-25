import { createFileRoute } from "@tanstack/react-router";

import { AboutBlock, ContactCta, IntroVideo, SkillsGrid } from "@/components/site/sections";
import { PageHeader, Section, SectionHeading } from "@/components/site/Section";
import { profile } from "@/data/profile";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: `About ${profile.name} — MIS & Data Analyst`,
      description:
        "MIS and reporting professional experienced in Advanced Excel, Power BI, KPI tracking, dashboard development and business performance analysis.",
      path: "/about",
      type: "profile",
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About me"
        title={`${profile.name} — MIS, reporting and data analysis`}
        description={profile.tagline}
      />
      <Section>
        <AboutBlock />
      </Section>
      <Section className="border-y border-border bg-card">
        <SectionHeading eyebrow="Skills" title="Tools and techniques I work with" />
        <div className="mt-10">
          <SkillsGrid />
        </div>
      </Section>
      <Section>
        <SectionHeading eyebrow="Introduction" title="A quick introduction" />
        <div className="mt-10 max-w-4xl">
          <IntroVideo />
        </div>
      </Section>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <ContactCta />
      </Section>
    </>
  );
}
