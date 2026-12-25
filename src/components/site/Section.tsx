import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-20 lg:py-24", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-teal-strong uppercase">
        <span aria-hidden="true" className="h-px w-8 bg-teal" />
        {eyebrow}
      </p>
      <Tag className="mt-3 text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] leading-tight font-semibold text-balance">
        {title}
      </Tag>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-pretty sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

/** Slim banner at the top of inner pages. */
export function PageHeader(props: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="border-b border-border bg-card">
      <div className="container-page py-12 sm:py-16">
        <SectionHeading {...props} as="h1" />
      </div>
    </div>
  );
}
