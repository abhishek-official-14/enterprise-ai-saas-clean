export interface NavItem {
  title: string;
  href: string;
  icon?: any;
  children?: NavItem[];
}

export interface TranslationHistory {
  id: string;
  sourceLang: string;
  targetLang: string;
  sourceText: string;
  translatedText: string;
  timestamp: string;
}

export interface Project {
  id: string;
  name: string;
  status: "completed" | "in-progress" | "failed";
  language: string;
  progress: number;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: "paid" | "pending" | "overdue";
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  avatar: string;
}

export interface UsageStats {
  totalRequests: number;
  languagesUsed: number;
  storageUsed: string;
  apiCalls: number;
}

export interface LanguageData {
  language: string;
  percentage: number;
  color: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}
