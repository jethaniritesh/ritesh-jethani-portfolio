/** SERVICES — edit the service cards shown on the home and services pages. */

export type ServiceIcon = "excel" | "powerbi" | "report" | "analysis";

export interface Service {
  title: string;
  description: string;
  /** Short bullet points shown on the services page. */
  includes: string[];
  icon: ServiceIcon;
}

export const services: Service[] = [
  {
    title: "Excel Dashboard Development",
    description:
      "Interactive Excel dashboards built with pivot tables, pivot charts and slicers, ready to refresh with new data.",
    includes: ["Pivot tables and pivot charts", "Slicers and dynamic filters", "Clean, reusable workbook structure"],
    icon: "excel",
  },
  {
    title: "Power BI Dashboard Development",
    description:
      "Power BI reports that bring your data together in one interactive view for faster decisions.",
    includes: ["Data preparation with Power Query", "Interactive visuals and filters", "KPI-focused report pages"],
    icon: "powerbi",
  },
  {
    title: "MIS Reporting",
    description:
      "Structured daily, periodic and ad-hoc MIS reports that keep management informed and aligned.",
    includes: ["Daily and periodic reports", "Ad-hoc report requests", "Aging and receivables reports"],
    icon: "report",
  },
  {
    title: "Business Data Analysis",
    description:
      "Analysis of your business data to track KPIs, spot trends and highlight where performance can improve.",
    includes: ["KPI tracking", "Trend and performance analysis", "Clear summary of findings"],
    icon: "analysis",
  },
];
