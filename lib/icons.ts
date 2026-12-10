/**
 * Retro 8-bit pixel-art SVG artwork, kept as raw markup so the crisp
 * `shape-rendering="crispEdges"` output is preserved exactly.
 */

export const SKILL_ICONS: Record<string, string> = {
  plc: `
      <svg class="skill-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="3" y="1" width="2" height="2" fill="#b99aff"/><rect x="6" y="1" width="2" height="2" fill="#b99aff"/>
        <rect x="9" y="1" width="2" height="2" fill="#b99aff"/><rect x="12" y="1" width="2" height="2" fill="#b99aff"/>
        <rect x="1" y="3" width="14" height="12" fill="#111"/>
        <rect x="2" y="4" width="12" height="10" fill="#e93fa4"/>
        <rect x="3" y="5" width="7" height="4" fill="#fffdf7"/>
        <rect x="11" y="5" width="2" height="2" fill="#ffcd00"/>
        <rect x="3" y="10" width="2" height="3" fill="#b99aff"/><rect x="6" y="10" width="2" height="3" fill="#b99aff"/>
        <rect x="9" y="10" width="4" height="3" fill="#ffcd00"/>
      </svg>`,
  chip: `
      <svg class="skill-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="4" y="1" width="2" height="2" fill="#111"/><rect x="7" y="1" width="2" height="2" fill="#111"/><rect x="10" y="1" width="2" height="2" fill="#111"/>
        <rect x="4" y="13" width="2" height="2" fill="#111"/><rect x="7" y="13" width="2" height="2" fill="#111"/><rect x="10" y="13" width="2" height="2" fill="#111"/>
        <rect x="1" y="4" width="2" height="2" fill="#111"/><rect x="1" y="7" width="2" height="2" fill="#111"/><rect x="1" y="10" width="2" height="2" fill="#111"/>
        <rect x="13" y="4" width="2" height="2" fill="#111"/><rect x="13" y="7" width="2" height="2" fill="#111"/><rect x="13" y="10" width="2" height="2" fill="#111"/>
        <rect x="3" y="3" width="10" height="10" fill="#111"/>
        <rect x="4" y="4" width="8" height="8" fill="#e93fa4"/>
        <rect x="6" y="6" width="4" height="4" fill="#ffcd00"/>
      </svg>`,
  instrument: `
      <svg class="skill-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="4" y="1" width="8" height="11" fill="#111"/>
        <rect x="2" y="3" width="12" height="7" fill="#111"/>
        <rect x="3" y="3" width="10" height="7" fill="#4f6fd8"/>
        <rect x="4" y="2" width="8" height="9" fill="#4f6fd8"/>
        <rect x="4" y="4" width="8" height="5" fill="#fffdf7"/>
        <rect x="7" y="6" width="2" height="2" fill="#111"/>
        <rect x="9" y="4" width="2" height="2" fill="#e93fa4"/>
        <rect x="6" y="12" width="4" height="3" fill="#111"/>
        <rect x="7" y="12" width="2" height="2" fill="#ffcd00"/>
      </svg>`,
  vision: `
      <svg class="skill-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="7" y="1" width="2" height="2" fill="#111"/><rect x="7" y="13" width="2" height="2" fill="#111"/>
        <rect x="1" y="7" width="2" height="2" fill="#111"/><rect x="13" y="7" width="2" height="2" fill="#111"/>
        <rect x="3" y="3" width="10" height="10" fill="#111"/>
        <rect x="4" y="4" width="4" height="8" fill="#b99aff"/>
        <rect x="8" y="4" width="4" height="8" fill="#e93fa4"/>
        <rect x="7" y="7" width="2" height="2" fill="#ffcd00"/>
      </svg>`,
  cad: `
      <svg class="skill-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="2" y="2" width="4" height="12" fill="#111"/><rect x="2" y="10" width="12" height="4" fill="#111"/>
        <rect x="3" y="3" width="2" height="10" fill="#1a317d"/><rect x="3" y="11" width="10" height="2" fill="#1a317d"/>
        <rect x="7" y="2" width="7" height="7" fill="#111"/>
        <rect x="8" y="3" width="5" height="5" fill="#fffdf7"/>
        <rect x="7" y="2" width="2" height="2" fill="#ffcd00"/><rect x="12" y="2" width="2" height="2" fill="#ffcd00"/>
      </svg>`,
  iiot: `
      <svg class="skill-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="3" y="2" width="10" height="2" fill="#111"/><rect x="5" y="5" width="6" height="2" fill="#111"/>
        <rect x="5" y="8" width="6" height="6" fill="#111"/>
        <rect x="6" y="9" width="4" height="4" fill="#e93fa4"/>
        <rect x="7" y="10" width="2" height="2" fill="#ffcd00"/>
      </svg>`
};

export const PROJECT_ILLUSTS: Record<string, string> = {
  sensor: `
      <svg viewBox="0 0 24 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="5" y="2" width="2" height="2" fill="#111"/><rect x="3" y="4" width="2" height="2" fill="#111"/>
        <rect x="17" y="2" width="2" height="2" fill="#111"/><rect x="19" y="4" width="2" height="2" fill="#111"/>
        <rect x="11" y="2" width="2" height="4" fill="#111"/><rect x="11" y="1" width="2" height="2" fill="#ffcd00"/>
        <rect x="9" y="6" width="6" height="2" fill="#fffdf7"/>
        <rect x="6" y="8" width="12" height="7" fill="#111"/>
        <rect x="7" y="9" width="10" height="5" fill="#ffcd00"/>
        <rect x="8" y="10" width="2" height="2" fill="#e93fa4"/>
        <rect x="11" y="10" width="5" height="3" fill="#fffdf7"/>
      </svg>`,
  battery: `
      <svg viewBox="0 0 24 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="10" y="1" width="4" height="2" fill="#111"/><rect x="11" y="1" width="2" height="1" fill="#fffdf7"/>
        <rect x="8" y="3" width="8" height="12" fill="#111"/><rect x="9" y="4" width="6" height="10" fill="#4f6fd8"/>
        <rect x="11" y="5" width="3" height="2" fill="#ffcd00"/><rect x="10" y="7" width="4" height="2" fill="#ffcd00"/>
        <rect x="11" y="9" width="2" height="3" fill="#ffcd00"/>
        <rect x="2" y="9" width="5" height="5" fill="#1a317d"/><rect x="3" y="10" width="3" height="3" fill="#ffcd00"/>
        <rect x="17" y="4" width="5" height="5" fill="#b99aff"/><rect x="17" y="10" width="5" height="4" fill="#4f6fd8"/>
      </svg>`,
  visiongame: `
      <svg viewBox="0 0 24 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="2" y="2" width="14" height="10" fill="#111"/><rect x="3" y="3" width="12" height="8" fill="#fffdf7"/>
        <rect x="4" y="4" width="10" height="6" fill="#f688c7"/><rect x="7" y="5" width="4" height="4" fill="#1a317d"/>
        <rect x="8" y="6" width="2" height="2" fill="#fffdf7"/>
        <rect x="13" y="7" width="9" height="7" fill="#111"/><rect x="14" y="8" width="7" height="5" fill="#e93fa4"/>
        <rect x="16" y="9" width="3" height="3" fill="#1a317d"/><rect x="17" y="10" width="1" height="1" fill="#fffdf7"/>
      </svg>`,
  pid: `
      <svg viewBox="0 0 24 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="3" y="2" width="7" height="12" fill="#111"/><rect x="4" y="3" width="5" height="10" fill="#fffdf7"/>
        <rect x="4" y="7" width="5" height="6" fill="#4f6fd8"/>
        <rect x="10" y="9" width="6" height="2" fill="#111"/><rect x="14" y="4" width="2" height="7" fill="#111"/>
        <rect x="16" y="4" width="5" height="2" fill="#111"/><rect x="13" y="3" width="4" height="4" fill="#ffcd00"/>
      </svg>`,
  pcbvision: `
      <svg viewBox="0 0 24 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="3" y="4" width="18" height="10" fill="#111"/><rect x="4" y="5" width="16" height="8" fill="#ffcd00"/>
        <rect x="6" y="7" width="4" height="4" fill="#1a317d"/>
        <rect x="13" y="6" width="5" height="5" fill="#fffdf7"/><rect x="15" y="8" width="2" height="2" fill="#4f6fd8"/>
      </svg>`,
  telemetry: `
      <svg viewBox="0 0 24 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="3" y="3" width="18" height="10" fill="#111"/><rect x="4" y="4" width="16" height="8" fill="#b99aff"/>
        <rect x="5" y="9" width="3" height="2" fill="#111"/><rect x="8" y="7" width="3" height="2" fill="#111"/>
        <rect x="11" y="8" width="3" height="2" fill="#111"/><rect x="14" y="5" width="4" height="2" fill="#ffcd00"/>
      </svg>`
};

export function getSkillIcon(name: string): string {
  return SKILL_ICONS[name] ?? SKILL_ICONS.plc;
}

export function getProjectIllustration(name: string): string {
  return PROJECT_ILLUSTS[name] ?? PROJECT_ILLUSTS.sensor;
}
