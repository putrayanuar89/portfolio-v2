'use client';

import Link from 'next/link';
import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { CapabilitiesGrid } from '@/components/CapabilitiesGrid';
import { ContactForm } from '@/components/ContactForm';
import { ProjectIllustration } from '@/components/Icon';
import { Modal } from '@/components/Modal';
import { SiteNav } from '@/components/SiteNav';
import { TitleBar } from '@/components/TitleBar';
import type { Portfolio, Project } from '@/lib/types';

interface DetailState {
  category: string;
  title: string;
  description: string;
  body: ReactNode;
}

interface HomeViewProps {
  data: Portfolio;
}

export function HomeView({ data }: HomeViewProps) {
  const [detail, setDetail] = useState<DetailState | null>(null);
  const [hireOpen, setHireOpen] = useState(false);

  const { profile, skills } = data;
  const featured = data.projects.filter((project) => project.featured).slice(0, 4);

  function openProject(project: Project) {
    setDetail({
      category: `${project.year} // ${project.category.toUpperCase()}`,
      title: project.title,
      description: project.summary,
      body: (
        <>
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="modal-project-img"
              src={project.image}
              alt={project.title}
              loading="lazy"
            />
          ) : null}
          {project.architecture.length ? (
            <>
              <h4 className="modal-subhead">System Architecture &amp; Implementation</h4>
              <ul className="modal-list">
                {project.architecture.map((line, index) => (
                  <li key={`${line}-${index}`}>{line}</li>
                ))}
              </ul>
            </>
          ) : null}
          <div className="tag-list" style={{ marginBottom: 16 }}>
            {project.stack.map((tech, index) => (
              <span className="chip" key={`${tech}-${index}`}>
                {tech}
              </span>
            ))}
          </div>
          <Link
            href={`/projects/${project.id}`}
            className="btn-submit"
            style={{ display: 'inline-block' }}
          >
            Read Full Blog Post →
          </Link>
        </>
      )
    });
  }

  function onProjectKeyDown(event: KeyboardEvent<HTMLElement>, project: Project) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProject(project);
    }
  }

  return (
    <>
      <div className="page-backdrop">
        <main className="os-window" aria-label="ATPY Portfolio Window">
          <TitleBar label="ATPY_PORTFOLIO.EXE" />

          <div className="window-canvas">
            <SiteNav
              hire
              onHire={() => setHireOpen(true)}
              introHref="#section-1"
            />

            <section id="section-1" className="hero-minimal" aria-label="Profile Intro">
              <div className="hero-minimal-text">
                <h1 className="hero-title">
                  <span className="name-line">{profile.name}</span>
                  <span className="role-line">{profile.role}</span>
                </h1>
                <p className="hero-motto">{profile.motto}</p>
                <div className="hero-actions">
                  <Link href="/about" className="btn-about-me">
                    <span>More About Me</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              <div className="hero-cutout-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.photo ?? '/images/portrait-8bit-trim.png'}
                  alt={profile.name}
                  className="hero-cutout-img"
                />
              </div>
            </section>

            <section id="section-2" className="portfolio-section" aria-labelledby="skills-heading">
              <div className="section-bar">
                <h2 id="skills-heading" className="section-code">
                  02 // MY SERVICES
                </h2>
                <span className="section-tag">CORE CAPABILITIES</span>
              </div>

              <CapabilitiesGrid skills={skills} tools={data.tools ?? []} />

              <div className="projects-cta-bar">
                <Link href="/skills" className="btn-full-table">
                  <span>Explore Tools &amp; Software</span>
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </section>

            <section
              id="section-3"
              className="portfolio-section"
              aria-labelledby="projects-heading"
            >
              <div className="section-bar">
                <h2 id="projects-heading" className="section-code">
                  03 // FEATURED PROJECTS
                </h2>
                <span className="section-tag">TOP 4 HIGHLIGHTS</span>
              </div>

              <div className="featured-four-grid">
                {featured.map((project) => (
                  <article
                    className={`project-card theme-${project.theme}`}
                    key={project.id}
                    tabIndex={0}
                    role="button"
                    onClick={() => openProject(project)}
                    onKeyDown={(event) => onProjectKeyDown(event, project)}
                  >
                    <div className="project-top">
                      <span className="project-badge">{project.badge || project.year}</span>
                      <svg className="project-star" viewBox="0 0 24 24" aria-hidden="true">
                        <g stroke="#111" strokeWidth={2} strokeLinecap="round">
                          <line x1="12" y1="3" x2="12" y2="21" />
                          <line x1="3" y1="12" x2="21" y2="12" />
                          <line x1="5.5" y1="5.5" x2="18.5" y2="18.5" />
                          <line x1="18.5" y1="5.5" x2="5.5" y2="18.5" />
                        </g>
                      </svg>
                    </div>
                    <div className="project-illust">
                      {project.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="project-thumb"
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                        />
                      ) : (
                        <ProjectIllustration name={project.icon} />
                      )}
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-footer">
                      <span className="project-pill">{project.pill}</span>
                      <span className="project-link">View Project</span>
                    </div>
                  </article>
                ))}
              </div>

              <div className="projects-cta-bar">
                <Link href="/projects" className="btn-full-table">
                  <span>Read All Project Blog Posts</span>
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </section>

            <footer className="window-footer">
              <span>© 2026 ATPY. — Aditya Trias Putra Yanuar</span>
              <div className="footer-links">
                {profile.email ? (
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                ) : null}
                {(profile.socials ?? [])
                  .filter((link) => link.label !== 'Email')
                  .slice(0, 3)
                  .map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  ))}
              </div>
            </footer>
          </div>
        </main>
      </div>

      <Modal
        open={detail !== null}
        onClose={() => setDetail(null)}
        barLabel="DETAILS"
        title={detail?.title ?? ''}
        description={detail?.description ?? ''}
      >
        {detail?.body}
      </Modal>

      <Modal
        open={hireOpen}
        onClose={() => setHireOpen(false)}
        barLabel="HIRE_ADITYA.EXE"
        barClassName="pink-bar"
        title="Let’s Build Control & Smart Systems Together"
        description="Send a direct inquiry for Instrument & Control Engineering roles, PLC/SCADA automation, or embedded IoT prototyping."
      >
        <ContactForm
          submitLabel="Dispatch Inquiry →"
          messageRows={4}
          subjectPlaceholder="Engineering Role / Project Brief"
          messagePlaceholder="Share scope, timeline, or role details..."
          networkError="Network error. Is the Next.js server running?"
          onSuccess={() => setHireOpen(false)}
        />
      </Modal>
    </>
  );
}
