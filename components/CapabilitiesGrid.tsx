'use client';

import { useState } from 'react';
import { SkillIcon, ToolLogo } from '@/components/Icon';
import { useI18n } from '@/components/LocaleProvider';
import { Modal } from '@/components/Modal';
import type { Skill, Tool } from '@/lib/types';

export function CapabilitiesGrid({
  skills,
  tools
}: {
  skills: Skill[];
  tools: Tool[];
}) {
  const { m } = useI18n();
  const [active, setActive] = useState<Skill | null>(null);

  const knownTools = new Set(tools.map((tool) => tool.name));

  function supportingTools(skill: Skill): string[] {
    return (skill.tools ?? []).filter((name) => knownTools.has(name));
  }

  return (
    <>
      <div className="skills-grid">
        {skills.map((skill) => {
          const topTools = supportingTools(skill).slice(0, 4);

          return (
            <button
              type="button"
              className={`skill-card theme-${skill.theme}`}
              key={skill.id}
              onClick={() => setActive(skill)}
              aria-label={`${skill.title} — ${m.capabilities.cardAriaSuffix}`}
            >
              <div className="skill-head">
                <div>
                  <span className="skill-level">{skill.level}</span>
                  <h3 className="skill-title">{skill.title}</h3>
                </div>
                <SkillIcon name={skill.icon} />
              </div>

              <p className="skill-desc">{skill.summary}</p>

              <div className="skill-tools" aria-label={m.capabilities.topToolsAria}>
                {topTools.map((name) => (
                  <ToolLogo key={name} name={name} className="tool-logo" />
                ))}
              </div>
            </button>
          );
        })}
      </div>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        barLabel={m.capabilities.modalBar}
        title={active?.title ?? ''}
        description={active?.description ?? ''}
      >
        <h4 className="modal-subhead">{m.capabilities.softwareTools}</h4>
        <div className="skill-tools skill-tools-all" aria-label={m.capabilities.allToolsAria}>
          {(active ? supportingTools(active) : []).map((name) => (
            <ToolLogo key={name} name={name} className="tool-logo tool-logo-lg" />
          ))}
        </div>
      </Modal>
    </>
  );
}
