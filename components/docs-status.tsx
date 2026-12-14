import { Icon } from '@/components/icon';
import type { IconName } from '@/components/icon-data';
import {
  getDocsSection,
  getStabilityLabel,
  sourceUrl,
  type DocsStability,
} from '@/lib/docs-manifest';

interface DocsStatusProps {
  sectionSlug?: string;
}

const stabilityIcons: Record<DocsStability, IconName> = {
  stable: 'seal-check-duotone',
  preview: 'clock-countdown-duotone',
  experimental: 'flask-duotone',
  historical: 'archive-duotone',
};

/** Hallmark row: the section's stability and the source path that owns its facts. */
export function DocsStatus({ sectionSlug }: DocsStatusProps) {
  const section = getDocsSection(sectionSlug);
  if (!section) return null;

  return (
    <div className="noesis-docs-status not-prose" data-docs-stability={section.stability}>
      <span className="noesis-docs-status-badge">
        <Icon name={stabilityIcons[section.stability]} size={14} />
        {getStabilityLabel(section.stability)}
      </span>
      <a
        href={sourceUrl(section.sourcePath)}
        target="_blank"
        rel="noreferrer noopener"
        className="noesis-docs-status-source"
      >
        <span className="noesis-docs-status-label">Source</span>
        {section.sourcePath}
        <Icon name="arrow-up-right" size={12} />
      </a>
    </div>
  );
}
