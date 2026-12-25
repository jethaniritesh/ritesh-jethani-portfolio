/**
 * EXPERIENCE — edit roles, companies and dates here. Most recent role first.
 * `period` is free text, e.g. "Jan 2023 – Present".
 */

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "MIS Executive",
    company: "Booster Plant Genetics Pvt. Ltd.",
    period: "Dates to be added",
    summary: "MIS reporting, KPI tracking and dashboard development for business teams.",
    highlights: [],
  },
  {
    role: "MIS Coordinator",
    company: "Nath Seeds",
    period: "Dates to be added",
    summary: "Coordination and preparation of MIS reports for management.",
    highlights: [],
  },
  {
    role: "Junior Analyst",
    company: "Wizpro Business Services",
    period: "Dates to be added",
    summary: "Data analysis and reporting support.",
    highlights: [],
  },
];
