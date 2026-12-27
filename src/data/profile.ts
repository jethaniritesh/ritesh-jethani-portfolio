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
  "My journey into MIS and Data Analytics wasn't a straightforward one. Coming from a non-technical background, entering the world of data was challenging. I started with curiosity, faced the difficulties of learning new concepts, and gradually developed my skills through continuous practice, self-learning, and real-world experience.",

  "What began as a challenge became a passion. From preparing daily MIS reports and analysing business performance to handling large datasets and building interactive dashboards, every experience has taught me something valuable.",

  "With hands-on experience in Advanced Excel, Power BI, data validation, reporting, KPI tracking, and business analysis, I focus on transforming raw data into meaningful insights that help businesses understand performance, identify trends, improve operations, and make informed decisions.",

  "I believe MIS is much more than preparing reports or creating attractive dashboards. It is about understanding the story behind the numbers, identifying what needs attention, and providing insights that create real business value.",

  "My journey is still evolving. I continue to learn, explore new technologies, improve my analytical thinking, and challenge myself to become a better data professional every day.",

  "My belief is simple: Your background doesn't define your future; your willingness to learn, adapt, and grow does."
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
