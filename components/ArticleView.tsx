import Link from 'next/link';
import { ProjectIllustration } from '@/components/Icon';
import { SiteNav } from '@/components/SiteNav';
import { TitleBar } from '@/components/TitleBar';
import type { Project } from '@/lib/types';

function Gallery({ project }: { project: Project }) {
  if (!project.gallery?.length) return null;

  return (
    <div className="article-gallery-box">
      <h2 className="section-code" style={{ marginBottom: 12 }}>
        PROJECT GALLERY
      </h2>
      <div className="article-gallery-grid">
        {project.gallery.map((src, index) => (
          <a
            key={`${src}-${index}`}
            href={src}
            target="_blank"
            rel="noreferrer"
            className="article-gallery-item"
            title="Open full-size photo"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${project.title} — photo ${index + 1}`}
              loading="lazy"
              decoding="async"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

export function ArticleView({
  project,
  previous,
  next,
  children
}: {
  project: Project;
  previous: Project | null;
  next: Project | null;
  children: React.ReactNode;
}) {
  return (
    <div className="page-backdrop">
      <main className="os-window" aria-label="Engineering Project Blog Window">
        <TitleBar label="ENGINEERING_BLOG.MD" />

        <div className="window-canvas">
          <SiteNav minimal back={{ href: '/projects', label: '← All Project Posts' }} />

          <article className="article-view">
            <div className="article-topbar">
              <Link href="/projects" className="btn-back">
                ← All Project Posts
              </Link>
              <span className="section-tag">{project.category.toUpperCase()}</span>
            </div>

            <header className="article-header">
              <div className="blog-meta-row">
                <span className="project-badge">
                  {project.status || 'Completed'}
                </span>
                <span className="blog-meta-text">By Aditya Trias Putra Yanuar</span>
                <span className="blog-meta-text">
                  · {project.publishedDate || project.year}
                </span>
                <span className="blog-meta-text">
                  · {project.readTime || '5 min read'}
                </span>
              </div>
              <h1 className="article-title">{project.title}</h1>
              <p className="article-summary">{project.summary}</p>
            </header>

            <div className={`article-cover theme-${project.theme}`}>
              {project.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="article-cover-img"
                  src={project.image}
                  alt={project.title}
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <ProjectIllustration name={project.icon} />
              )}
            </div>

            <div className="article-body">{children}</div>

            <Gallery project={project} />

            {project.architecture.length ? (
              <div className="article-arch-box">
                <h2 className="section-code" style={{ marginBottom: 10 }}>
                  SYSTEM ARCHITECTURE &amp; IMPLEMENTATION
                </h2>
                <ul className="modal-list">
                  {project.architecture.map((item, index) => (
                    <li key={`${item}-${index}`}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.stack.length ? (
              <div className="article-stack-row">
                <span className="section-code">TECH STACK:</span>
                <div className="tag-list">
                  {project.stack.map((tech, index) => (
                    <span className="chip" key={`${tech}-${index}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="article-pager">
              {previous ? (
                <Link href={`/projects/${previous.id}`} className="btn-back">
                  ← {previous.title}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={`/projects/${next.id}`} className="btn-back">
                  {next.title} →
                </Link>
              ) : (
                <span />
              )}
            </div>
          </article>

          <footer className="window-footer">
            <span>© 2026 ATPY. — Aditya Trias Putra Yanuar</span>
            <Link href="/" style={{ textDecoration: 'underline' }}>
              Return to Main Portfolio
            </Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
