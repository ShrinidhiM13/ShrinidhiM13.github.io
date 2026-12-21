import {
  About,
  BackToTop,
  Blog,
  Footer,
  Gallery,
  Home,
  Newsletter,
  Person,
  Search,
  Social,
  Work,
} from "@/types";
import { Line, Row, SmartLink, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Shrinidhi",
  lastName: "M",
  name: "Shrinidhi M",
  role: "Full-Stack & AI Developer",
  avatar: "/images/avatar.jpg",
  email: "shrinidhim9168@gmail.com",
  location: "Asia/Kolkata",
  languages: ["English", "Kannada", "Hindi", "Tulu"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Stay in touch with {person.firstName}</>,
  description: <>Occasional updates on projects, hackathons, and research.</>,
};

const backToTop: BackToTop = {
  label: "Back to top",
};

const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/ShrinidhiM13",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/shrinidhim2004/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal",
  localTime: true,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} — Portfolio`,
  description:
    "Full-stack web, AI/LLM, and data analytics portfolio of Shrinidhi M — MCA candidate, published DRISHTI-2026 researcher, and UGC NET-qualified developer from Mangalore, India.",
  headline: <>Building practical web apps, AI workflows, and data systems</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">DRISHTI-2026</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Research paper · 18 Dec 2026
        </Text>
      </Row>
    ),
    href: "/blog/drishti-2026-research-paper",
  },
  subline: (
    <>
      I&apos;m {person.firstName}, an MCA candidate at{" "}
      <Text as="span" weight="strong">
        Canara College, Mangalore
      </Text>
      . I build full-stack web platforms, AI/LLM integrations, and analytics tools — and I&apos;ve
      delivered 5 client websites, participated in 6+ hackathons, and presented at DRISHTI-2026.
    </>
  ),
  availability: "Open to internships & developer roles",
  ticker: [
    "Python",
    "PHP & Laravel",
    "Flask",
    "LLMs & RAG",
    "LangGraph",
    "MySQL & Redis",
    "REST APIs",
    "Cloud & Docker",
  ],
  contact: {
    title: "Let's build something useful",
    description:
      "Open to software engineering, full-stack, AI, and data analytics opportunities. Reach out anytime.",
    links: ["Email", "LinkedIn", "GitHub"],
  },
  galleryMarquee: {
    title: "Gallery",
    linkLabel: "All photos",
  },
  featuredPosts: {
    title: "Highlights & Certificates",
    linkLabel: "View all",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Background, work experience, education, and technical skills of ${person.name}, ${person.role} from Mangalore, India.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "/Shrinidhi_M_Resume_20122026.pdf",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Aspiring IT professional pursuing an MCA degree with a strong foundation in computer
        science and programming. Eager to apply my skills in a dynamic role within a leading
        organization. Known for being a fast learner, able to adapt quickly to new challenges.
        Outside coursework, I build full-stack and AI projects, compete in hackathons (6+), hold a{" "}
        <a href="/blog/ugc-net-june-2026/" className="inline-link">
          UGC NET June 2026 qualification (94.19 percentile)
        </a>
        , and presented a{" "}
        <a href="/blog/drishti-2026-research-paper/" className="inline-link">
          research paper at DRISHTI-2026
        </a>
        .
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Arkatva.in",
        timeframe: "Present",
        role: "Freelance Web Developer — Mangalore, India",
        achievements: [
          <>
            Designed, developed, and deployed 5 client websites end-to-end, managing requirements,
            implementation, and delivery.
          </>,
        ],
        images: [],
      },
      {
        company: "Career Ladder Technologies Pvt. Ltd.",
        timeframe: "Jun 2026 – Aug 2026",
        role: "Data Analytics & Business Intelligence Intern (90+ hrs)",
        achievements: [
          <>
            Completed a 90+ hour internship focused on data analytics, reporting, and business
            intelligence workflows.
          </>,
        ],
        images: [],
      },
      {
        company: "UnifyCX",
        timeframe: "Jul 2025 – Oct 2025",
        role: "Graduate Engineering Trainee — Mangalore, India",
        achievements: [
          <>
            Supported Bluehost &amp; HostGator via live chat, resolving MySQL, cPanel, DNS, domain,
            WordPress, email, and billing issues.
          </>,
          <>
            Troubleshot server and website issues efficiently using shell commands, phpMyAdmin, and
            hosting control panels.{" "}
            <SmartLink href="https://www.linkedin.com/feed/update/urn:li:activity:7354916273857683457/">
              LinkedIn post ↗
            </SmartLink>
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Canara College, Mangalore",
        description: (
          <>
            Master of Computer Applications (MCA) · Nov 2025 – Nov 2027 (Expected) · Current:{" "}
            <strong>80.9%</strong> ·{" "}
            <SmartLink href="https://www.linkedin.com/feed/update/urn:li:activity:7394782607756029952/">
              LinkedIn post ↗
            </SmartLink>
          </>
        ),
      },
      {
        name: "SDM College of Business Management, Mangalore",
        description: (
          <>
            Bachelor of Computer Applications (BCA) · Jul 2022 – Jul 2025 · <strong>85.7%</strong>{" "}
            ·{" "}
            <SmartLink href="https://www.linkedin.com/feed/update/urn:li:activity:7353697175261925376/">
              LinkedIn post ↗
            </SmartLink>
          </>
        ),
      },
      {
        name: "DR NSAM PU College, Mangalore",
        description: (
          <>
            II PUC (Pre-University) · Jun 2020 – Apr 2022 · <strong>85%</strong>
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Languages",
        description: <>Core programming and database languages used across projects and internships.</>,
        tags: [
          { name: "Python", icon: "python" },
          { name: "PHP", icon: "php" },
          { name: "SQL (MySQL)", icon: "mysql" },
          { name: "C", icon: "document" },
        ],
        images: [],
      },
      {
        title: "Frameworks & Web",
        description: <>Building full-stack web apps, REST APIs, and responsive client sites.</>,
        tags: [
          { name: "HTML & CSS", icon: "html" },
          { name: "Laravel", icon: "laravel" },
          { name: "Flask", icon: "flask" },
          { name: "WordPress", icon: "wordpress" },
          { name: "REST APIs", icon: "openLink" },
        ],
        images: [],
      },
      {
        title: "AI, ML & Data",
        description: <>LLM workflows, grounded extraction, supervised ML, and analytics tooling.</>,
        tags: [
          { name: "LLMs & RAG", icon: "sparkle" },
          { name: "LangGraph & LangChain", icon: "rocket" },
          { name: "scikit-learn", icon: "scikitlearn" },
          { name: "pandas", icon: "pandas" },
          { name: "NumPy", icon: "numpy" },
          { name: "Snowflake", icon: "snowflake" },
          { name: "Alteryx", icon: "grid" },
        ],
        images: [],
      },
      {
        title: "Cloud & Tools",
        description: <>Deployment, version control, containers, and server hosting administration.</>,
        tags: [
          { name: "AWS (Basic)", icon: "aws" },
          { name: "GCP (Basic)", icon: "gcp" },
          { name: "Docker", icon: "docker" },
          { name: "Git & GitHub", icon: "git" },
          { name: "Vercel", icon: "rocket" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Highlights",
  title: "Highlights, Research & Certificates",
  description: `Publications, exam qualifications, hackathons, competition certificates, and workshops by ${person.name}`,
  mobileToc: {
    title: "On this page",
  },
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  tagFilter: {
    all: "All",
    label: "Filter highlights by topic",
    results: (count, tag) => `${count} ${count === 1 ? "item" : "items"} in ${tag}`,
  },
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Selected full-stack, AI/LLM, and machine learning projects by ${person.name}`,
  relatedWriting: {
    title: "Related highlights",
    fromProject: "From the project",
  },
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Gallery – ${person.name}`,
  description: `Moments from hackathons, conferences, campus life, and treks — ${person.name}`,
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  viewer: {
    display: true,
    deepLink: true,
    optimizeImages: false,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  images: [
    {
      src: "/images/gallery/forgex-hackathon-2026.jpg",
      alt: "Shrinidhi M at ForgeX 2026 Hackathon hosted by Pace Wisdom Solutions",
      title: "ForgeX 2026 Hackathon — Pace Wisdom Solutions",
      year: "2026",
    },
    {
      src: "/images/gallery/western-ghats-trek.jpg",
      alt: "Shrinidhi M trekking in the misty Western Ghats",
      title: "Western Ghats Trek",
      year: "2025",
    },
    {
      src: "/images/gallery/campus-portrait.jpg",
      alt: "Shrinidhi M outdoor traditional portrait",
      title: "Traditional Day Portrait",
      year: "2026",
    },
    {
      src: "/images/gallery/drishti-conference-2026.jpg",
      alt: "Shrinidhi M at DRISHTI-2026 4th International Conference at VCET Puttur",
      title: "DRISHTI-2026 International Conference — VCET Puttur",
      year: "2026",
    },
  ],
};

export {
  person,
  social,
  newsletter,
  backToTop,
  home,
  about,
  blog,
  work,
  gallery,
  search,
  footer,
};
