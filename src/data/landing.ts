export const trustedCompanies = [
  { name: "Stripe", logo: "ST" },
  { name: "Vercel", logo: "VE" },
  { name: "Linear", logo: "LI" },
  { name: "Notion", logo: "NO" },
  { name: "OpenAI", logo: "OA" },
  { name: "GitHub", logo: "GH" },
  { name: "Figma", logo: "FG" },
  { name: "Slack", logo: "SL" },
];

export const features = [
  {
    icon: "Brain",
    title: "AI‑Powered Precision",
    description:
      "Transformer models trained on 200+ language pairs for human‑quality results.",
  },
  {
    icon: "Shield",
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified, end‑to‑end encryption, GDPR compliant.",
  },
  {
    icon: "Zap",
    title: "Real‑time Processing",
    description: "Sub‑100ms latency for instant translations, even at scale.",
  },
  {
    icon: "Globe",
    title: "Global Scale",
    description:
      "Infrastructure deployed in 15 regions, handling billions of requests.",
  },
  {
    icon: "BarChart3",
    title: "Advanced Analytics",
    description:
      "Detailed usage dashboards, language trends, and cost insights.",
  },
  {
    icon: "Languages",
    title: "140+ Languages",
    description:
      "From widely spoken to endangered languages, all with native fluency.",
  },
];

export const products = [
  {
    title: "Translation API",
    description:
      "REST & GraphQL endpoints with batch processing and custom glossaries.",
    icon: "MessageSquare",
    color: "indigo",
  },
  {
    title: "Speech to Text",
    description:
      "Real‑time transcription in 98 languages with speaker diarization.",
    icon: "Mic",
    color: "purple",
  },
  {
    title: "Text to Speech",
    description: "Natural sounding voices, custom voice cloning, SSML support.",
    icon: "Volume2",
    color: "cyan",
  },
  {
    title: "OCR Translation",
    description:
      "Extract & translate text from images, PDFs, and scanned documents.",
    icon: "Scan",
    color: "emerald",
  },
  {
    title: "Website Localization",
    description:
      "Proxy‑based solution to translate entire websites without code changes.",
    icon: "Globe",
    color: "amber",
  },
  {
    title: "Document Translation",
    description:
      "Preserve formatting for DOCX, PPTX, XLSX, and 20+ file types.",
    icon: "FileText",
    color: "rose",
  },
];

export const testimonials = [
  {
    quote:
      "LinguaAI cut our translation costs by 60% while improving quality. The API is a developer’s dream.",
    author: "Sarah Chen",
    role: "VP Engineering, TechGlobal",
    avatar: "/images/avatar1.jpg",
  },
  {
    quote:
      "Real‑time speech translation enabled our remote teams to collaborate seamlessly across five continents.",
    author: "Marcus Johansson",
    role: "CTO, NordConnect",
    avatar: "/images/avatar2.jpg",
  },
  {
    quote:
      "We localized our entire SaaS platform in 3 weeks. The documentation and support are world‑class.",
    author: "Elena Rodriguez",
    role: "Head of Product, FinEdge",
    avatar: "/images/avatar3.jpg",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "$0",
    features: ["10k characters/month", "1 language pair", "Community support"],
  },
  {
    name: "Pro",
    price: "$299",
    features: [
      "1M characters/month",
      "Unlimited languages",
      "Priority support",
      "Custom models",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: ["Volume discounts", "SSO", "Dedicated support", "SLA guarantee"],
  },
];

export const faqItems = [
  {
    question: "How accurate is the translation?",
    answer:
      "Our models consistently score above 94% on BLEU metrics across major language pairs. For critical content, we offer human review workflows.",
  },
  {
    question: "Can I train custom models?",
    answer:
      "Yes, Pro and Enterprise plans include the ability to fine‑tune models on your proprietary data for domain‑specific terminology.",
  },
  {
    question: "How do you handle data privacy?",
    answer:
      "All data is encrypted in transit and at rest. We never use customer data for training without explicit opt‑in.",
  },
];
