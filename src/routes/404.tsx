import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "@/components/site/NotFound";
import { profile } from "@/data/profile";

// Rendered to 404.html in the static build, which GitHub Pages shows for unknown addresses.
export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [
      { title: `Page not found — ${profile.name}` },
      { name: "description", content: "This page doesn't exist or has been moved." },
      { property: "og:title", content: `Page not found — ${profile.name}` },
      { property: "og:description", content: "This page doesn't exist or has been moved." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFound,
});
