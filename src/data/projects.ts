/**
 * PROJECTS — add a new project by copying one block below and editing it.
 *
 * Images: put them in /public/projects/<slug>/ and list the paths here,
 *   e.g. thumbnail: "projects/sales-performance-dashboard/cover.jpg"
 * Video: a YouTube / Vimeo / Google Drive link, or a file path in /public.
 * Any field left empty ("" or []) shows a tidy placeholder on the site.
 */

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  /** Used in the page address: /projects/<slug>. Lowercase letters, numbers and dashes only. */
  slug: string;
  title: string;
  industry: string;
  tools: string[];
  /** One or two sentences shown on the project card. */
  shortDescription: string;
  /** Cover image path in /public. Empty shows a generated placeholder. */
  thumbnail: string;
  overview: string;
  businessProblem: string;
  objectives: string[];
  kpis: string[];
  features: string[];
  insights: string[];
  recommendations: string[];
  images: ProjectImage[];
  videoUrl: string;
  githubUrl: string;
  excelDownloadUrl: string;
}

export const projects: Project[] = [
  {
    slug: "sales-performance-dashboard",
    title: "Sales Performance Dashboard",
    industry: "Sales",
    tools: ["Advanced Excel"],
    shortDescription:
      "An interactive dashboard for tracking sales performance across products, regions and time periods.",
    thumbnail: "",
    overview: "",
    businessProblem: "",
    objectives: [],
    kpis: [],
    features: [],
    insights: [],
    recommendations: [],
    images: ["https://raw.githubusercontent.com/jethaniritesh/Sales-Performance-Dashboard/main/Screenshot%202026-12-28%20183747.png"],
    videoUrl: "https://github.com/jethaniritesh/Sales-Performance-Dashboard/blob/main/Screen%20Recording%202026-12-18%20093913.mp4",
    githubUrl: "https://github.com/jethaniritesh/Sales-Performance-Dashboard",
    excelDownloadUrl: "https://github.com/jethaniritesh/Sales-Performance-Dashboard/raw/refs/heads/main/Sales_Dashboard.xlsx",
  },
  {
    slug: "hospital-analytics-dashboard",
    title: "Hospital Analytics Dashboard",
    industry: "Healthcare",
    tools: ["Advanced Excel", "Power BI"],
    shortDescription:
      "A dashboard that brings hospital data together to monitor patients, departments and operations.",
    thumbnail: "",
    overview: "",
    businessProblem: "",
    objectives: [],
    kpis: [],
    features: [],
    insights: [],
    recommendations: [],
    images: [],
    videoUrl: "",
    githubUrl: "",
    excelDownloadUrl: "",
  },
  {
    slug: "supermarket-sales-dashboard",
    title: "Supermarket Sales Dashboard",
    industry: "Retail",
    tools: ["Advanced Excel", "Power BI"],
    shortDescription:
      "A retail dashboard for analysing supermarket sales by branch, product line and customer type.",
    thumbnail: "",
    overview: "",
    businessProblem: "",
    objectives: [],
    kpis: [],
    features: [],
    insights: [],
    recommendations: [],
    images: [],
    videoUrl: "",
    githubUrl: "",
    excelDownloadUrl: "",
  },
  {
    slug: "upi-transaction-analysis-dashboard",
    title: "UPI Transaction Analysis Dashboard",
    industry: "Digital Payments",
    tools: ["Advanced Excel", "Power BI"],
    shortDescription:
      "A dashboard for exploring UPI transaction volumes, values and usage patterns.",
    thumbnail: "",
    overview: "",
    businessProblem: "",
    objectives: [],
    kpis: [],
    features: [],
    insights: [],
    recommendations: [],
    images: [],
    videoUrl: "",
    githubUrl: "",
    excelDownloadUrl: "",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
