"use client";

import { useState } from "react";
import { Column, Heading, Icon, Row, Text } from "@once-ui-system/core";

type Category = "All" | "Projects" | "Hackathons" | "Awards" | "Research" | "Career";

interface TimelineLink {
  label: string;
  href: string;
  external?: boolean;
}

interface TimelineItem {
  date: string;
  title: string;
  note: string;
  category: Exclude<Category, "All">;
  links: TimelineLink[];
}

const ITEMS: TimelineItem[] = [
  {
    date: "Present",
    title: "Freelance Web Developer — Arkatva.in",
    note: "5 client websites delivered end-to-end.",
    category: "Career",
    links: [{ label: "About", href: "/about/" }],
  },
  {
    date: "18 Dec 2026",
    title: "DRISHTI-2026 Paper Presentation",
    note: "VCET Puttur · Small local LLMs with source grounding · ISBN 978-93-346-4550-7",
    category: "Research",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7539711270174883840/",
        external: true,
      },
      { label: "Notes", href: "/blog/drishti-2026-research-paper/" },
    ],
  },
  {
    date: "Dec 2026",
    title: "DischargeLoop — ForgeX 2026",
    note: "Pace Wisdom Solutions · Post-discharge AI calls via HeyKoala API (Flask, LangGraph, Redis).",
    category: "Projects",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ShrinidhiM13/ForgeX-hackathon-arkatva",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7535697654417137664/",
        external: true,
      },
      { label: "Details", href: "/work/dischargeloop/" },
    ],
  },
  {
    date: "10–11 Oct 2026",
    title: "Student Organization System — Odoo x NMIT ’26 Finals",
    note: "24-hr onsite hackathon · Club management platform (React, Node, Prisma, PostgreSQL).",
    category: "Hackathons",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ShrinidhiM13/Student_Organization_System_Odoo",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7515427223886024704/",
        external: true,
      },
      { label: "Details", href: "/work/student-organization-system/" },
    ],
  },
  {
    date: "Sep 2026",
    title: "ArkHRMS",
    note: "Multi-tenant HRMS SaaS (PHP Laravel, MySQL, Redis, PWA). Private repo.",
    category: "Projects",
    links: [{ label: "Details", href: "/work/arkhrms/" }],
  },
  {
    date: "Sep 2026",
    title: "Dayflow HRMS — Odoo x NMIT ’26 Selection",
    note: "Selected for onsite finals via virtual round.",
    category: "Hackathons",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7500870163916050432/",
        external: true,
      },
    ],
  },
  {
    date: "Sep 2026",
    title: "UGC-NET Qualified (June 2026)",
    note: "CS & Applications (087) · 94.19 percentile · 172/300.",
    category: "Research",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7500587766771101697/",
        external: true,
      },
      { label: "Notes", href: "/blog/ugc-net-june-2026/" },
    ],
  },
  {
    date: "Jul – Aug 2026",
    title: "Hospital Readmission Prediction",
    note: "Random Forest ML & Flask dashboard on Vercel (94.6% acc, 0.9882 AUC).",
    category: "Projects",
    links: [
      { label: "GitHub", href: "https://github.com/ShrinidhiM13/pds-final", external: true },
      { label: "Details", href: "/work/hospital-readmission-prediction/" },
    ],
  },
  {
    date: "Jun – Aug 2026",
    title: "Career Ladder Technologies — Intern",
    note: "Data Analytics & BI Intern (90+ hrs).",
    category: "Career",
    links: [],
  },
  {
    date: "12 Jul 2026",
    title: "TransitOps — Odoo Hackathon 2026",
    note: "Virtual round · Fleet ops app (Next.js, Express, MySQL, WebSockets).",
    category: "Hackathons",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ShrinidhiM13/TransitOpsOdooHackathon2026",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7482052590671818752/",
        external: true,
      },
    ],
  },
  {
    date: "Jul 2026",
    title: "LeadGen Tool",
    note: "Local lead finder & DeepSeek outreach tool for web agencies (PHP, MySQL). Private repo.",
    category: "Projects",
    links: [{ label: "Details", href: "/work/leadgen-tool/" }],
  },
  {
    date: "20 Feb 2026",
    title: "PlacementPro — Solveathon 1.0",
    note: "Srinivas Institute, Valachil · Campus placement suite (PHP, MySQL, Android).",
    category: "Hackathons",
    links: [
      { label: "GitHub", href: "https://github.com/ShrinidhiM13/placementpro", external: true },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7434260071318036480/",
        external: true,
      },
    ],
  },
  {
    date: "Dec 2025",
    title: "Medha'25 (SDIT) — 2nd Place",
    note: "Code Web competition (team).",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7402755763623911424/",
        external: true,
      },
    ],
  },
  {
    date: "21–22 Nov 2025",
    title: "Joshiana 14.0 (SJEC) — 1st Place (PG)",
    note: "Web Fusion / Web Design (team).",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7398190362508328960/",
        external: true,
      },
    ],
  },
  {
    date: "Nov 2025",
    title: "Started MCA — Canara College, Mangalore",
    note: "Expected Nov 2027 · Current: 80.9%.",
    category: "Career",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7394782607756029952/",
        external: true,
      },
    ],
  },
  {
    date: "Jul – Oct 2025",
    title: "UnifyCX — Graduate Engineering Trainee",
    note: "Bluehost & HostGator support (MySQL, cPanel, DNS, WordPress).",
    category: "Career",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7354916273857683457/",
        external: true,
      },
    ],
  },
  {
    date: "Jul 2025",
    title: "Completed BCA — SDM College, Mangalore",
    note: "Jul 2022 – Jul 2025 · 85.7%.",
    category: "Career",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7353697175261925376/",
        external: true,
      },
    ],
  },
  {
    date: "21–22 May 2025",
    title: "AAKAR 2025 (AJIET) — 2nd Place",
    note: "Developer's Dilemma · 5-hr full-stack challenge (team).",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7331295585771167744/",
        external: true,
      },
    ],
  },
  {
    date: "9 May 2025",
    title: "InfoVision 2025 (AIMIT) — 2nd Place",
    note: "Web Designing.",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7331205866743836672/",
        external: true,
      },
    ],
  },
  {
    date: "8–9 Apr 2025",
    title: "YENIXA 2.0 (Yenepoya) — 1st Place",
    note: "Dungeon of Designs · Web Designing (team).",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7315742334321586177/",
        external: true,
      },
    ],
  },
  {
    date: "14 Mar 2025",
    title: "SYGMA 2025 — Website & Event Head",
    note: "Built fest website & co-led Syntax Saga at SDMCBM.",
    category: "Projects",
    links: [
      { label: "Live", href: "https://shrinidhim13.github.io/sygma25/", external: true },
      {
        label: "Website Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7304092271971340288/",
        external: true,
      },
      {
        label: "Event Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7307306382666407936/",
        external: true,
      },
    ],
  },
  {
    date: "12 Mar 2025",
    title: "TECH YUVA-25 (SUIET Mukka) — 1st Place",
    note: "Brand Builder · Web Designing (team).",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7305563847543701506/",
        external: true,
      },
    ],
  },
  {
    date: "Mar 2025",
    title: "Medha 2K25 (SDIT Kenjar) — 1st Place",
    note: "Spidy · Web Designing (team).",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7303691281136766976/",
        external: true,
      },
    ],
  },
  {
    date: "14 Nov 2024",
    title: "Peer Teaching — Computer Networks",
    note: "Taught Connection Release topic to 2nd-year students at SDMCBM.",
    category: "Career",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7267165615172259840/",
        external: true,
      },
    ],
  },
  {
    date: "Nov 2024",
    title: "School Extension Activity — Ladyhill",
    note: "Presentations, games, and quizzes at Ladyhill Higher Primary School.",
    category: "Career",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7264277675291099137/",
        external: true,
      },
    ],
  },
  {
    date: "30 Oct 2024",
    title: "Inspire 2024 (SDMCBM) — Event Lead",
    note: "Led Coding & Debugging competition.",
    category: "Career",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7265923861022416896/",
        external: true,
      },
    ],
  },
  {
    date: "30 Apr 2024",
    title: "EKASHUNYAM (SDM Ujire) — Participant",
    note: "Web Designing.",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7303690161014329344/",
        external: true,
      },
    ],
  },
  {
    date: "12 Apr 2024",
    title: "NAVIGATE 2K24 (MAPS College) — 1st Place",
    note: "Coding & Debugging.",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7303689593453744129/",
        external: true,
      },
    ],
  },
  {
    date: "1 Mar 2024",
    title: "Infovision 2024 (AIMIT) — Participant",
    note: "Web Designing.",
    category: "Awards",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7303689122995388417/",
        external: true,
      },
    ],
  },
  {
    date: "2020 – 2022",
    title: "II PUC — DR NSAM PU College, Mangalore",
    note: "Jun 2020 – Apr 2022 · 85%.",
    category: "Career",
    links: [],
  },
];

const CATEGORIES: Category[] = ["All", "Projects", "Hackathons", "Awards", "Research", "Career"];

export function TimelineSection() {
  const [active, setActive] = useState<Category>("All");
  const filtered = active === "All" ? ITEMS : ITEMS.filter((item) => item.category === active);

  return (
    <Column fillWidth gap="24" paddingBottom="40">
      <Row fillWidth horizontal="between" vertical="center" wrap gap="12">
        <Heading as="h2" textVariant="heading-strong-l">
          Timeline
        </Heading>
        <div className="tl-filters" role="tablist" aria-label="Filter timeline">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={`tl-filter-btn ${active === cat ? "is-active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Row>

      <div className="tl-list">
        {filtered.map((item, idx) => (
          <div className="tl-row" key={`${item.date}-${item.title}-${idx}`}>
            <div className="tl-date">{item.date}</div>
            <div className="tl-rail" aria-hidden="true">
              <span className="tl-dot" />
            </div>
            <div className="tl-content">
              <div className="tl-title-row">
                <Text as="span" textVariant="heading-strong-s" onBackground="neutral-strong">
                  {item.title}
                </Text>
                <span className="tl-cat">{item.category}</span>
              </div>
              <Text as="p" textVariant="body-default-s" onBackground="neutral-weak">
                {item.note}
              </Text>
              {item.links.length > 0 && (
                <div className="tl-links">
                  {item.links.map((lk) => {
                    const icon =
                      lk.label === "GitHub"
                        ? "github"
                        : lk.label.includes("LinkedIn") || lk.label.includes("Post")
                          ? "linkedin"
                          : lk.label === "Live"
                            ? "openLink"
                            : "arrowRight";
                    return (
                      <a
                        key={`${item.title}-${lk.label}`}
                        href={lk.href}
                        className="tl-link"
                        {...(lk.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        <Icon name={icon} size="xs" />
                        <span>{lk.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {(active === "All" || active === "Awards") && (
        <Text textVariant="body-default-xs" onBackground="neutral-weak">
          Also: Rajya Puraskar Award (Bharath Scouts &amp; Guides, Karnataka) · Cybersecurity &amp;
          Ethical Hacking Workshop (EDHERO at Canara College) · National Level Wikipedia Workshop
          (SDMCBM).
        </Text>
      )}
    </Column>
  );
}
