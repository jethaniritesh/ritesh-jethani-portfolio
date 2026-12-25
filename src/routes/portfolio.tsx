import { createFileRoute } from "@tanstack/react-router";

import { ContactCta, ProjectsGrid } from "@/components/site/sections";
import { PageHeader, Section } from "@/components/site/Section";
import { profile } from "@/data/profile";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  head: () =>
    seo({
      title: `Portfolio — Excel & Power BI Dashboards by ${profile.name}`,
      description:
        "Dashboard projects including Sales Performance, Hospital Analytics, Supermarket Sales and UPI Transaction Analysis.",
      path: "/portfolio",
    }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Dashboard projects"
        description="A growing collection of Excel and Power BI dashboards. Open a project to see its goals, KPIs and features."
      />
      <Section>
        <ProjectsGrid />
      </Section>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <ContactCta />
      </Section>
    </>
  );
}
