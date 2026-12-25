import { profile } from "@/data/profile";

interface SeoInput {
  title: string;
  description: string;
  /** Path of the page, starting with "/". */
  path: string;
  type?: "website" | "article" | "profile";
}

/** Builds the head() meta and links for a page: title, description, Open Graph and canonical. */
export function seo({ title, description, path, type = "website" }: SeoInput) {
  const url = `${profile.siteUrl.replace(/\/$/, "")}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:site_name", content: profile.name },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
