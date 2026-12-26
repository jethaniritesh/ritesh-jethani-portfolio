/**
 * PROFILE — edit this file to change your name, headline, links, resume, portrait and intro video.
 * Files referenced here live in the /public folder (for example public/resume.pdf).
 */

export type ContactIcon = "linkedin" | "github" | "fiverr" | "upwork" | "mail";

export interface ContactLink {
  label: string;
  /** Text shown under the label, e.g. your handle or email address. */
  handle: string;
  url: string;
  icon: ContactIcon;
}

export const profile = {
  name: "Ritesh Jethani",
  initials: "RJ",
  title: "MIS Executive | Data Analyst | Excel & Power BI Developer",
  heroRoles: ["MIS Executive | Data Analyst", "Excel & Power BI Dashboard Developer"],
  tagline: "",
  intro:"I specialise in handling large datasets with 50,000+ rows and 23+ columns, transforming raw data into meaningful business insights through advanced Excel analysis, interactive dashboards, charts, graphs, and KPI cards. My focus is on simplifying complex data, improving operational visibility, and supporting informed, data-driven business decisions.",

  /** The address the site is published at. Used for search engines and link previews. */
  siteUrl: "https://jethaniritesh.github.io",

  /**
   * Portrait photo. Put the image in /public (e.g. public/portrait.jpg) and set
   * portrait: "portrait.jpg". Leave empty to show the placeholder.
   */
  portrait: "",

  /** Resume PDF in /public. Replace public/resume.pdf with your real resume. */
  resumeUrl: "resume.pdf",
  resumeFileName: "Ritesh-Jethani-Resume.pdf",

  /**
   * Introduction video. Use a YouTube / Vimeo / Google Drive link, or a file in /public
   * (e.g. "intro.mp4"). Leave url empty to show the placeholder.
   */
  introVideo: {
    url: "",
    /** Optional cover image in /public shown before a video file plays. */
    poster: "",
    title: "Introduction video — Ritesh Jethani",
  },

  about: [
    "I am an MIS and reporting professional with hands-on experience turning day-to-day business data into clear reports and dashboards that teams can act on.",
    "My work spans MIS reporting, KPI tracking and business performance analysis, using Advanced Excel and Power BI to build dashboards that make numbers easy to read and decisions easier to take.",
  ],

  aboutHighlights: [
    "Advanced Excel",
    "Power BI",
    "Data Analysis",
    "MIS Reporting",
    "KPI Tracking",
    "Dashboard Development",
    "Business Performance Analysis",
  ],

  /** Verified achievements shown on the home and experience pages. */
  achievements: [
  {
    value: "15+",
    label: "Prepared 15+ daily MIS reports covering attendance, order bookings, dispatch, production, packing, and inventory to support operational tracking and management decisions."
  },
  {
    value: "25+",
    label: "Prepared 25+ ad-hoc reports, including legal case summaries, SKU analysis, campaign performance, trend analysis, and breakdown reports to support business insights and decision-making."
  },
  {
    value: "12+",
    label: "Prepared 12+ aging and financial reports covering collections, investments, and cash flow to monitor outstanding balances and support financial analysis."
  }
],
  
  email: "your.email@example.com",

  /** Replace the placeholder URLs with your real profile links. */
  contactLinks: [
    {
      label: "LinkedIn",
      handle: "Connect with me",
      url: "https://www.linkedin.com/in/your-profile",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      handle: "jethaniritesh",
      url: "https://github.com/jethaniritesh",
      icon: "github",
    },
    {
      label: "Fiverr",
      handle: "Hire me on Fiverr",
      url: "https://www.fiverr.com/your-profile",
      icon: "fiverr",
    },
    {
      label: "Upwork",
      handle: "Hire me on Upwork",
      url: "https://www.upwork.com/freelancers/your-profile",
      icon: "upwork",
    },
    {
      label: "Email",
      handle: "your.email@example.com",
      url: "mailto:your.email@example.com",
      icon: "mail",
    },
  ] satisfies ContactLink[] as ContactLink[],
};
