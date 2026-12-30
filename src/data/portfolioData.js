export const profile = {
  // Replace these fields with the person's exact details
  name: "Ahtisham Ul Hassan",
  monogram: "AUH",
  title: "Software Engineer · Accountant · Management Systems",
  location: "London, United Kingdom",
  origin: "Gujranwala, Pakistan",
  company: "Universal Air Express",
  role: "Accountant & Management Systems Employee",
  email: "ahtisham@yourportfolio.co.uk",
  linkedin: "https://linkedin.com",
  github: "https://github.com",
  availability: "Open to connecting & collaborations",
  heroTagline:
    "Bridging software engineering precision with financial accounting and air-express management systems in London.",
  aboutSummary:
    "Trained as a Software Engineer from GIFT University, Gujranwala and further specialized through a Master's in Software Engineering in London, I bring an engineering mindset directly into business finance and logistics operations.",
  aboutDetail:
    "At Universal Air Express in London, I handle day-to-day accounting workflows alongside the management systems that keep express cargo, billing, and reporting accurate, traceable, and fast.",
};

export const stats = [
  { label: "Academic Degrees", value: "2", detail: "BSc & MSc Software Eng." },
  { label: "Global Hubs", value: "2", detail: "Gujranwala → London" },
  { label: "Core Domains", value: "3", detail: "Engineering · Finance · Systems" },
  { label: "Focus", value: "100%", detail: "Accuracy & Automation" },
];

export const journey = [
  {
    id: "uae",
    period: "Present",
    type: "Experience",
    location: "London, United Kingdom",
    badge: "Current Role",
    accent: "cyan",
    title: "Accountant & Management Systems Employee",
    organization: "Universal Air Express",
    summary:
      "Managing financial accounting operations while supporting and optimizing internal management systems for air express logistics in London.",
    highlights: [
      "Overseeing invoices, ledgers, reconciliations, and financial reporting workflows",
      "Maintaining and improving operational management systems for shipment & client tracking",
      "Applying software engineering discipline to reduce manual entry errors and speed up processes",
      "Collaborating across dispatch, billing, and leadership to align data with business decisions",
    ],
    tags: ["Accounting", "Management Systems", "Air Express", "Process Automation"],
  },
  {
    id: "msc",
    period: "London, UK",
    type: "Education",
    location: "London, United Kingdom",
    badge: "Postgraduate",
    accent: "amber",
    title: "Master's in Software Engineering (MSc)",
    organization: "University in London",
    summary:
      "Advanced postgraduate specialization in software architecture, enterprise systems, data engineering, and modern development practices in the UK.",
    highlights: [
      "Deepened expertise in scalable system design and enterprise management applications",
      "Strengthened analytical problem-solving, research, and project delivery skills",
      "Adapted to international UK academic, technical, and workplace standards",
    ],
    tags: ["MSc Software Engineering", "System Architecture", "Enterprise Tech", "UK"],
  },
  {
    id: "bsc",
    period: "Gujranwala, PK",
    type: "Education",
    location: "Gujranwala, Pakistan",
    badge: "Undergraduate",
    accent: "emerald",
    title: "Bachelor's in Software Engineering (BSc)",
    organization: "GIFT University, Gujranwala",
    summary:
      "Built a strong computer science and software engineering foundation covering programming, databases, software lifecycle, and system analysis.",
    highlights: [
      "Mastered core programming, object-oriented design, and relational database modeling",
      "Hands-on experience with requirements engineering, testing, and collaborative builds",
      "Developed the structured analytical mindset that drives both code and financial accuracy",
    ],
    tags: ["BSc Software Engineering", "GIFT University", "Databases", "SDLC"],
  },
];

export const capabilities = [
  {
    id: "accounting",
    title: "Accounting & Finance Operations",
    description:
      "Structured handling of invoices, accounts receivable/payable, ledger reconciliation, and accurate financial summaries.",
    points: ["Invoice & Billing Control", "Ledger Reconciliation", "Audit-Ready Records"],
    accent: "amber",
  },
  {
    id: "systems",
    title: "Management Systems",
    description:
      "Administering, troubleshooting, and streamlining internal business systems so teams operate on reliable, real-time data.",
    points: ["ERP & Workflow Admin", "Data Integrity Checks", "Role & Access Flows"],
    accent: "cyan",
  },
  {
    id: "engineering",
    title: "Software Engineering",
    description:
      "Grounded in BSc & MSc Software Engineering training—designing clean logic, relational schemas, and modern web interfaces.",
    points: ["System Architecture", "SQL & Data Modeling", "Modern Web Stack"],
    accent: "emerald",
  },
  {
    id: "logistics",
    title: "Air Express & Logistics Tech",
    description:
      "Supporting fast-moving courier and cargo workflows at Universal Air Express with traceable records and rapid reporting.",
    points: ["Shipment Billing Sync", "Client Account Tracking", "Operational Dashboards"],
    accent: "cyan",
  },
];

export const systemsShowcase = [
  {
    id: "recon-flow",
    category: "Finance × Systems",
    title: "Automated Invoice & Ledger Reconciliation",
    subtitle: "Universal Air Express · Operational Concept",
    description:
      "Streamlined workflow connecting shipment billing records with accounting ledgers to flag mismatches early and keep month-end closing clean.",
    metrics: [
      { label: "Data Accuracy", value: "High" },
      { label: "Traceability", value: "End-to-End" },
    ],
    stack: ["Accounting Workflows", "Spreadsheets", "System Audits", "SQL Logic"],
    accent: "cyan",
  },
  {
    id: "mgmt-portal",
    category: "Management Systems",
    title: "Air Express Operations & Client Dashboard",
    subtitle: "Logistics Management Workflow",
    description:
      "Unified operational view bridging dispatch milestones, client account balances, and management reporting inside one structured system.",
    metrics: [
      { label: "Visibility", value: "Real-Time" },
      { label: "Domain", value: "Air Cargo" },
    ],
    stack: ["System Design", "Data Modeling", "Reporting", "Process Mapping"],
    accent: "amber",
  },
  {
    id: "reporting-suite",
    category: "Reporting × Analytics",
    title: "Executive Financial & Dispatch Reporting",
    subtitle: "Decision Support Suite",
    description:
      "Structured weekly and monthly summaries translating raw accounting and operational logs into clear insights for London management.",
    metrics: [
      { label: "Clarity", value: "Executive" },
      { label: "Cadence", value: "Monthly" },
    ],
    stack: ["Financial Analysis", "Excel / BI", "KPI Tracking", "Documentation"],
    accent: "emerald",
  },
];

export const skillCategories = [
  {
    id: "all",
    label: "All Skills",
  },
  {
    id: "finance",
    label: "Finance & Accounting",
  },
  {
    id: "systems",
    label: "Management Systems",
  },
  {
    id: "engineering",
    label: "Software Engineering",
  },
];

export const skills = [
  { name: "Financial Accounting & Bookkeeping", category: "finance", level: 92 },
  { name: "Invoice & Ledger Reconciliation", category: "finance", level: 95 },
  { name: "Accounts Receivable / Payable", category: "finance", level: 90 },
  { name: "Financial Reporting & Excel", category: "finance", level: 94 },
  { name: "Management Information Systems", category: "systems", level: 93 },
  { name: "Air Express Logistics Workflows", category: "systems", level: 90 },
  { name: "Process Optimization & Automation", category: "systems", level: 89 },
  { name: "Data Integrity & System Auditing", category: "systems", level: 92 },
  { name: "Software Engineering & SDLC", category: "engineering", level: 92 },
  { name: "Database Design & SQL", category: "engineering", level: 88 },
  { name: "Web Technologies (React / JS)", category: "engineering", level: 84 },
  { name: "System Architecture & Analysis", category: "engineering", level: 89 },
];
