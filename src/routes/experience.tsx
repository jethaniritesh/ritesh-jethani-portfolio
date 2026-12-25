import { createFileRoute } from "@tanstack/react-router";

import { AchievementsStrip, ContactCta, ExperienceTimeline, ResumeButton } from "@/components/site/sections";
import { PageHeader, Section, SectionHeading } from "@/components/site/Section";
import { profile } from "@/data/profile";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/experience")({
  head: () =>
    seo({
      title: `Experience — ${profile.name}, MIS Executive`,
      description:
        "Professional experience in MIS reporting and data analysis at Booster Plant Genetics, Nath Seeds and Wizpro Business Services.",
      path: "/experience",
    }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Professional experience"
        description="Roles in MIS, reporting and analysis, and the results delivered along the way."
      />
      <section aria-label="Key achievements" className="bg-navy py-10 sm:py-12">
        <div className="container-page">
          <AchievementsStrip />
        </div>
      </section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Timeline" title="Career so far" />
            <div className="mt-6">
              <ResumeButton variant="primary" />
            </div>
          </div>
          <ExperienceTimeline />
        </div>
      </Section>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <ContactCta />
      </Section>
    </>
  );
}
