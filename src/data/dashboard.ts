import {
  TranslationHistory,
  Project,
  Invoice,
  TeamMember,
  UsageStats,
  ChartDataPoint,
} from "@/types";

export const usageStats: UsageStats = {
  totalRequests: 1248934,
  languagesUsed: 67,
  storageUsed: "45.2 GB",
  apiCalls: 987654,
};

export const translationHistory: TranslationHistory[] = [
  {
    id: "1",
    sourceLang: "English",
    targetLang: "Spanish",
    sourceText: "Good morning",
    translatedText: "Buenos días",
    timestamp: "2 min ago",
  },
  {
    id: "2",
    sourceLang: "French",
    targetLang: "English",
    sourceText: "Comment ça va?",
    translatedText: "How are you?",
    timestamp: "10 min ago",
  },
  {
    id: "3",
    sourceLang: "German",
    targetLang: "Chinese",
    sourceText: "Guten Tag",
    translatedText: "你好",
    timestamp: "1 hour ago",
  },
];

export const projects: Project[] = [
  {
    id: "p1",
    name: "Website Localization",
    status: "in-progress",
    language: "English → Japanese",
    progress: 78,
    updatedAt: "2025-06-14",
  },
  {
    id: "p2",
    name: "API Docs Translation",
    status: "completed",
    language: "English → Korean",
    progress: 100,
    updatedAt: "2025-06-13",
  },
  {
    id: "p3",
    name: "Marketing Deck",
    status: "in-progress",
    language: "English → Arabic",
    progress: 45,
    updatedAt: "2025-06-14",
  },
];

export const languageDistribution: ChartDataPoint[] = [
  { name: "English", value: 35 },
  { name: "Spanish", value: 25 },
  { name: "Chinese", value: 15 },
  { name: "German", value: 10 },
  { name: "French", value: 8 },
  { name: "Others", value: 7 },
];

export const requestTrend: ChartDataPoint[] = [
  { name: "Mon", value: 4500 },
  { name: "Tue", value: 5200 },
  { name: "Wed", value: 4800 },
  { name: "Thu", value: 6100 },
  { name: "Fri", value: 5900 },
  { name: "Sat", value: 3400 },
  { name: "Sun", value: 2200 },
];

export const teamMembers: TeamMember[] = [
  {
    id: "u1",
    name: "Alex Morgan",
    email: "alex@company.com",
    role: "admin",
    avatar: "",
  },
  {
    id: "u2",
    name: "Jamie Lee",
    email: "jamie@company.com",
    role: "editor",
    avatar: "",
  },
  {
    id: "u3",
    name: "Taylor Kim",
    email: "taylor@company.com",
    role: "viewer",
    avatar: "",
  },
  {
    id: "u4",
    name: "Sam Rivera",
    email: "sam@company.com",
    role: "editor",
    avatar: "",
  },
];

export const invoices: Invoice[] = [
  { id: "INV-001", date: "2025-06-01", amount: "$299.00", status: "paid" },
  { id: "INV-002", date: "2025-05-01", amount: "$299.00", status: "paid" },
  { id: "INV-003", date: "2025-04-01", amount: "$299.00", status: "pending" },
];
