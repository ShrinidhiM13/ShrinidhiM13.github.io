import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ArrowDownIcon, ArrowUpRightIcon, MailIcon } from "@/components/Icons";
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  RESEARCH_AND_RECOGNITION,
  SELECTED_PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="site-root">
      <div className="galaxy-top" aria-hidden="true" />
      <Navbar />
      <div className="page-shell">
        <main id="main">
          {/* 1. Hero (Desktop flex split, transparent PNG cutout) */}
          <section id="top" className="hero">
            <div className="inner hero-flex">
              <div className="hero-content">
                <p className="hero-eyebrow">{PROFILE.location}</p>
                <h1 className="hero-title">
                  {PROFILE.name}
                  <br />
                  <em>Software Developer</em>
                </h1>
                <p className="hero-sub">{PROFILE.heroIntro}</p>

                <div className="hero-ctas">
                  <a href="#work" className="pill-pair pill-pair-primary">
                    <span className="pill-label">View selected work</span>
                    <span className="pill-circle" aria-hidden="true">
                      <ArrowDownIcon size={14} />
                    </span>
                  </a>
                  <a
                    href={PROFILE.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-pair pill-pair-secondary"
                  >
                    <span className="pill-label">Download resume</span>
                    <span className="pill-circle" aria-hidden="true">
                      <ArrowUpRightIcon size={14} />
                    </span>
                  </a>
                </div>

                <div className="hero-links">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="micro-link"
                  >
                    <span>GitHub</span>
                    <ArrowUpRightIcon size={11} />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="micro-link"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRightIcon size={11} />
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className="micro-link">
                    <span>Email</span>
                  </a>
                </div>
              </div>

              <div className="hero-media">
                <img
                  src="/images/hero.png"
                  alt="Shrinidhi M"
                  className="hero-portrait"
                />
              </div>
            </div>
          </section>

          {/* 2. Selected Work */}
          <section id="work" className="section">
            <div className="inner">
              <Reveal>
                <div className="section-top">
                  <div>
                    <span className="eyebrow">Selected work</span>
                    <h2 className="section-heading">
                      Projects built to <em>ship</em>
                    </h2>
                  </div>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-pair pill-pair-secondary"
                  >
                    <span className="pill-label">GitHub profile</span>
                    <span className="pill-circle" aria-hidden="true">
                      <ArrowUpRightIcon size={14} />
                    </span>
                  </a>
                </div>
              </Reveal>

              <div className="projects-stack">
                {SELECTED_PROJECTS.map((project, idx) => (
                  <Reveal key={project.index} delay={idx * 45}>
                    <article className="project-card">
                      <div className="project-card-head">
                        <div className="project-title-row">
                          <div className="project-title-left">
                            <span className="project-num">[{project.index}]</span>
                            <h3 className="project-title">{project.title}</h3>
                          </div>
                          <span className="project-year">[{project.year}]</span>
                        </div>
                        <span className="project-context">{project.context}</span>
                      </div>

                      <p className="project-summary">{project.summary}</p>
                      {project.note && <p className="project-note">{project.note}</p>}

                      <div className="project-foot">
                        <span className="bracket-meta">[ {project.tech.join(", ")} ]</span>
                        <div className="project-links">
                          {project.links.length > 0 ? (
                            project.links.map((lk) => (
                              <a
                                key={`${project.index}-${lk.label}`}
                                href={lk.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="micro-link"
                              >
                                <span>{lk.label}</span>
                                <ArrowUpRightIcon size={11} />
                              </a>
                            ))
                          ) : (
                            <span className="bracket-meta">[ Private repo ]</span>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 3. About (two-tone serif statement) */}
          <section id="about" className="section">
            <div className="inner">
              <Reveal>
                <div className="section-top-center">
                  <span className="eyebrow">About</span>
                </div>
                <p className="about-statement">
                  {PROFILE.aboutPrimary} <span>{PROFILE.aboutSecondary}</span>
                </p>
              </Reveal>
            </div>
          </section>

          {/* 4. Experience (minimal vertical hairline spine) */}
          <section id="experience" className="section">
            <div className="inner">
              <Reveal>
                <div className="section-top-center">
                  <span className="eyebrow">Experience</span>
                  <h2 className="section-heading">Work &amp; internships</h2>
                </div>
              </Reveal>

              <Reveal>
                <div className="timeline">
                  {EXPERIENCE.map((exp) => (
                    <div key={`${exp.company}-${exp.period}`} className="tl-item">
                      <div className="tl-date">{exp.period}</div>
                      <div className="tl-spine" aria-hidden="true">
                        <span className="tl-dot" />
                      </div>
                      <div className="tl-body">
                        <h3 className="tl-role">{exp.role}</h3>
                        <span className="tl-org">{exp.company}</span>
                        <p className="tl-desc">{exp.summary}</p>
                        {exp.link && (
                          <div style={{ paddingTop: 4 }}>
                            <a
                              href={exp.link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="micro-link"
                            >
                              <span>{exp.link.label}</span>
                              <ArrowUpRightIcon size={11} />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* 5. Research & Recognition */}
          <section id="research" className="section">
            <div className="inner">
              <Reveal>
                <div className="section-top-center">
                  <span className="eyebrow">Research &amp; recognition</span>
                  <h2 className="section-heading">Selected milestones</h2>
                </div>
              </Reveal>

              <Reveal>
                <div className="rec-list">
                  {RESEARCH_AND_RECOGNITION.map((item) => (
                    <div key={item.title} className="rec-row">
                      <div className="rec-date">{item.date}</div>
                      <div className="rec-body">
                        <h3 className="rec-title">{item.title}</h3>
                        <span className="rec-org">{item.org}</span>
                        <p className="rec-summary">{item.summary}</p>
                      </div>
                      <div className="rec-side">
                        <span className="rec-tag">[ {item.tag} ]</span>
                        {item.link && (
                          <a
                            href={item.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="micro-link"
                          >
                            <span>{item.link.label}</span>
                            <ArrowUpRightIcon size={11} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <p className="rec-footnote">
                Rajya Puraskar Award — Bharath Scouts and Guides, Karnataka.
              </p>
            </div>
          </section>

          {/* 6 & 7. Technical Skills & Education (balanced matte card pair) */}
          <section id="skills" className="section">
            <div className="inner">
              <Reveal>
                <div className="pair-grid">
                  <div className="matte-card">
                    <div>
                      <span className="eyebrow">Skills</span>
                      <h2 className="matte-card-title">Core stack</h2>
                    </div>
                    <div className="kv-list">
                      {SKILL_GROUPS.map((group) => (
                        <div key={group.label} className="kv-item">
                          <span className="kv-label">{group.label}</span>
                          <span className="kv-value">{group.items}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="matte-card">
                    <div>
                      <span className="eyebrow">Education</span>
                      <h2 className="matte-card-title">Academic path</h2>
                    </div>
                    <div className="kv-list">
                      {EDUCATION.map((edu) => (
                        <div key={edu.degree} className="kv-item">
                          <div className="edu-head">
                            <span className="edu-degree">{edu.degree}</span>
                            <span className="edu-score">{edu.score}</span>
                          </div>
                          <span className="kv-value">{edu.institution}</span>
                          <span className="kv-label">{edu.period}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* 8. Contact */}
          <section id="contact" className="contact-section">
            <div className="inner">
              <Reveal>
                <span className="eyebrow">Contact</span>
                <h2 className="section-heading">
                  Open to roles <em>&amp; internships</em>
                </h2>

                <div className="contact-email-line">
                  <a href={`mailto:${PROFILE.email}`} className="contact-email-text">
                    {PROFILE.email}
                  </a>
                  <CopyEmailButton email={PROFILE.email} />
                </div>

                <div>
                  <a href={`mailto:${PROFILE.email}`} className="pill-pair pill-pair-primary">
                    <span className="pill-label">Send email</span>
                    <span className="pill-circle" aria-hidden="true">
                      <MailIcon size={14} />
                    </span>
                  </a>
                </div>

                <div className="contact-links">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="micro-link"
                  >
                    <span>GitHub</span>
                    <ArrowUpRightIcon size={11} />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="micro-link"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRightIcon size={11} />
                  </a>
                  <a
                    href={PROFILE.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="micro-link"
                  >
                    <span>Resume PDF</span>
                    <ArrowUpRightIcon size={11} />
                  </a>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="inner footer-inner">
            <span>© 2026 {PROFILE.name}</span>
            <span>{PROFILE.location}</span>
          </div>
        </footer>
      </div>
      <div className="galaxy-bottom" aria-hidden="true" />
    </div>
  );
}
