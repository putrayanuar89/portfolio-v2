/**
 * Global site styles.
 *
 * Kept as a TypeScript module (instead of a .css file) so the project source
 * contains no HTML/CSS/JS files. The root layout injects this once via a
 * <style> tag.
 */
export const globalStyles = `:root {
  --pink-bg: #ff85cb;
  --pink-grid: rgba(186, 46, 126, 0.34);
  --yellow-main: #ffcd00;
  --yellow-card: #ffc500;
  --pink-card: #ff77c4;
  --pink-hot: #eb3fa3;
  --cream: #fffdf7;
  --navy: #1a317d;
  --ink: #111111;
  --grey-bar: #d8d8d8;
  --border-w: 4px;
  --shadow-sm: 4px 4px 0px var(--ink);
  --shadow-md: 6px 6px 0px var(--ink);
  --shadow-lg: 10px 10px 0px var(--ink);
  --pixel-bevel: inset -3px -3px 0px rgba(0, 0, 0, 0.16), inset 3px 3px 0px rgba(255, 255, 255, 0.45);
  --overlay: rgba(17, 17, 17, 0.65);
  --ok: #0e6f2c;
  --err: #a10e2d;
  --text-shadow-strong: rgba(255, 255, 255, 0.7);
  --text-shadow-soft: rgba(255, 255, 255, 0.65);
  --font-display: 'Press Start 2P', monospace;
  --font-mono: 'Silkscreen', monospace;
  --font-sans: 'VT323', monospace;
}

/* DARK MODE: an inverted instrument panel. */
[data-theme='dark'] {
  color-scheme: dark;
  --pink-bg: #120d1c;
  --pink-grid: rgba(255, 133, 203, 0.09);
  --yellow-main: #1c1626;
  --yellow-card: #2e2614;
  --pink-card: #35182a;
  --pink-hot: #8f2160;
  --cream: #221b2e;
  --navy: #8db4ff;
  --ink: #f4eee0;
  --grey-bar: #2b2338;
  --pixel-bevel: inset -3px -3px 0px rgba(0, 0, 0, 0.4), inset 3px 3px 0px rgba(255, 255, 255, 0.07);
  --overlay: rgba(0, 0, 0, 0.74);
  --ok: #6cdf93;
  --err: #ff7a9c;
  --text-shadow-strong: rgba(0, 0, 0, 0.55);
  --text-shadow-soft: rgba(0, 0, 0, 0.5);
}

*,
*::before,
*::after {
  box-sizing: border-box;
  border-radius: 0 !important;
}

html {
  scroll-behavior: smooth;
  max-width: 100%;
  overflow-x: hidden;
  scrollbar-color: var(--ink) var(--pink-bg);
}

::selection {
  background: var(--pink-hot);
  color: var(--cream);
}

body {
  margin: 0;
  min-height: 100vh;
  max-width: 100%;
  overflow-x: hidden;
  font-family: var(--font-sans);
  font-size: 1.25rem;
  color: var(--ink);
  background-color: var(--pink-bg);
  background-image:
    linear-gradient(to right, var(--pink-grid) 2px, transparent 2px),
    linear-gradient(to bottom, var(--pink-grid) 2px, transparent 2px);
  background-size: 24px 24px;
  image-rendering: pixelated;
  transition: background-color 180ms ease, color 180ms ease;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font-family: var(--font-mono);
  cursor: pointer;
}

img,
svg {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.page-backdrop {
  padding: 28px 34px 48px;
  display: flex;
  justify-content: center;
}

.os-window {
  width: 100%;
  max-width: 1220px;
  min-width: 0;
  background: var(--yellow-main);
  border: 4px solid var(--ink);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.os-titlebar {
  height: 38px;
  background: var(--grey-bar);
  border-bottom: 4px solid var(--ink);
  padding: 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.os-dots {
  display: flex;
  gap: 8px;
  align-items: center;
}

.dot {
  width: 14px;
  height: 14px;
  border: 2px solid var(--ink);
  display: inline-block;
}

.dot-red { background: #ff5f56; }
.dot-yellow { background: #ffbd2e; }
.dot-green { background: #27c93f; }

.os-title-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--ink);
}

.status-led {
  width: 10px;
  height: 10px;
  background: #27c93f;
  border: 2px solid var(--ink);
  animation: blinkStep 1.2s steps(2, end) infinite;
}

@keyframes blinkStep {
  0% { opacity: 1; }
  50% { opacity: 0.25; }
}

.window-canvas {
  padding: 30px 48px 38px;
}

/* Top Navbar */
.top-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  padding-bottom: 14px;
  border-bottom: 4px solid var(--ink);
}

.brand-logo {
  font-family: var(--font-display);
  font-size: 1.35rem;
  color: var(--navy);
  line-height: 1;
  text-shadow: 3px 3px 0 var(--text-shadow-strong);
}

.nav-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 22px;
}

/* Theme + language switches */
.nav-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lang-switch {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1;
  color: var(--ink);
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-sm);
  padding: 5px 6px;
  cursor: pointer;
}

.lang-switch:disabled {
  opacity: 0.55;
  cursor: progress;
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 30px;
  padding: 0;
  font-size: 1rem;
  line-height: 1;
  color: var(--ink);
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-sm);
}

.theme-toggle:hover {
  background: var(--pink-card);
}

.theme-toggle:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--ink);
}

.theme-toggle[aria-pressed='true'] {
  background: var(--yellow-card);
}

.os-window,
.os-titlebar,
.modal-window,
.modal-titlebar,
.about-box,
.edu-card,
.exp-card,
.skill-card,
.tool-card,
.project-card,
.blog-card,
.blog-lead-card,
.article-body,
.article-arch-box,
.article-gallery-box,
.search-box,
.contact-form input,
.contact-form textarea,
.filter-pill,
.chip,
.project-pill,
.project-badge,
.section-tag,
.btn-back,
.btn-about-me,
.btn-full-table,
.btn-submit,
.btn-hire,
.nav-burger,
.social-links a,
.blog-empty,
.blog-read-btn {
  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease,
    box-shadow 120ms ease, transform 120ms ease;
}

[data-theme='dark'] .tool-logo,
[data-theme='dark'] .tool-badge-icon {
  background: #f4eee0;
}

[data-theme='dark'] .tool-logo-fallback {
  color: #111111;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 22px;
  margin: 0;
  padding: 0;
}

.nav-links a {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.82rem;
  position: relative;
  padding: 4px 2px;
}

.nav-links a:hover {
  background: var(--ink);
  color: var(--yellow-main);
}

.btn-hire {
  background: var(--pink-hot);
  color: var(--ink);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-sm), var(--pixel-bevel);
  padding: 8px 16px;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.8rem;
}

.btn-hire:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--ink), var(--pixel-bevel);
}

.btn-hire:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 var(--ink);
}

.nav-burger {
  display: none;
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-sm);
  padding: 5px 10px;
  font-weight: 700;
  font-size: 0.9rem;
}

.mobile-menu {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md);
  padding: 14px;
  margin-bottom: 20px;
}

.mobile-menu[hidden] {
  display: none;
}

.mobile-menu a {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 700;
  padding: 6px 4px;
  border-bottom: 2px dashed rgba(128, 128, 128, 0.4);
}

.mobile-menu a:last-child {
  border-bottom: none;
}

/* SECTION 1: Name, Role, Motto, More About Me Button, Frameless 8-Bit Photo */
.hero-minimal {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 36px;
  align-items: center;
  padding: 20px 0 44px;
  border-bottom: 4px dashed var(--ink);
}

.hero-minimal-text {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.hero-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 2.25vw, 1.9rem);
  line-height: 1.48;
  text-transform: uppercase;
}

.name-line {
  display: block;
  color: var(--navy);
  margin-bottom: 8px;
  text-shadow: 3px 3px 0 var(--text-shadow-soft);
}

.role-line {
  display: block;
  color: var(--ink);
}

.hero-motto {
  margin: 0;
  max-width: 620px;
  font-family: var(--font-sans);
  font-size: 1.55rem;
  line-height: 1.25;
  color: var(--ink);
}

.hero-actions {
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.btn-about-me {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--cream);
  color: var(--ink);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 12px 20px;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.85rem;
}

.btn-about-me:hover {
  background: var(--pink-card);
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0 var(--ink), var(--pixel-bevel);
}

.hero-cutout-wrap {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  background: transparent;
  border: none;
  box-shadow: none;
  padding: 0;
}

.hero-cutout-img {
  width: 100%;
  max-width: 280px;
  height: auto;
  display: block;
  background: transparent;
  border: none;
  box-shadow: none;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

/* SHARED SECTION STYLING */
.portfolio-section {
  padding: 44px 0;
  border-bottom: 4px dashed var(--ink);
}

.portfolio-section:last-of-type {
  border-bottom: none;
  padding-bottom: 16px;
}

.section-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 24px;
}

.section-code {
  margin: 0;
  font-family: var(--font-display);
  font-size: 0.88rem;
  line-height: 1.5;
  text-transform: uppercase;
}

.section-tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
  padding: 4px 10px;
}

.theme-pink { background: var(--pink-card); }
.theme-yellow { background: var(--yellow-card); }
.theme-white { background: var(--cream); }

/* SECTION 2: SKILLS */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.skill-card {
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  cursor: pointer;
  text-align: left;
}

.skill-card:hover {
  transform: translate(-2px, -3px);
  box-shadow: 8px 8px 0 var(--ink), var(--pixel-bevel);
}

.skill-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.skill-level {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 700;
  background: var(--ink);
  color: var(--cream);
  padding: 3px 8px;
  display: inline-block;
  margin-bottom: 8px;
}

.skill-title {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.25;
}

.skill-icon {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
}

.skill-desc {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 1.25rem;
  line-height: 1.22;
}

.skill-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 4px;
}

.skill-tools-all {
  gap: 10px;
}

.tool-logo {
  width: 34px;
  height: 34px;
  padding: 4px;
  object-fit: contain;
  background: var(--cream);
  border: 2px solid var(--ink);
  display: block;
  flex-shrink: 0;
}

.tool-logo-lg {
  width: 44px;
  height: 44px;
  padding: 5px;
}

.tool-logo-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 700;
  line-height: 1;
  text-align: center;
  color: var(--ink);
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
}

.chip {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 700;
  background: var(--cream);
  border: 2px solid var(--ink);
  padding: 2px 7px;
}

.theme-white .chip {
  background: var(--yellow-main);
}

/* SECTION 3 / TOOLS PAGE */
.filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-pill {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  background: var(--cream);
  border: 3px solid var(--ink);
  padding: 5px 10px;
}

.filter-pill.active {
  background: var(--pink-hot);
  box-shadow: 3px 3px 0 var(--ink);
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.tool-kind-section {
  margin-top: 28px;
}

.tool-group-label {
  margin: 18px 0 12px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--navy);
  text-transform: uppercase;
}

.tool-card {
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tool-card:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0 var(--ink), var(--pixel-bevel);
}

.tool-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.tool-badge-icon {
  width: 40px;
  height: 40px;
  padding: 4px;
  object-fit: contain;
  background: var(--cream);
  border: 2px solid var(--ink);
  flex-shrink: 0;
}

.tool-cat {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  background: var(--cream);
  border: 2px solid var(--ink);
  padding: 2px 6px;
}

.tool-name {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.9rem;
  font-weight: 700;
}

.tool-note {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 1.18rem;
  line-height: 1.2;
}

/* FEATURED 4 PROJECTS (2x2) */
.featured-four-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.project-card {
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 22px 24px;
  min-height: 235px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
}

.project-card:hover {
  transform: translate(-2px, -3px);
  box-shadow: 8px 8px 0 var(--ink), var(--pixel-bevel);
}

.project-card.theme-pink {
  background: var(--pink-hot);
}

.project-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  min-height: 22px;
  gap: 6px;
}

.project-badge {
  background: var(--ink);
  color: var(--cream);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  padding: 3px 8px;
  white-space: nowrap;
}

.project-star {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.project-illust {
  height: 82px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 8px 0;
}

.project-illust svg {
  max-height: 76px;
  width: auto;
}

.project-title {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.28;
  margin: 6px 0 14px;
}

.project-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
}

.project-pill {
  background: var(--cream);
  border: 2px solid var(--ink);
  padding: 3px 9px;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
}

.project-link {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.projects-cta-bar {
  margin-top: 26px;
  display: flex;
  justify-content: center;
}

.btn-full-table {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--cream);
  color: var(--ink);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 12px 24px;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.86rem;
}

.btn-full-table:hover {
  background: var(--pink-card);
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0 var(--ink), var(--pixel-bevel);
}

/* ENGINEERING BLOG PAGE (/projects) */
.table-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
}

.search-box {
  flex: 1;
  min-width: 240px;
  max-width: 380px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 10px 14px;
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-sm);
  outline: none;
}

.blog-main-heading {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 2vw, 1.55rem);
  color: var(--navy);
  line-height: 1.4;
}

.blog-sub {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 1.32rem;
}

.blog-lead-card {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 24px;
  border: 4px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 24px;
  margin-bottom: 24px;
  cursor: pointer;
}

.blog-lead-card:hover,
.blog-card:hover {
  transform: translate(-2px, -3px);
  box-shadow: 8px 8px 0 var(--ink), var(--pixel-bevel);
}

.blog-lead-cover {
  background: var(--cream);
  border: 3px solid var(--ink);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  min-height: 170px;
}

.blog-lead-cover svg {
  width: 140px;
  height: auto;
}

.blog-lead-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.blog-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.blog-meta-text {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
}

.blog-lead-title {
  margin: 2px 0 0;
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.25;
}

.blog-excerpt {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 1.3rem;
  line-height: 1.24;
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.blog-card {
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  cursor: pointer;
}

.blog-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.blog-thumb {
  width: 72px;
  height: 54px;
  background: var(--cream);
  border: 3px solid var(--ink);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  flex-shrink: 0;
}

.blog-thumb svg {
  max-width: 100%;
  max-height: 42px;
}

.blog-cat-label {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  color: var(--navy);
  text-transform: uppercase;
  display: block;
  margin-bottom: 4px;
}

.blog-card-title {
  margin: 0 0 8px;
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.25;
}

.blog-card-footer {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.blog-read-btn {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  background: var(--cream);
  border: 2px solid var(--ink);
  padding: 5px 10px;
  box-shadow: 3px 3px 0 var(--ink);
}

.blog-empty {
  grid-column: 1 / -1;
  background: var(--cream);
  border: 3px solid var(--ink);
  padding: 28px;
  text-align: center;
  font-family: var(--font-mono);
  font-weight: 700;
}

/* Single Article Reader */
.article-view[hidden] {
  display: none;
}

.article-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}

.article-header {
  margin-bottom: 20px;
}

.article-title {
  margin: 12px 0 12px;
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 2.2vw, 1.75rem);
  line-height: 1.45;
  color: var(--navy);
}

.article-summary {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 1.45rem;
  line-height: 1.28;
  max-width: 780px;
}

.article-cover {
  border: 4px solid var(--ink);
  box-shadow: var(--shadow-md);
  padding: 28px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 24px;
}

.article-cover svg {
  width: 170px;
  height: auto;
}

.article-body {
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md);
  padding: 24px 28px;
  margin-bottom: 20px;
}

.article-body p {
  margin: 0 0 14px;
  font-family: var(--font-sans);
  font-size: 1.38rem;
  line-height: 1.34;
}

.article-body p:last-child {
  margin-bottom: 0;
}

.article-arch-box {
  background: var(--pink-card);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md);
  padding: 22px 24px;
  margin-bottom: 20px;
}

.article-stack-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}

.article-pager {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 10px;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-sm);
  padding: 7px 14px;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.78rem;
}

.btn-back:hover {
  background: var(--pink-card);
}

/* Contact Forms & Modals */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.contact-form label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
}

.contact-form input,
.contact-form textarea {
  font-family: var(--font-sans);
  font-size: 1.25rem;
  padding: 8px 10px;
  background: var(--cream);
  border: 3px solid var(--ink);
  outline: none;
}

.form-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.btn-submit {
  background: var(--yellow-main);
  color: var(--ink);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-sm), var(--pixel-bevel);
  padding: 10px 18px;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.8rem;
}

.form-feedback {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
}

.form-feedback.ok { color: var(--ok); }
.form-feedback.err { color: var(--err); }

.window-footer {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 4px solid var(--ink);
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: var(--overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 100;
}

.modal-backdrop[hidden] {
  display: none;
}

.modal-window {
  width: 100%;
  max-width: 580px;
  background: var(--cream);
  border: 4px solid var(--ink);
  box-shadow: 10px 10px 0 var(--ink);
  overflow: hidden;
}

.modal-titlebar {
  height: 38px;
  background: var(--yellow-main);
  border-bottom: 4px solid var(--ink);
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-titlebar.pink-bar {
  background: var(--pink-hot);
}

.modal-bar-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
}

.modal-close {
  background: var(--cream);
  border: 2px solid var(--ink);
  width: 26px;
  height: 26px;
  font-weight: 700;
  line-height: 1;
}

.modal-content {
  padding: 22px 24px;
  max-height: 78vh;
  overflow-y: auto;
}

.modal-content h3 {
  margin: 0 0 10px;
  font-family: var(--font-mono);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--navy);
}

.modal-desc {
  margin: 0 0 16px;
  font-family: var(--font-sans);
  font-size: 1.32rem;
  line-height: 1.25;
}

.modal-list {
  margin: 0 0 16px;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: var(--font-sans);
  font-size: 1.25rem;
  line-height: 1.2;
}

/* ABOUT PAGE */
.about-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.about-box {
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 22px;
}

.about-box-title {
  margin: 0 0 12px;
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 700;
  color: var(--navy);
}

.about-p {
  margin: 0 0 12px;
  font-family: var(--font-sans);
  font-size: 1.32rem;
  line-height: 1.28;
}

.about-p:last-child {
  margin-bottom: 0;
}

.education-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.education-grid .edu-card:only-child {
  grid-column: 1 / -1;
}

.edu-card {
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.edu-card:nth-child(2) {
  background: var(--yellow-card);
}

.experience-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.exp-card {
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md), var(--pixel-bevel);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.exp-card:nth-child(2) {
  background: var(--pink-card);
}

.exp-period {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--navy);
}

.exp-role {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.94rem;
  font-weight: 700;
}

.exp-company {
  font-family: var(--font-sans);
  font-size: 1.22rem;
  font-weight: 700;
}

.exp-desc {
  margin: 2px 0 6px;
  font-family: var(--font-sans);
  font-size: 1.2rem;
  line-height: 1.22;
}

/* REAL PROJECT PHOTOS, ARTICLE CONTENT, AND CONTACT LINKS */
.hero-title,
.name-line,
.role-line,
.article-title,
.blog-main-heading,
.blog-lead-title,
.blog-card-title,
.skill-title,
.tool-name {
  overflow-wrap: anywhere;
  word-break: break-word;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  justify-content: flex-end;
}

.footer-links a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.project-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: 2px solid var(--ink);
}

.modal-project-img {
  width: 100%;
  max-height: 260px;
  object-fit: cover;
  border: 3px solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
  margin-bottom: 14px;
}

.modal-subhead {
  margin: 0 0 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
}

.blog-cover-img {
  width: 100%;
  height: 100%;
  min-height: 170px;
  object-fit: cover;
  border: 3px solid var(--ink);
}

.blog-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-cover-img {
  width: 100%;
  max-height: 520px;
  object-fit: cover;
  border: 3px solid var(--ink);
}

.article-heading {
  margin: 20px 0 8px;
  font-family: var(--font-mono);
  font-size: 1.02rem;
  font-weight: 700;
  line-height: 1.3;
  color: var(--navy);
}

.article-body .article-heading:first-child {
  margin-top: 0;
}

.article-subheading {
  margin: 16px 0 6px;
  font-family: var(--font-mono);
  font-size: 0.88rem;
  font-weight: 700;
  line-height: 1.3;
}

.article-list {
  margin: 0 0 14px;
  padding-left: 22px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-family: var(--font-sans);
  font-size: 1.34rem;
  line-height: 1.28;
}

.article-gallery-box {
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: var(--shadow-md);
  padding: 20px 22px;
  margin-bottom: 20px;
}

.article-gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 12px;
}

.article-gallery-item {
  display: block;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--cream);
  border: 3px solid var(--ink);
  box-shadow: 3px 3px 0 var(--ink);
}

.article-gallery-item:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 var(--ink);
}

.article-gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.contact-list {
  list-style: none;
  margin: 0 0 16px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: var(--font-sans);
  font-size: 1.24rem;
}

.contact-list li {
  display: grid;
  grid-template-columns: 82px 1fr;
  gap: 10px;
  align-items: start;
}

.contact-list li > span:first-child {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 700;
  text-transform: uppercase;
  padding-top: 3px;
}

.contact-list a {
  text-decoration: underline;
  text-underline-offset: 3px;
  overflow-wrap: anywhere;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.social-links a {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  background: var(--cream);
  border: 2px solid var(--ink);
  box-shadow: 2px 2px 0 var(--ink);
  padding: 4px 8px;
}

.social-links a:hover {
  background: var(--pink-card);
}

/* Responsive Breakpoints */
@media (max-width: 1060px) {
  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .tools-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .featured-four-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .experience-grid,
  .education-grid,
  .about-two-col {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .page-backdrop {
    padding: 12px;
  }

  .window-canvas {
    padding: 14px 12px 22px;
  }

  .brand-logo {
    font-size: 1.05rem;
  }

  .nav-right {
    gap: 8px;
  }

  .nav-controls {
    gap: 6px;
  }

  .lang-switch {
    font-size: 0.62rem;
    padding: 4px;
  }

  .theme-toggle {
    width: 29px;
    height: 27px;
    font-size: 0.9rem;
  }

  .btn-hire {
    padding: 6px 9px;
    font-size: 0.68rem;
  }

  .nav-burger {
    padding: 4px 8px;
  }

  .nav-links {
    display: none;
  }

  .nav-burger {
    display: inline-flex;
  }

  .hero-title {
    font-size: 0.95rem;
    line-height: 1.65;
  }

  .role-line {
    font-size: 0.88rem;
  }

  .hero-motto {
    font-size: 1.24rem;
  }

  .btn-about-me {
    padding: 10px 14px;
    font-size: 0.74rem;
  }

  .blog-main-heading {
    font-size: 0.88rem;
  }

  .article-title {
    font-size: 0.92rem;
  }

  .section-code {
    font-size: 0.72rem;
  }

  .section-bar {
    gap: 8px;
  }

  .section-tag {
    font-size: 0.62rem;
    padding: 3px 7px;
  }

  .hero-minimal {
    grid-template-columns: 1fr;
  }

  .hero-cutout-wrap {
    justify-content: flex-start;
  }

  .hero-cutout-img {
    max-width: 210px;
  }

  .skills-grid,
  .tools-grid,
  .featured-four-grid,
  .blog-grid,
  .blog-lead-card,
  .form-row-2 {
    grid-template-columns: 1fr;
  }

  .article-body {
    padding: 18px;
  }

  .article-gallery-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  }

  .contact-list li {
    grid-template-columns: 1fr;
    gap: 2px;
  }

  .footer-links {
    justify-content: flex-start;
  }

  .window-footer {
    flex-direction: column;
    gap: 6px;
  }
}
`;
