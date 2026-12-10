'use client';

import { useMemo, useState } from 'react';
import { CapabilitiesGrid } from '@/components/CapabilitiesGrid';
import { ToolLogo } from '@/components/Icon';
import { SiteNav } from '@/components/SiteNav';
import { TitleBar } from '@/components/TitleBar';
import type { Portfolio, ToolKind } from '@/lib/types';

const TOOL_SECTIONS: {
  kind: ToolKind;
  label: string;
  groups?: string[];
}[] = [
  { kind: 'Software', label: '01 // SOFTWARE & APPLICATIONS' },
  { kind: 'Programming Language', label: '02 // PROGRAMMING LANGUAGES' },
  {
    kind: 'Hardware',
    label: '03 // HARDWARE PLATFORMS & PLCs',
    groups: ['PLCs & HMIs', 'Microcontrollers & Embedded', 'Discrete & Interface ICs']
  },
  {
    kind: 'Equipment',
    label: '04 // DIAGNOSTIC, TEST & BENCH EQUIPMENT',
    groups: ['Field & Panel Diagnostics', 'Electronics Workbench']
  },
  { kind: 'Operating System', label: '05 // OPERATING SYSTEMS' }
];

export function SkillsView({ data }: { data: Portfolio }) {
  const [activeCapability, setActiveCapability] = useState('All');

  const skills = data.skills ?? [];
  const allTools = data.tools ?? [];

  const capabilityTitles = useMemo(
    () => new Map(skills.map((skill) => [skill.id, skill.title])),
    [skills]
  );

  const toolCapabilities = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const skill of skills) {
      for (const name of skill.tools ?? []) {
        const current = map.get(name) ?? [];
        if (!current.includes(skill.id)) current.push(skill.id);
        map.set(name, current);
      }
    }
    return map;
  }, [skills]);

  const filteredTools = allTools.filter(
    (tool) =>
      activeCapability === 'All' ||
      (toolCapabilities.get(tool.name) ?? []).includes(activeCapability)
  );

  function renderTool(tool: (typeof allTools)[number]) {
    const capabilities = toolCapabilities.get(tool.name) ?? [];

    return (
      <article className={`tool-card theme-${tool.theme}`} key={tool.name}>
        <div className="tool-top">
          <ToolLogo name={tool.name} className="tool-badge-icon" />
        </div>
        <h3 className="tool-name">{tool.name}</h3>
        <p className="tool-note">{tool.note}</p>
        <div className="tag-list">
          {capabilities.map((id) => (
            <span className="chip" key={id}>
              {capabilityTitles.get(id) ?? id}
            </span>
          ))}
        </div>
      </article>
    );
  }

  return (
    <div className="page-backdrop">
      <main className="os-window" aria-label="Skills and Tools Window">
        <TitleBar label="SKILLS_&_TOOLS.SYS" />

        <div className="window-canvas">
          <SiteNav back={{ href: '/', label: '← Back' }} />

          <section className="portfolio-section" style={{ paddingTop: 4 }}>
            <div className="section-bar">
              <div>
                <h1 className="blog-main-heading">SERVICES &amp; ENGINEERING TOOLS</h1>
                <p className="blog-sub">
                  Services I offer, plus the software, programming languages, hardware,
                  instruments, and operating systems I use in the field and on the bench.
                </p>
              </div>
              <span className="section-tag">
                {filteredTools.length} OF {allTools.length} TOOLS
              </span>
            </div>

            <div className="section-bar tools-header-bar" style={{ marginTop: 18 }}>
              <h2 className="section-code">FILTER BY CAPABILITY</h2>
              <div
                className="filter-pills"
                role="tablist"
                aria-label="Filter tools by supporting capability"
              >
                <button
                  type="button"
                  className={`filter-pill ${activeCapability === 'All' ? 'active' : ''}`.trim()}
                  onClick={() => setActiveCapability('All')}
                >
                  All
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

            {TOOL_SECTIONS.map(({ kind, label, groups }) => {
              const kindTools = filteredTools.filter((tool) => tool.kind === kind);
              if (!kindTools.length) return null;

              const groupList = groups
                ? groups.map((group) => ({
                    group,
                    tools: kindTools.filter((tool) => tool.group === group)
                  }))
                : [{ group: null as string | null, tools: kindTools }];

              return (
                <div className="tool-kind-section" key={kind}>
                  <div className="section-bar tools-header-bar">
                    <h3 className="section-code">{label}</h3>
                    <span className="section-tag">{kindTools.length} TOOLS</span>
                  </div>

                  {groupList.map(({ group, tools }) =>
                    tools.length ? (
                      <div key={group ?? 'all'}>
                        {group ? <h4 className="tool-group-label">{group}</h4> : null}
                        <div className="tools-grid">{tools.map(renderTool)}</div>
                      </div>
                    ) : null
                  )}
                </div>
              );
            })}
          </section>

          <section className="portfolio-section" style={{ borderBottom: 'none' }}>
            <div className="section-bar">
              <h2 className="section-code">06 // CORE SERVICE DOMAINS</h2>
              <span className="section-tag">WHAT I DO</span>
            </div>
            <CapabilitiesGrid skills={skills} tools={allTools} />
          </section>

          <footer className="window-footer">
            <span>© 2026 ATPY. — Aditya Trias Putra Yanuar</span>
            <a href="/projects" style={{ textDecoration: 'underline' }}>
              Read Project Blog →
            </a>
          </footer>
        </div>
      </main>
    </div>
  );
}
