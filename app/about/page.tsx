import type { Metadata } from 'next';
import { CapabilitiesGrid } from '@/components/CapabilitiesGrid';
import { ContactForm } from '@/components/ContactForm';
import { SiteNav } from '@/components/SiteNav';
import { TitleBar } from '@/components/TitleBar';
import { getPortfolio } from '@/lib/portfolio';

export const metadata: Metadata = {
  title: 'ATPY. — About Aditya Trias Putra Yanuar'
};

export default async function AboutPage() {
  const { profile, education, experience, skills, tools } = await getPortfolio();

  return (
    <div className="page-backdrop">
      <main className="os-window" aria-label="About Aditya Window">
        <TitleBar label="ABOUT_ADITYA.DOC" />

        <div className="window-canvas">
          <SiteNav back={{ href: '/', label: '← Back' }} />

          <section className="hero-minimal" aria-label="About Header">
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
              <h2 className="section-code">01 // BACKGROUND &amp; FOCUS</h2>
              <span className="section-tag">ENGINEERING PROFILE</span>
            </div>

            <div className="about-two-col">
              <div className="about-box theme-white">
                <h3 className="about-box-title">Who I Am</h3>
                <div>
                  {(profile.bio ?? []).map((paragraph, index) => (
                    <p className="about-p" key={index}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              <div className="about-box theme-pink">
                <h3 className="about-box-title">Key Engineering Focus</h3>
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
              <h2 className="section-code">02 // EDUCATION &amp; TRAINING</h2>
              <span className="section-tag">ACADEMIC</span>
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
              <h2 className="section-code">03 // SERVICES</h2>
              <span className="section-tag">WHAT I DO</span>
            </div>
            <CapabilitiesGrid skills={skills} tools={tools} />
          </section>

          {experience.length ? (
            <section className="portfolio-section">
              <div className="section-bar">
                <h2 className="section-code">04 // EXPERIENCE TIMELINE</h2>
                <span className="section-tag">FIELD &amp; R&amp;D</span>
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
              <h2 className="section-code">04 // DIRECT MESSAGE</h2>
              <span className="section-tag">CONNECT</span>
            </div>
            <div className="about-two-col">
              <div className="about-box theme-yellow">
                <h3 className="about-box-title">Contact &amp; Links</h3>
                <ul className="contact-list">
                  {profile.email ? (
                    <li>
                      <span>Email</span>
                      <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    </li>
                  ) : null}
                  {profile.website ? (
                    <li>
                      <span>Website</span>
                      <a href={profile.website} target="_blank" rel="noreferrer">
                        Portfolio Archive
                      </a>
                    </li>
                  ) : null}
                  {profile.address ? (
                    <li>
                      <span>Address</span>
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
                <h3 className="about-box-title">Send a Message</h3>
                <ContactForm
                  submitLabel="Send Message →"
                  messageRows={3}
                  subjectPlaceholder="Engineering Role / Project Collaboration"
                  messagePlaceholder="Tell me about your engineering project or team..."
                  networkError="Network error. Please try again."
                />
              </div>
            </div>
          </section>

          <footer className="window-footer">
            <span>© 2026 ATPY. — Aditya Trias Putra Yanuar</span>
            <div style={{ display: 'flex', gap: 16 }}>
              <a href="/skills" style={{ textDecoration: 'underline' }}>
                Services &amp; Tools →
              </a>
              <a href="/projects" style={{ textDecoration: 'underline' }}>
                Project Blog →
              </a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
