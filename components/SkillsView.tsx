'use client';

import { useMemo, useState } from 'react';
import { CapabilitiesGrid } from '@/components/CapabilitiesGrid';
import { ToolLogo } from '@/components/Icon';
import { useI18n } from '@/components/LocaleProvider';
import { SiteNav } from '@/components/SiteNav';
import { TitleBar } from '@/components/TitleBar';
import { format } from '@/lib/i18n';
import type { Portfolio, ToolKind } from '@/lib/types';

interface ToolSection {
  kind: ToolKind;
  label: string;
  groups?: { key: string; label: string }[];
}

export function SkillsView({ data }: { data: Portfolio }) {
  const { m } = useI18n();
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

  const toolSections: ToolSection[] = [
    { kind: 'Software', label: m.skills.sectionSoftware },
    { kind: 'Programming Language', label: m.skills.sectionProgramming },
    {
      kind: 'Hardware',
      label: m.skills.sectionHardware,
      groups: [
        { key: 'PLCs & HMIs', label: m.skills.groupPlcsHmis },
        {
          key: 'Microcontrollers & Embedded',
          label: m.skills.groupMicrocontrollers
        },
        {
          key: 'Discrete & Interface ICs',
          label: m.skills.groupDiscreteIcs
        }
      ]
    },
    {
      kind: 'Equipment',
      label: m.skills.sectionEquipment,
      groups: [
        { key: 'Field & Panel Diagnostics', label: m.skills.groupFieldPanel },
        { key: 'Electronics Workbench', label: m.skills.groupWorkbench }
      ]
    },
    {
      kind: 'Operating System',
      label: m.skills.sectionOs,
      groups: [
        { key: 'Operating Systems', label: m.skills.groupOperatingSystems }
      ]
    }
  ];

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
      <main className="os-window" aria-label={m.skills.windowAria}>
        <TitleBar label="SKILLS_&_TOOLS.SYS" />

        <div className="window-canvas">
          <SiteNav back={{ href: '/', label: m.nav.back }} />

          <section className="portfolio-section" style={{ paddingTop: 4 }}>
            <div className="section-bar">
              <div>
                <h1 className="blog-main-heading">{m.skills.heading}</h1>
                <p className="blog-sub">{m.skills.sub}</p>
              </div>
              <span className="section-tag">
                {format(m.skills.count, {
                  shown: filteredTools.length,
                  total: allTools.length
                })}
              </span>
            </div>

            <div className="section-bar tools-header-bar" style={{ marginTop: 18 }}>
              <h2 className="section-code">{m.skills.filterTitle}</h2>
              <div
                className="filter-pills"
                role="tablist"
                aria-label={m.skills.filterAria}
              >
                <button
                  type="button"
                  className={`filter-pill ${activeCapability === 'All' ? 'active' : ''}`.trim()}
                  onClick={() => setActiveCapability('All')}
                >
                  {m.skills.all}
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

            {toolSections.map(({ kind, label, groups }) => {
              const kindTools = filteredTools.filter((tool) => tool.kind === kind);
              if (!kindTools.length) return null;

              const groupList = groups
                ? groups.map((group) => ({
                    ...group,
                    tools: kindTools.filter((tool) => tool.group === group.key)
                  }))
                : [{ key: null as string | null, label: null as string | null, tools: kindTools }];

              return (
                <div className="tool-kind-section" key={kind}>
                  <div className="section-bar tools-header-bar">
                    <h3 className="section-code">{label}</h3>
                    <span className="section-tag">
                      {format(m.skills.toolsCount, { count: kindTools.length })}
                    </span>
                  </div>

                  {groupList.map(({ key, label: groupLabel, tools }) =>
                    tools.length ? (
                      <div key={key ?? 'all'}>
                        {groupLabel ? <h4 className="tool-group-label">{groupLabel}</h4> : null}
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
              <h2 className="section-code">{m.skills.coreDomainsTitle}</h2>
              <span className="section-tag">{m.skills.whatIDo}</span>
            </div>
            <CapabilitiesGrid skills={skills} tools={allTools} />
          </section>

          <footer className="window-footer">
            <span>{m.home.footer}</span>
            <a href="/projects" style={{ textDecoration: 'underline' }}>
              {m.skills.footerProjects}
            </a>
          </footer>
        </div>
      </main>
    </div>
  );
}
