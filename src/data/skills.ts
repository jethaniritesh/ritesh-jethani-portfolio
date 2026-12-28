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
    description: "Advanced formulas, data analysis, reporting, and interactive dashboards.",
    icon: "excel",
  },
  {
    name: "Power BI",
    description: "Interactive dashboards, data visualization, and KPI reporting.",
    icon: "powerbi",
  },
  {
    name: "Looker Studio",
    description: "Business intelligence dashboards and visual reporting.",
    icon: "visual",
  },
  {
    name: "SQL",
    description: "Database queries, data extraction, and analysis.",
    icon: "query",
  },
  {
    name: "Tableau",
    description: "Interactive data visualization and business dashboards.",
    icon: "chart",
  },
  {
    name: "Python",
    description: "Data processing, analysis, and automation.",
    icon: "dashboard",
  },
];
