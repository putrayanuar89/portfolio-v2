import {
  getProjectIllustration,
  getSkillIcon
} from '@/lib/icons';
import { getToolAbbr, getToolLogo } from '@/lib/toolLogos';

/**
 * Renders the raw pixel-art SVG inside a `display: contents` wrapper so the
 * SVG behaves like a direct child of its flex/grid parent (matching the
 * original injected markup).
 */
function RawSvg({ html }: { html: string }) {
  return <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function SkillIcon({ name }: { name: string }) {
  return <RawSvg html={getSkillIcon(name)} />;
}

export function ProjectIllustration({ name }: { name: string }) {
  return <RawSvg html={getProjectIllustration(name)} />;
}

export function ToolLogo({
  name,
  className = 'tool-logo'
}: {
  name: string;
  className?: string;
}) {
  const src = getToolLogo(name);

  if (!src) {
    return (
      <span
        className={`${className} tool-logo-fallback`}
        title={name}
        aria-label={name}
      >
        {getToolAbbr(name)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src={src} alt={name} title={name} loading="lazy" />
  );
}


