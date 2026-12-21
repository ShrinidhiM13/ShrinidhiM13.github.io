"use client";

import { useEffect, useState } from "react";
import { MailIcon } from "./Icons";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "top", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar() {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.id);

    const updateActive = () => {
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 16) {
        setActive("contact");
        return;
      }
      if (window.scrollY < 120) {
        setActive("top");
        return;
      }
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180) {
          current = id;
        }
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header className="site-header">
      <nav
        className="nav-pill"
        aria-label="Primary"
        style={{
          WebkitBackdropFilter: "blur(14px)",
          backdropFilter: "blur(14px)",
        }}
      >
        <a href="#top" className="nav-avatar-link" aria-label="Shrinidhi M — Home">
          <img
            src="/images/hero.jpg"
            alt=""
            width={28}
            height={28}
            className="nav-avatar"
          />
        </a>
        <ul className="nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link${active === item.id ? " is-active" : ""}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${PROFILE.email}`}
          className="nav-mail-btn"
          aria-label="Send email"
          title={PROFILE.email}
        >
          <MailIcon size={13} />
        </a>
      </nav>
    </header>
  );
}
