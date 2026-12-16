import type { IconName } from '@/components/icon-data';

// Phosphor icon for each docs section, shared by the portal catalog and the
// collapsed section rail so a section reads the same everywhere.
export const sectionIcons: Record<string, IconName> = {
  guide: 'compass-duotone',
  language: 'brackets-curly-duotone',
  cli: 'terminal-window-duotone',
  workbench: 'app-window-duotone',
  editor: 'sidebar-simple-duotone',
  projects: 'scales-duotone',
  runtime: 'cpu-duotone',
  sdk: 'package-duotone',
  api: 'plugs-connected-duotone',
  reference: 'book-open-text-duotone',
  optional: 'flask-duotone',
};

export const fallbackSectionIcon: IconName = 'file-text-duotone';
