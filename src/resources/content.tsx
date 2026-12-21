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

const person: Person = {
  firstName: "Shrinidhi",
  lastName: "M",
  name: "Shrinidhi M",
  role: "MCA Student & Developer",
  avatar: "/images/avatar.jpg",
  email: "shrinidhim9168@gmail.com",
  location: "Asia/Kolkata",
  languages: ["English", "Kannada", "Hindi", "Tulu"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <></>,
  description: <></>,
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
    emailCopied: "Email copied.",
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
  title: "Shrinidhi M",
  description: "MCA student in Mangalore. Web apps, AI tools, and data projects.",
  headline: <>Shrinidhi M</>,
  featured: {
    display: false,
    title: <></>,
    href: "/",
  },
  subline: (
    <>
      MCA student at Canara College, Mangalore. I build web apps, AI tools, and data projects.
    </>
  ),
  availability: "",
  ticker: [],
  contact: {
    title: "Contact",
    description: "Email, LinkedIn, or GitHub.",
    links: ["Email", "LinkedIn", "GitHub"],
  },
  galleryMarquee: {
    title: "",
    linkLabel: "",
  },
  featuredPosts: {
    title: "Highlights",
    linkLabel: "View all",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: "About – Shrinidhi M",
  description: "Resume, education, experience, and skills of Shrinidhi M.",
  tableOfContent: {
    display: false,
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
      </>
    ),
  },
  work: {
    display: true,
    title: "Experience",
    experiences: [
      {
        company: "Arkatva.in",
        timeframe: "Present",
        role: "Freelance Web Developer — Mangalore",
        achievements: [<>Delivered 5 client websites end-to-end.</>],
        images: [],
      },
      {
        company: "Career Ladder Technologies Pvt. Ltd.",
        timeframe: "Jun 2026 – Aug 2026",
        role: "Data Analytics & BI Intern (90+ hrs)",
        achievements: [<>90+ hour internship in data analytics and business intelligence.</>],
        images: [],
      },
      {
        company: "UnifyCX",
        timeframe: "Jul 2025 – Oct 2025",
        role: "Graduate Engineering Trainee — Mangalore",
        achievements: [
          <>Supported Bluehost &amp; HostGator (MySQL, cPanel, DNS, WordPress, email, billing).</>,
          <>Troubleshooting via shell commands and phpMyAdmin.</>,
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
        description: <>MCA · Nov 2025 – Nov 2027 (Expected) · 80.9%</>,
      },
      {
        name: "SDM College of Business Management, Mangalore",
        description: <>BCA · Jul 2022 – Jul 2025 · 85.7%</>,
      },
      {
        name: "DR NSAM PU College, Mangalore",
        description: <>II PUC · Jun 2020 – Apr 2022 · 85%</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Skills",
    skills: [
      {
        title: "Languages",
        description: <>Python, PHP, SQL (MySQL), C</>,
        tags: [],
        images: [],
      },
      {
        title: "Web & Frameworks",
        description: <>HTML, CSS, Laravel, Flask, WordPress, REST APIs</>,
        tags: [],
        images: [],
      },
      {
        title: "AI, ML & Data",
        description: <>LLMs, RAG, LangGraph, LangChain, scikit-learn, pandas, NumPy, Snowflake, Alteryx</>,
        tags: [],
        images: [],
      },
      {
        title: "Cloud & Tools",
        description: <>AWS &amp; GCP (Basic), Docker, Git, GitHub, Vercel</>,
        tags: [],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Notes",
  title: "Notes",
  description: "Paper, UGC-NET, hackathons, certificates, and workshops.",
  mobileToc: { title: "On this page" },
  resumeReading: { prompt: "Pick up where you left off?", action: "Continue" },
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share on ${platform}`,
    copy: "Copy quote",
    copied: "Copied.",
    copyFailed: "Copy failed.",
    hint: "Press Tab to share.",
  },
  tagFilter: {
    all: "All",
    label: "Filter",
    results: (count, tag) => `${count} in ${tag}`,
  },
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count}`,
  },
  imageZoom: {
    open: (alt) => (alt ? `View ${alt}` : "View image"),
  },
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: "Projects – Shrinidhi M",
  description: "Selected projects by Shrinidhi M.",
  relatedWriting: {
    title: "Related",
    fromProject: "Project",
  },
  projectNavigation: {
    label: "More projects",
    previous: "Previous",
    next: "Next",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: "Gallery",
  description: "",
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  viewer: {
    display: false,
    deepLink: false,
    optimizeImages: false,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => alt,
      close: "Close",
      previous: "Previous",
      next: "Next",
      counter: (c, t) => `${c} / ${t}`,
      error: "Error",
      retry: "Retry",
    },
  },
  images: [],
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
