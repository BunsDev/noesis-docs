import type { ReactNode } from 'react';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/app/layout.config';
import s from './home.module.css';

// The landing page uses the same type system as the docs: EB Garamond for
// headings and the editorial line, Inter for body text, both loaded in the
// root layout. See --home-display in home.module.css.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={s.shell}
      style={{
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        background: 'var(--color-fd-background)',
      }}
    >
      <HomeLayout {...baseOptions}>{children}</HomeLayout>
    </div>
  );
}
