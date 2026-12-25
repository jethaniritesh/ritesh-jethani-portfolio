import {
  BadgeCheck,
  ChartColumn,
  ChartLine,
  ChartPie,
  ClipboardList,
  FileSpreadsheet,
  Filter,
  Gauge,
  Github,
  Handshake,
  LayoutDashboard,
  Linkedin,
  Mail,
  Store,
  Table2,
  type LucideIcon,
} from "lucide-react";

import type { ContactIcon } from "@/data/profile";
import type { ServiceIcon } from "@/data/services";
import type { SkillIcon } from "@/data/skills";

export const skillIcons: Record<SkillIcon, LucideIcon> = {
  excel: FileSpreadsheet,
  powerbi: ChartColumn,
  query: Filter,
  pivot: Table2,
  chart: ChartPie,
  visual: ChartLine,
  dashboard: LayoutDashboard,
  report: ClipboardList,
  kpi: Gauge,
};

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  excel: FileSpreadsheet,
  powerbi: ChartColumn,
  report: ClipboardList,
  analysis: ChartLine,
};

export const contactIcons: Record<ContactIcon, LucideIcon> = {
  linkedin: Linkedin,
  github: Github,
  fiverr: Store,
  upwork: Handshake,
  mail: Mail,
};

export { BadgeCheck };
