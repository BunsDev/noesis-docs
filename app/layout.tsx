import type { Metadata } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import './globals.css';
import './docs-facelift.css';
import './docs-sidebar.css';
import './docs-components.css';
import './fonts/extended.css';

// The type system shared with the OpenCoven docs: Inter for reading, EB
// Garamond for display, and JetBrains Mono for code. The Latin faces are
// preloaded; the fallback stacks load other scripts on demand. All fonts are
// bundled, so the site builds and renders with no network.
// next/font needs literal option values, so the Latin unicode range is repeated.
const inter = localFont({
  src: './fonts/inter-normal-latin.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-inter',
  fallback: ['Noesis Inter Extended', 'Noesis Inter Fallback'],
  declarations: [
    {
      prop: 'unicode-range',
      value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

const display = localFont({
  src: [
    { path: './fonts/eb-garamond-normal-latin.woff2', weight: '400 800', style: 'normal' },
    { path: './fonts/eb-garamond-italic-latin.woff2', weight: '400 800', style: 'italic' },
  ],
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-eb-garamond',
  fallback: ['Noesis Display Extended', 'Noesis Display Fallback'],
  declarations: [
    {
      prop: 'unicode-range',
      value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

const mono = localFont({
  src: './fonts/jetbrains-mono-normal-latin.woff2',
  weight: '100 800',
  style: 'normal',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-jetbrains-mono',
  fallback: ['Noesis Mono Extended', 'Noesis Mono Fallback'],
  declarations: [
    {
      prop: 'unicode-range',
      value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
const DESCRIPTION = 'A local language and workbench for bounded decisions.';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Noesis Docs',
    template: '%s | Noesis Docs',
  },
  description: DESCRIPTION,
  keywords: 'Noesis, bounded decisions, typed rules, WebAssembly checks, receipts, local workbench',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    title: 'Noesis Documentation',
    description: DESCRIPTION,
    siteName: 'Noesis Docs',
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.className} ${inter.variable} ${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <RootProvider
          theme={{ defaultTheme: 'dark' }}
          search={{
            options: {
              links: [
                ['Getting started', '/docs/guide/getting-started'],
                ['Language', '/docs/language'],
                ['CLI Reference', '/docs/cli'],
              ],
            },
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
