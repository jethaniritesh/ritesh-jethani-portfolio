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
    title: "HR Workforce Analysis",
    industry: "Human Resources & Workforce Mangement",
    tools: ["Advanced Excel"],
    shortDescription:
      "Interactive Excel dashboard analyzing 1,400+ employee records across 23 columns to evaluate workforce trends and employee performance.",
      thumbnail: "https://raw.githubusercontent.com/jethaniritesh/HR-Workforce-Analysis/main/Screenshot%202026-12-26%20212331.png",
      overview: "Developed an interactive HR Workforce Analysis Dashboard using Advanced Excel to analyze 1,400+ employee records across 23 columns. The dashboard supports workforce monitoring, employee performance evaluation, and HR reporting.",
    businessProblem: "HR teams need organized reporting to monitor employee performance, identify workforce trends, and understand key HR indicators across different employee groups.",
    objectives: [
    "Analyze employee performance and workforce trends.",
    "Evaluate performance across employee groups.",
    "Monitor key HR metrics.",
    "Support workforce planning and management decisions." 
    ],
    kpis: [
    "Employee Records",
    "Workforce Performance",
    "Performance Grade",
    "Employee Distribution"  
    ],
    features: [
    "Interactive Excel dashboard with 4 KPI cards.",
    "6 charts for workforce analysis.",
    "Analysis of 1,400+ records across 23 columns.",
    "Performance Grade and Gender filters.",
    "Data cleaning and helper columns."  
    ],
    insights: [
    "Enables comparison of employee performance across different grades.",
    "Provides visibility into workforce distribution.",
    "Supports identification of employee performance patterns."  
    ],
    recommendations: [
    "Monitor employee performance trends regularly.",
    "Use performance grade analysis to identify training needs.",
    "Review workforce distribution to support HR planning."   
    ],
    images: [
    {
      src: "https://raw.githubusercontent.com/jethaniritesh/HR-Workforce-Analysis/main/Screenshot%202026-12-26%20212331.png",
      alt: "HR Workforce Analysis Dashboard"
    },
    {
      src: "https://raw.githubusercontent.com/jethaniritesh/HR-Workforce-Analysis/main/Screenshot%202026-12-26%20212645.png",
      alt: "HR Workforce Performance Analysis"
    }  
    ],
    videoUrl: "",
    githubUrl: "https://github.com/jethaniritesh/HR-Workforce-Analysis",
    excelDownloadUrl: "https://github.com/jethaniritesh/HR-Workforce-Analysis/raw/refs/heads/main/HR%20Dashboard.xlsx",
  },
  {
    slug: "upi-transaction-analysis-dashboard",
    title: "E-commerce Sales Analysis",
    industry: "E-commerce",
    tools: ["Power BI", "Microsoft Excel"],
    shortDescription:
      "Interactive Power BI dashboard analyzing two years of e-commerce sales data through KPIs, charts, and dynamic filters.",
    thumbnail: ""https://raw.githubusercontent.com/jethaniritesh/Ecommerce-Sales-Analysis/main/Screenshot%202026-12-30%20111850.png"",
    overview: "Developed an interactive Power BI dashboard using two years of e-commerce sales data. Cleaned and prepared the dataset using Excel and created visual reports to analyze sales performance, revenue trends, and business KPIs.",
    businessProblem: "E-commerce businesses need centralized reporting to understand sales performance, monitor revenue trends, compare brand performance, and analyze customer markets.",
    objectives: [
    "Analyze e-commerce sales performance.",
    "Monitor revenue and business KPIs.",
    "Compare brand-wise sales performance.",
    "Explore sales patterns across city tiers.",
    "Support data-driven business decisions."
    ],
    kpis: [
    "Sales Performance",
    "Revenue Trends",
    "Brand Performance",
    "MRP Analysis",
    "City Tier Analysis"
    ],
    features: [
    "Interactive Power BI dashboard.",
    "5 KPI cards and 4 charts.",
    "Two years of e-commerce sales data.",
    "MRP, City Tier, Brand, and Date filters.",
    "Excel-based data cleaning and preparation."
     ],
    insights: [
    "Enables comparison of sales performance across brands.",
    "Provides visibility into revenue trends over time.",
    "Supports analysis of sales patterns across city tiers.",
    "Allows interactive exploration of pricing and sales data.
    ],
    recommendations: [
    "Monitor brand-wise performance to identify improvement opportunities.",
    "Review sales trends regularly.",
    "Analyze city-tier performance to support marketing decisions.",
    "Use KPI tracking to improve sales reporting."
    ],
    images: [
    {
      src: "https://raw.githubusercontent.com/jethaniritesh/Ecommerce-Sales-Analysis/main/Screenshot%202026-12-30%20111850.png",
      alt: "E-commerce Sales Analysis Power BI Dashboard"
    }
    ],
    videoUrl: "",
    githubUrl: "https://github.com/jethaniritesh/Ecommerce-Sales-Analysis",
    excelDownloadUrl: "https://github.com/jethaniritesh/Ecommerce-Sales-Analysis/raw/refs/heads/main/Nykaa%20Dashboard.pbix",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
