import { docs } from '@/.source/server';
import { loader } from 'fumadocs-core/source';
import { icons } from 'lucide-react';
import { createElement } from 'react';

const lucideIcons = {
  LuCompass: icons.Compass,
  LuBraces: icons.Braces,
  LuTerminal: icons.Terminal,
  LuAppWindow: icons.AppWindow,
  LuPanelsTopLeft: icons.PanelsTopLeft,
  LuGitCompare: icons.GitCompare,
  LuCpu: icons.Cpu,
  LuPackage: icons.Package,
  LuNetwork: icons.Network,
  LuBookOpen: icons.BookOpen,
  LuFlaskConical: icons.FlaskConical,
};

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  icon(icon) {
    if (!icon) return;
    if (icon in lucideIcons) return createElement(lucideIcons[icon as keyof typeof lucideIcons]);
  },
});
