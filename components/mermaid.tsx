'use client';

import { useEffect, useId, useState } from 'react';

// Diagrams are written as ```mermaid blocks in MDX and drawn in the browser.
// The library is loaded only on pages that have one, and the drawing follows
// the site's light or dark theme.
function useIsDark(): boolean {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.classList.contains('dark'));
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  return dark;
}

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const dark = useIsDark();
  const [svg, setSvg] = useState('');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    void (async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          fontFamily: 'inherit',
          theme: 'base',
          themeVariables: dark
            ? {
                darkMode: true,
                background: '#0d0d0d',
                primaryColor: '#1c1b24',
                primaryTextColor: '#f2eee6',
                primaryBorderColor: '#6f66a0',
                lineColor: '#8f8a83',
                secondaryColor: '#17171a',
                tertiaryColor: '#131315',
                clusterBkg: '#131315',
                clusterBorder: '#2c2c2c',
                edgeLabelBackground: '#0d0d0d',
                actorBkg: '#1c1b24',
                actorBorder: '#6f66a0',
                signalColor: '#b6b0a6',
                signalTextColor: '#e9e4da',
                noteBkgColor: '#1c1b24',
                noteTextColor: '#f2eee6',
              }
            : {
                darkMode: false,
                background: '#ffffff',
                primaryColor: '#f1effa',
                primaryTextColor: '#1d1b26',
                primaryBorderColor: '#8a7fc4',
                lineColor: '#6f6a75',
                secondaryColor: '#f7f6fb',
                tertiaryColor: '#fbfaf8',
                clusterBkg: '#fbfaf8',
                clusterBorder: '#dcd8e6',
                edgeLabelBackground: '#ffffff',
                actorBkg: '#f1effa',
                actorBorder: '#8a7fc4',
                signalColor: '#4b4752',
                signalTextColor: '#1d1b26',
                noteBkgColor: '#f1effa',
                noteTextColor: '#1d1b26',
              },
        });
        const result = await mermaid.render(`diagram-${id}-${dark ? 'd' : 'l'}`, chart);
        if (current) setSvg(result.svg);
      } catch {
        if (current) setFailed(true);
      }
    })();
    return () => {
      current = false;
    };
  }, [chart, dark, id]);

  // Until the drawing is ready, and if it cannot be drawn, the source stays readable.
  if (!svg || failed) {
    return (
      <pre className="noesis-diagram-source">
        <code>{chart}</code>
      </pre>
    );
  }
  return (
    <div
      className="noesis-diagram"
      role="img"
      aria-label="Diagram"
      // The markup is produced by Mermaid from this page's own source, in strict mode.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
