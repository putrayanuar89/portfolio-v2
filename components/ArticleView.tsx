import Link from 'next/link';
import { ProjectIllustration } from '@/components/Icon';
import { SiteNav } from '@/components/SiteNav';
import { TitleBar } from '@/components/TitleBar';
import { format, type Messages } from '@/lib/i18n';
import { getLocale, getMessages } from '@/lib/i18n-server';
import type { Project } from '@/lib/types';

function Gallery({ project, m }: { project: Project; m: Messages }) {
  if (!project.gallery?.length) return null;

  return (
    <div className="article-gallery-box">
      <h2 className="section-code" style={{ marginBottom: 12 }}>
        {m.article.gallery}
      </h2>
      <div className="article-gallery-grid">
        {project.gallery.map((src, index) => (
          <a
            key={`${src}-${index}`}
            href={src}
            target="_blank"
            rel="noreferrer"
            className="article-gallery-item"
            title={m.article.openPhoto}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={format(m.article.photoAlt, {
                title: project.title,
                n: index + 1
              })}
              loading="lazy"
              decoding="async"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

export async function ArticleView({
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
  const m = getMessages(await getLocale());

  return (
    <div className="page-backdrop">
      <main className="os-window" aria-label={m.article.windowAria}>
        <TitleBar label="ENGINEERING_BLOG.MD" />

        <div className="window-canvas">
          <SiteNav minimal back={{ href: '/projects', label: m.article.allPosts }} />

          <article className="article-view">
            <div className="article-topbar">
              <Link href="/projects" className="btn-back">
                {m.article.allPosts}
              </Link>
              <span className="section-tag">{project.category.toUpperCase()}</span>
            </div>

            <header className="article-header">
              <div className="blog-meta-row">
                <span className="project-badge">
                  {project.status || m.article.statusDefault}
                </span>
                <span className="blog-meta-text">{m.article.byAuthor}</span>
                <span className="blog-meta-text">
                  · {project.publishedDate || project.year}
                </span>
                <span className="blog-meta-text">
                  · {project.readTime || m.article.readTimeFallback}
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

            <Gallery project={project} m={m} />

            {project.architecture.length ? (
              <div className="article-arch-box">
                <h2 className="section-code" style={{ marginBottom: 10 }}>
                  {m.article.architecture}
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
                <span className="section-code">{m.article.techStack}</span>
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
            <span>{m.home.footer}</span>
            <Link href="/" style={{ textDecoration: 'underline' }}>
              {m.article.footerReturn}
            </Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
