import type { Metadata } from 'next';
import { CapabilitiesGrid } from '@/components/CapabilitiesGrid';
import { ContactForm } from '@/components/ContactForm';
import { SiteNav } from '@/components/SiteNav';
import { TitleBar } from '@/components/TitleBar';
import { getLocale, getMessages } from '@/lib/i18n-server';
import { getPortfolio } from '@/lib/portfolio';

export async function generateMetadata(): Promise<Metadata> {
  const m = getMessages(await getLocale());
  return { title: m.about.metaTitle };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const m = getMessages(locale);
  const { profile, education, experience, skills, tools } = await getPortfolio(locale);

  return (
    <div className="page-backdrop">
      <main className="os-window" aria-label={m.about.windowAria}>
        <TitleBar label="ABOUT_ADITYA.DOC" />

        <div className="window-canvas">
          <SiteNav back={{ href: '/', label: m.nav.back }} />

          <section className="hero-minimal" aria-label={m.about.headerAria}>
            <div className="hero-minimal-text">
              <div className="blog-meta-row">
                {profile.availability ? (
                  <span className="project-badge">
                    {profile.availability.toUpperCase()}
                  </span>
                ) : null}
                {profile.location ? (
                  <span className="section-tag">{profile.location.toUpperCase()}</span>
                ) : null}
              </div>
              <h1 className="hero-title">
                <span className="name-line">{profile.name}</span>
                <span className="role-line">{profile.role}</span>
              </h1>
              <p className="hero-motto">{profile.motto}</p>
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

          <section className="portfolio-section">
            <div className="section-bar">
              <h2 className="section-code">{m.about.backgroundTitle}</h2>
              <span className="section-tag">{m.about.backgroundTag}</span>
            </div>

            <div className="about-two-col">
              <div className="about-box theme-white">
                <h3 className="about-box-title">{m.about.whoAmI}</h3>
                <div>
                  {(profile.bio ?? []).map((paragraph, index) => (
                    <p className="about-p" key={index}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              <div className="about-box theme-pink">
                <h3 className="about-box-title">{m.about.focus}</h3>
                <ul className="modal-list" style={{ marginBottom: 0 }}>
                  {(profile.highlights ?? []).map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="portfolio-section">
            <div className="section-bar">
              <h2 className="section-code">{m.about.educationTitle}</h2>
              <span className="section-tag">{m.about.educationTag}</span>
            </div>
            <div className="education-grid">
              {education.map((edu, index) => (
                <article className="edu-card" key={`${edu.degree}-${index}`}>
                  <span className="exp-period">{edu.period}</span>
                  <h3 className="exp-role">{edu.degree}</h3>
                  <div className="exp-company">{edu.institution}</div>
                  <p className="exp-desc">{edu.description}</p>
                  <div className="tag-list">
                    {edu.highlights.map((highlight, i) => (
                      <span className="chip" key={`${highlight}-${i}`}>
                        {highlight}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="portfolio-section">
            <div className="section-bar">
              <h2 className="section-code">{m.about.servicesTitle}</h2>
              <span className="section-tag">{m.about.servicesTag}</span>
            </div>
            <CapabilitiesGrid skills={skills} tools={tools} />
          </section>

          {experience.length ? (
            <section className="portfolio-section">
              <div className="section-bar">
                <h2 className="section-code">{m.about.experienceTitle}</h2>
                <span className="section-tag">{m.about.experienceTag}</span>
              </div>
              <div className="experience-grid">
                {experience.map((exp, index) => (
                  <article className="exp-card" key={`${exp.role}-${index}`}>
                    <span className="exp-period">{exp.period}</span>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company">{exp.company}</div>
                    <p className="exp-desc">{exp.description}</p>
                    <div className="tag-list">
                      {exp.tags.map((tag, i) => (
                        <span className="chip" key={`${tag}-${i}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          <section className="portfolio-section" style={{ borderBottom: 'none' }}>
            <div className="section-bar">
              <h2 className="section-code">{m.about.contactTitle}</h2>
              <span className="section-tag">{m.about.contactTag}</span>
            </div>
            <div className="about-two-col">
              <div className="about-box theme-yellow">
                <h3 className="about-box-title">{m.about.contactBox}</h3>
                <ul className="contact-list">
                  {profile.email ? (
                    <li>
                      <span>{m.about.emailLabel}</span>
                      <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    </li>
                  ) : null}
                  {profile.website ? (
                    <li>
                      <span>{m.about.websiteLabel}</span>
                      <a href={profile.website} target="_blank" rel="noreferrer">
                        {m.about.portfolioArchive}
                      </a>
                    </li>
                  ) : null}
                  {profile.address ? (
                    <li>
                      <span>{m.about.addressLabel}</span>
                      <span>{profile.address}</span>
                    </li>
                  ) : null}
                </ul>
                {profile.socials?.length ? (
                  <div className="social-links">
                    {profile.socials.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
              <div className="about-box theme-white">
                <h3 className="about-box-title">{m.about.sendMessage}</h3>
                <ContactForm messageRows={3} />
              </div>
            </div>
          </section>

          <footer className="window-footer">
            <span>{m.home.footer}</span>
            <div style={{ display: 'flex', gap: 16 }}>
              <a href="/skills" style={{ textDecoration: 'underline' }}>
                {m.about.footerSkills}
              </a>
              <a href="/projects" style={{ textDecoration: 'underline' }}>
                {m.about.footerProjects}
              </a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
