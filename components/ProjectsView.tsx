'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { ProjectIllustration } from '@/components/Icon';
import { useI18n } from '@/components/LocaleProvider';
import { SiteNav } from '@/components/SiteNav';
import { TitleBar } from '@/components/TitleBar';
import { format } from '@/lib/i18n';
import type { Portfolio, Project } from '@/lib/types';

function ProjectImage({
  project,
  className,
  eager = false
}: {
  project: Project;
  className: string;
  eager?: boolean;
}) {
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={className}
        src={project.image}
        alt={project.title}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }
  return <ProjectIllustration name={project.icon} />;
}

export function ProjectsView({ data }: { data: Portfolio }) {
  const { m } = useI18n();
  const projects = data.projects ?? [];
  const skills = data.skills ?? [];
  const [search, setSearch] = useState('');
  const [activeCapability, setActiveCapability] = useState('All');
  const router = useRouter();

  // Keep old `?post=<id>` links working after the move to real article URLs.
  useEffect(() => {
    const postId = new URLSearchParams(window.location.search).get('post');
    if (postId && projects.some((project) => project.id === postId)) {
      router.replace(`/projects/${postId}`);
    }
  }, [projects, router]);

  const capabilityTitles = useMemo(
    () => new Map(skills.map((skill) => [skill.id, skill.title])),
    [skills]
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) => {
      const matchCapability =
        activeCapability === 'All' ||
        (project.capabilities ?? []).includes(activeCapability);
      const haystack =
        `${project.title} ${project.subtitle ?? ''} ${project.category} ${project.summary} ${project.stack.join(' ')} ${project.year}`.toLowerCase();
      return matchCapability && (!query || haystack.includes(query));
    });
  }, [projects, search, activeCapability]);

  return (
    <div className="page-backdrop">
      <main className="os-window" aria-label={m.projects.windowAria}>
        <TitleBar label="ENGINEERING_BLOG.MD" />

        <div className="window-canvas">
          <SiteNav minimal back={{ href: '/', label: m.nav.backToPortfolio }} />

          <section className="blog-section">
            <div className="section-bar">
              <div>
                <h1 className="blog-main-heading">{m.projects.heading}</h1>
                <p className="blog-sub">{m.projects.sub}</p>
              </div>
              <span className="section-tag">
                {format(m.projects.count, {
                  shown: filtered.length,
                  total: projects.length
                })}
              </span>
            </div>

            <div className="table-toolbar">
              <input
                type="search"
                className="search-box"
                placeholder={m.projects.searchPlaceholder}
                aria-label={m.projects.searchAria}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <div
                className="filter-pills"
                role="tablist"
                aria-label={m.projects.filterAria}
              >
                <button
                  type="button"
                  className={`filter-pill ${activeCapability === 'All' ? 'active' : ''}`.trim()}
                  onClick={() => setActiveCapability('All')}
                >
                  {m.projects.all}
                </button>
                {skills.map((skill) => (
                  <button
                    type="button"
                    key={skill.id}
                    className={`filter-pill ${activeCapability === skill.id ? 'active' : ''}`.trim()}
                    onClick={() => setActiveCapability(skill.id)}
                  >
                    {skill.title}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="blog-grid">
                <div className="blog-empty">
                  {format(m.projects.empty, { query: search })}
                </div>
              </div>
            ) : (
              <div>
                {(() => {
                  const [lead, ...rest] = filtered;
                  return (
                    <>
                      <Link
                        href={`/projects/${lead.id}`}
                        className={`blog-lead-card theme-${lead.theme}`}
                        style={{ color: 'inherit', textDecoration: 'none' }}
                      >
                        <div className="blog-lead-cover">
                          <ProjectImage project={lead} className="blog-cover-img" />
                        </div>
                        <div className="blog-lead-body">
                          <div className="blog-meta-row">
                            <span className="project-badge">
                              {lead.featured
                                ? m.projects.featured
                                : lead.badge || lead.category}
                            </span>
                            <span className="blog-meta-text">
                              {lead.publishedDate || lead.year}
                            </span>
                            <span className="blog-meta-text">
                              · {lead.readTime || m.projects.readTimeFallback}
                            </span>
                            <span className="blog-meta-text">
                              ·{' '}
                              {(lead.capabilities ?? [])
                                .map((id) => capabilityTitles.get(id) ?? id)
                                .join(' · ')}
                            </span>
                          </div>
                          <h2 className="blog-lead-title">{lead.title}</h2>
                          <p className="blog-excerpt">{lead.summary}</p>
                          <div className="blog-card-footer">
                            <div className="tag-list">
                              {lead.stack.map((tech, index) => (
                                <span className="chip" key={`${tech}-${index}`}>
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <span className="blog-read-btn">{m.projects.readArticle}</span>
                          </div>
                        </div>
                      </Link>

                      <div className="blog-grid">
                        {rest.map((project) => (
                          <Link
                            href={`/projects/${project.id}`}
                            className={`blog-card theme-${project.theme}`}
                            key={project.id}
                            style={{ color: 'inherit', textDecoration: 'none' }}
                          >
                            <div className="blog-card-top">
                              <div className="blog-meta-row">
                                <span className="project-badge">
                                  {project.badge || project.year}
                                </span>
                                <span className="blog-meta-text">
                                  {project.publishedDate || project.year}
                                </span>
                                <span className="blog-meta-text">
                                  · {project.readTime || m.projects.readTimeFallback}
                                </span>
                              </div>
                              <div className="blog-thumb">
                                <ProjectImage
                                  project={project}
                                  className="blog-thumb-img"
                                />
                              </div>
                            </div>
                            <div className="blog-card-content">
                              <span className="blog-cat-label">
                                {(project.capabilities ?? [])
                                  .map((id) => capabilityTitles.get(id) ?? id)
                                  .join(' · ')}
                              </span>
                              <h3 className="blog-card-title">{project.title}</h3>
                              <p className="blog-excerpt">{project.summary}</p>
                            </div>
                            <div className="blog-card-footer">
                              <div className="tag-list">
                                {project.stack.slice(0, 3).map((tech, index) => (
                                  <span className="chip" key={`${tech}-${index}`}>
                                    {tech}
                                  </span>
                                ))}
                              </div>
                              <span className="blog-read-btn">{m.projects.readPost}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </section>

          <footer className="window-footer">
            <span>{m.home.footer}</span>
            <Link href="/" style={{ textDecoration: 'underline' }}>
              {m.projects.footerReturn}
            </Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
