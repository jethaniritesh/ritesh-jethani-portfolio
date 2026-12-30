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
    overview: "Developed an interactive Excel Sales Analysis Dashboard to monitor regional sales, order performance, outstanding receivables, delivery efficiency, and staff productivity. The dashboard provides business insights through KPIs, charts, and interactive filters.",
    businessProblem: "The business requires centralized reporting to monitor sales performance, outstanding payments, delivery operations, and employee productivity. High overdue amounts and delayed collections can affect working capital and operational efficiency.",
    objectives: [
      "Analyze regional sales and product category performance.",
      "Monitor order bookings and delivery status.",
      "Track outstanding receivables and overdue payments.",
      "Evaluate employee sales performance.",
      "Identify operational gaps and support business decisions."
    ],
    kpis: [
      "Total Sales: ₹83,51,879",
      "Overdue Amount: ₹33,31,110",
      "Recovery Accuracy: 60%",
      "Delivery Accuracy: 87%",
      "Maximum Overdue: 50 Days",
      "Maximum Delivery Time: 14 Days"
    ],
    features: [
      "Interactive region and order-date filters.",
      "Region-wise product category analysis.",
      "Region-wise order performance.",
      "Outstanding receivables by region.",
      "Order status and delivery tracking.",
      "Staff-wise sales quantity and revenue analysis."
    ],
    insights: [
       "West region leads order bookings with 30 orders.",
       "Stationery is a strong-performing product category.",
       "Delivery accuracy stands at 87%, with 104 delivered orders.",
       "Central region has the highest receivable amount of ₹12,59,105.",
       "Rohan Mehta leads sales quantity with 721 units.",
       "Sandeep Joshi generates the highest staff-wise sales revenue of approximately ₹21 lakh.",
       "The overdue amount of ₹33.31 lakh indicates a need to strengthen collections."
      
    ],
    recommendations: [
  "Prioritize collection follow-ups in regions with high outstanding receivables.",
  "Improve recovery performance through regular aging analysis and payment reminders.",
  "Investigate delivery delays and strengthen dispatch coordination.",
  "Review regional demand and maintain adequate inventory for high-performing categories.",
  "Analyze top-performing employees' strategies and provide targeted training where needed.",
  "Monitor overdue balances regularly to improve working capital management."
      
    ],
    images: [
  {
    src: "https://raw.githubusercontent.com/jethaniritesh/Sales-Performance-Dashboard/main/Screenshot%202026-12-28%20183747.png",
    alt: "Sales Analysis Dashboard showing regional sales, receivables, delivery performance, and employee productivity",
  },
    ],
    videoUrl: "https://github.com/jethaniritesh/Sales-Performance-Dashboard/blob/main/Screen%20Recording%202026-12-18%20093913.mp4",
    githubUrl: "https://github.com/jethaniritesh/Sales-Performance-Dashboard",
    excelDownloadUrl: "https://github.com/jethaniritesh/Sales-Performance-Dashboard/raw/refs/heads/main/Sales_Dashboard.xlsx",
  },
  {
    slug: "hospital-analytics-dashboard",
    title: "Healthcare Data Analysis",
    industry: "Healthcare",
    tools: ["Advanced Excel"],
    shortDescription:
      "Interactive Excel dashboard analyzing 55,000+ healthcare records, patient demographics, medical conditions, insurance coverage, and treatment costs.",
    thumbnail: "https://raw.githubusercontent.com/jethaniritesh/Healthcare-Data-Analysis/main/Screenshot%202026-12-25%20161113.png",
    overview: "Developed an interactive Healthcare Data Analysis Dashboard using Advanced Excel to analyze 55,000+ healthcare records covering 2019–2024. The dashboard presents patient demographics, medical conditions, insurance providers, and treatment costs through interactive visualizations.",
    businessProblem: "Healthcare data contains information across multiple dimensions, making it difficult to identify patient trends, understand treatment costs, and monitor healthcare patterns without centralized reporting.",
    objectives: [
    "Analyze patient admission patterns and demographics.",
    "Study medical conditions and patient distribution.",
    "Compare insurance provider coverage.",
    "Analyze treatment costs.",
    "Support healthcare reporting and management decisions."      
    ],
    kpis: [
    "Patient Admissions",
    "Patient Age Distribution",
    "Medical Conditions",
    "Insurance Providers",
    "Average Treatment Cost"      
    ],
    features: [
    "Interactive Excel dashboard with 6 charts.",
    "Analysis of 55,000+ healthcare records.",
    "Healthcare data covering 2019–2024.",
    "Year, Gender, and Medical Condition filters.",
    "Patient demographic analysis.",
    "Medical condition and treatment cost analysis."
    ],
    insights: [
    "Enables comparison of patient admission patterns across different years.",
    "Highlights differences in patient demographics and medical conditions.",
    "Supports analysis of insurance provider distribution.",
    "Provides visibility into treatment costs across healthcare categories."      
    ],
    recommendations: [
    "Monitor patient admission trends to support resource planning.",
    "Review treatment cost variations to identify areas requiring further analysis.",
    "Use demographic and medical condition patterns to improve reporting.",
    "Track insurance coverage trends to support financial planning."      
    ],
    images: [
    {
      src: "https://raw.githubusercontent.com/jethaniritesh/Healthcare-Data-Analysis/main/Screenshot%202026-12-25%20161113.png",
      alt: "Healthcare Analytics Dashboard showing patient demographics, medical conditions, insurance providers, and treatment costs."
    }   
    ],
    videoUrl: "",
    githubUrl: "https://github.com/jethaniritesh/Healthcare-Data-Analysis",
    excelDownloadUrl: "https://github.com/jethaniritesh/Healthcare-Data-Analysis/raw/refs/heads/main/Hospital%20Dashboard.xlsx",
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
