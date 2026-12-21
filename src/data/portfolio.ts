export const PROFILE = {
  name: "Shrinidhi M",
  location: "Mangaluru, India",
  email: "shrinidhim9168@gmail.com",
  github: "https://github.com/ShrinidhiM13",
  linkedin: "https://www.linkedin.com/in/shrinidhim2004/",
  resume: "/Shrinidhi_M_Resume_20122026.pdf",
  heroIntro: "MCA student building web apps, SaaS products, and practical AI tools.",
  aboutPrimary:
    "I build dependable web applications, multi-tenant SaaS platforms, and grounded AI workflows.",
  aboutSecondary:
    "Delivered 5 client sites via Arkatva, qualified UGC-NET, and presented LLM research at DRISHTI-2026.",
} as const;

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  index: string;
  year: string;
  title: string;
  context: string;
  summary: string;
  note?: string;
  tech: string[];
  links: ProjectLink[];
}

export const SELECTED_PROJECTS: Project[] = [
  {
    index: "01",
    year: "2026",
    title: "DischargeLoop",
    context: "ForgeX 2026 · Pace Wisdom Solutions",
    summary:
      "Post-discharge care prototype that parses PDFs, builds follow-up plans, and automates voice calls via HeyKoala\u00A0AI.",
    note: "Operational prototype — not a diagnostic system.",
    tech: ["Python", "Flask", "OpenAI", "Redis"],
    links: [
      { label: "GitHub", href: "https://github.com/ShrinidhiM13/ForgeX-hackathon-arkatva" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7535697654417137664/",
      },
    ],
  },
  {
    index: "02",
    year: "2026",
    title: "Student Organization System",
    context: "Odoo x NMIT Bangalore Hackathon · Onsite Final",
    summary:
      "Unified campus club platform for events, QR check-in, memberships, volunteers, and finances.",
    tech: ["React", "TypeScript", "Prisma", "PostgreSQL"],
    links: [
      { label: "GitHub", href: "https://github.com/ShrinidhiM13/Student_Organization_System_Odoo" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7515427223886024704/",
      },
    ],
  },
  {
    index: "03",
    year: "2026",
    title: "ArkHRMS",
    context: "Multi-tenant SaaS",
    summary:
      "Platform, admin, and employee portals covering attendance, leave approvals, payroll, documents, and audit logs.",
    tech: ["PHP", "Laravel", "MySQL", "Redis", "PWA"],
    links: [],
  },
  {
    index: "04",
    year: "2026",
    title: "Hospital Readmission Prediction",
    context: "Academic ML project",
    summary:
      "Random Forest model (94.6% accuracy, 0.9882 ROC-AUC) and Flask dashboard trained on 88,138 synthetic records.",
    note: "Academic prototype on synthetic data — not clinically validated.",
    tech: ["Python", "Flask", "scikit-learn", "pandas"],
    links: [{ label: "GitHub", href: "https://github.com/ShrinidhiM13/pds-final" }],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  link?: ProjectLink;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Freelance Web Developer",
    company: "Arkatva · Mangaluru",
    period: "Present",
    summary: "Delivered 5 client websites end-to-end.",
  },
  {
    role: "Data Analytics & BI Intern",
    company: "Career Ladder Technologies",
    period: "Jun – Aug 2026",
    summary: "90+ hours in analytics and BI workflows.",
  },
  {
    role: "Graduate Engineering Trainee",
    company: "UnifyCX · Mangaluru",
    period: "Jul – Oct 2025",
    summary: "Bluehost & HostGator support — MySQL, cPanel, DNS, WordPress.",
    link: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7354916273857683457/",
    },
  },
];

export interface RecognitionItem {
  title: string;
  org: string;
  date: string;
  summary: string;
  tag: string;
  link?: ProjectLink;
}

export const RESEARCH_AND_RECOGNITION: RecognitionItem[] = [
  {
    title: "DRISHTI-2026 Conference",
    org: "VCET Puttur",
    date: "18 Dec 2026",
    summary:
      "“Trustworthy Extraction of Supplier Information from Web Pages Using Small Local LLMs with Source Grounding.”",
    tag: "ISBN 978-93-346-4550-7",
    link: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7539711270174883840/",
    },
  },
  {
    title: "Odoo x NMIT Hackathon ’26",
    org: "NMIT, Bengaluru",
    date: "Oct 2026",
    summary: "Selected for the onsite 24-hour final round.",
    tag: "Onsite finalist",
    link: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7515427223886024704/",
    },
  },
  {
    title: "UGC-NET Qualified",
    org: "Computer Science & Applications (087)",
    date: "Jun 2026",
    summary: "Qualified for Assistant Professor & Ph.D.\u00A0admission.",
    tag: "94.19 percentile · 172/300",
    link: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7500587766771101697/",
    },
  },
];

export const SKILL_GROUPS = [
  { label: "Languages", items: "Python, PHP, SQL (MySQL), C" },
  { label: "Web", items: "HTML, CSS, Laravel, Flask, WordPress, REST\u00A0APIs" },
  { label: "AI & Data", items: "LLMs, RAG, LangGraph, scikit-learn, pandas, Snowflake, Alteryx" },
  { label: "Tools", items: "AWS & GCP (basic), Docker, Git, GitHub, Vercel" },
] as const;

export const EDUCATION = [
  {
    degree: "MCA",
    institution: "Canara College, Mangaluru",
    period: "2025 – 2027 (exp.)",
    score: "80.9% current",
  },
  {
    degree: "BCA",
    institution: "SDM College of Business Management, Mangaluru",
    period: "2022 – 2025",
    score: "85.7%",
  },
] as const;
