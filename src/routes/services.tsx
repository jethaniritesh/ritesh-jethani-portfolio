import { createFileRoute } from "@tanstack/react-router";

import { ContactCta, ServicesGrid } from "@/components/site/sections";
import { PageHeader, Section } from "@/components/site/Section";
import { profile } from "@/data/profile";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () =>
    seo({
      title: `Services — Excel & Power BI Dashboards, MIS Reporting | ${profile.name}`,
      description:
        "Excel dashboard development, Power BI dashboard development, MIS reporting and business data analysis.",
      path: "/services",
    }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Dashboards, reporting and analysis for your business"
        description="Practical reporting work that turns your existing data into something your team can use every day."
      />
      <Section>
        <ServicesGrid detailed />
      </Section>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <ContactCta />
      </Section>
    </>
  );
}
