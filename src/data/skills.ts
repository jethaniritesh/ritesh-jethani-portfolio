/** SKILLS — add, remove or reword skill cards here. */

export type SkillIcon =
  | "excel"
  | "powerbi"
  | "query"
  | "pivot"
  | "chart"
  | "visual"
  | "dashboard"
  | "report"
  | "kpi";

export interface Skill {
  name: string;
  description: string;
  icon: SkillIcon;
}

export const skills: Skill[] = [
  {
    name: "Advanced Excel",
    description: "Formulas, lookups and structured workbooks for reliable reporting.",
    icon: "excel",
  },
  {
    name: "Power BI",
    description: "Interactive reports and dashboards for business users.",
    icon: "powerbi",
  },
  {
    name: "Power Query",
    description: "Cleaning, combining and shaping data from multiple sources.",
    icon: "query",
  },
  {
    name: "Pivot Tables",
    description: "Fast summaries of large datasets by any business dimension.",
    icon: "pivot",
  },
  {
    name: "Pivot Charts",
    description: "Dynamic charts that respond to filters and slicers.",
    icon: "chart",
  },
  {
    name: "Data Visualization",
    description: "Choosing the right chart so the message is clear at a glance.",
    icon: "visual",
  },
  {
    name: "Dashboard Development",
    description: "End-to-end dashboards, from raw data to a finished view.",
    icon: "dashboard",
  },
  {
    name: "MIS Reporting",
    description: "Daily, periodic and ad-hoc reports for management.",
    icon: "report",
  },
  {
    name: "KPI Analysis",
    description: "Tracking the measures that show how the business is performing.",
    icon: "kpi",
  },
];
