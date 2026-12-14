import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Icon } from '@/components/icon';
import { NoesisMark } from '@/components/noesis-mark';
import { docsManifest } from '@/lib/docs-manifest';

export const REPO_URL = `https://github.com/${docsManifest.sourceRepo}`;

export const baseOptions: BaseLayoutProps = {
  themeSwitch: {
    enabled: true,
  },
  nav: {
    title: (
      <span className="noesis-docs-brand">
        <NoesisMark className="noesis-docs-brand-logo" />
        <span className="noesis-docs-brand-product">Noesis</span>
        <span className="noesis-docs-brand-label">Docs</span>
      </span>
    ),
  },
  links: [
    {
      text: 'Home',
      url: '/',
      active: 'url',
    },
    {
      text: 'Docs',
      url: '/docs',
    },
    {
      type: 'icon',
      text: 'GitHub',
      label: 'GitHub',
      url: REPO_URL,
      icon: <Icon name="github-logo-duotone" size={18} />,
      secondary: true,
      external: true,
    },
  ],
};
