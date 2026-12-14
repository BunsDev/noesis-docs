import rawManifest from '@/docs/site-manifest.json';

export type DocsStability = 'stable' | 'preview' | 'experimental' | 'historical';

export interface DocsSection {
  slug: string;
  title: string;
  description: string;
  searchDescription: string;
  stability: DocsStability;
  /** Path in the Noesis repository that owns this section's facts. */
  sourcePath: string;
}

interface DocsManifest {
  schemaVersion: number;
  product: string;
  version: string;
  scope: string;
  sourceRepo: string;
  sections: DocsSection[];
}

export const docsManifest = rawManifest as DocsManifest;
export const docsSections = docsManifest.sections;

export function getDocsSection(slug?: string): DocsSection | undefined {
  if (!slug) return undefined;
  return docsSections.find((section) => section.slug === slug);
}

export function getStabilityLabel(stability: DocsStability): string {
  switch (stability) {
    case 'stable':
      return 'Stable';
    case 'preview':
      return 'Preview';
    case 'experimental':
      return 'Experimental';
    case 'historical':
      return 'Historical';
  }
}

/** Link to a path in the Noesis repository at its main branch. */
export function sourceUrl(path: string): string {
  const kind = /\.[a-z0-9]+$/i.test(path) ? 'blob' : 'tree';
  return `https://github.com/${docsManifest.sourceRepo}/${kind}/main/${path}`;
}
