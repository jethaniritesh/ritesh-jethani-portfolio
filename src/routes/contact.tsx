import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";

import { ContactLinks, ResumeButton } from "@/components/site/sections";
import { PageHeader, Section } from "@/components/site/Section";
import { btn } from "@/components/site/ui";
import { profile } from "@/data/profile";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: `Contact ${profile.name} — Hire an Excel & Power BI Developer`,
      description:
        "Get in touch about MIS, data analyst roles or freelance dashboard projects via LinkedIn, GitHub, Fiverr, Upwork or email.",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your data"
        description="Reach out about a role, a freelance dashboard project or a reporting requirement."
      />
      <Section>
        <ContactLinks />
        <div className="card-surface mt-10 flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold">Prefer email?</h2>
            <p className="mt-2 text-sm leading-relaxed sm:text-base">
              Send a short note about what you need and I will get back to you.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${profile.email}`} className={btn()}>
              <Mail aria-hidden="true" />
              Email Me
            </a>
            <ResumeButton />
          </div>
        </div>
      </Section>
    </>
  );
}
