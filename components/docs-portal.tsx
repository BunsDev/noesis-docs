import Link from 'next/link';
import { Icon } from '@/components/icon';
import type { IconName } from '@/components/icon-data';
import { docsManifest, docsSections, getStabilityLabel } from '@/lib/docs-manifest';
import { fallbackSectionIcon, sectionIcons } from '@/lib/section-icons';
import { DecisionSeal } from './decision-seal';
import styles from './docs-portal.module.css';

const journey: Array<{
  step: string;
  title: string;
  description: string;
  command: string;
  href: string;
  icon: IconName;
}> = [
  {
    step: '01',
    title: 'Build',
    description:
      'Install the toolchain, then build the native CLI, the SDK addon, and the workbench assets in one checkout.',
    command: 'npm run build',
    href: '/docs/guide/install',
    icon: 'check-circle-duotone',
  },
  {
    step: '02',
    title: 'Decide',
    description:
      'Open the workbench on loopback, pick Patch review, and grant one assessment to get a passing receipt.',
    command: 'npm start',
    href: '/docs/guide/getting-started',
    icon: 'play-circle-duotone',
  },
  {
    step: '03',
    title: 'Fork',
    description:
      'Change one fact, allow one new run, and read exactly which beliefs and checks moved. The parent stays intact.',
    command: 'noesis fork',
    href: '/docs/guide/first-decision',
    icon: 'git-fork-duotone',
  },
  {
    step: '04',
    title: 'Verify',
    description:
      "Replay a saved record's plan, module, and checks, from the ledger or from an exported file.",
    command: 'noesis verify',
    href: '/docs/cli/verify',
    icon: 'seal-check-duotone',
  },
];

export function DocsPortal() {
  return (
    <div className={styles.portal} data-docs-portal>
      <section className={`${styles.hero} not-prose`} aria-labelledby="docs-portal-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Noesis {docsManifest.version} manual</p>
          <h1 id="docs-portal-title" className={styles.heroTitle}>
            From rule to <em>receipt.</em>
          </h1>
          <p className={styles.heroLead}>
            Start with one recorded decision, then move outward into the language, the native
            CLI, the workbench, and the runtime, SDK, and loopback API contracts behind them.
          </p>
          <div className={styles.heroActions}>
            <Link href="/docs/guide/getting-started" className={styles.primaryAction}>
              Record a first decision
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href="/docs/guide/scope-and-trust" className={styles.secondaryAction}>
              Understand the boundary
            </Link>
          </div>
        </div>

        <DecisionSeal className={styles.seal} />

        <div className={styles.sealRule}>
          <span className={styles.sealMark} aria-hidden="true" />
          <span className={styles.sealLine} aria-hidden="true" />
          <ul className={styles.hallmarks} aria-label="Documentation scope">
            <li>
              <strong>{docsSections.length}</strong> sections
            </li>
            <li>
              <strong>noesis/0.1</strong> record format
            </li>
            <li>
              <strong>0</strong> Wasm imports
            </li>
          </ul>
        </div>
      </section>

      <section className={`${styles.section} not-prose`} aria-labelledby="first-decision-path">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>First-decision path</p>
            <h2 id="first-decision-path">Four moves from build to verification</h2>
          </div>
          <p>
            The primary journey stays narrow. The SDK, the HTTP contract, and optional model
            proposals only appear after the first useful loop is complete.
          </p>
        </div>

        <div className={styles.journeyGrid}>
          {journey.map((item) => (
            <Link key={item.step} href={item.href} className={styles.journeyCard}>
              <div className={styles.journeyTopline}>
                <span className={styles.step}>{item.step}</span>
                <Icon name={item.icon} size={20} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <code>{item.command}</code>
              <span className={styles.cardLink}>
                Open guide <Icon name="arrow-up-right" size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${styles.section} not-prose`} aria-labelledby="contract-map">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>Contract map</p>
            <h2 id="contract-map">Choose the surface you need</h2>
          </div>
          <p>
            Every section declares its stability and names the path in the Noesis repository
            that owns the underlying facts.
          </p>
        </div>

        <div className={styles.catalogGrid}>
          {docsSections.map((section) => (
            <Link
              key={section.slug}
              href={`/docs/${section.slug}`}
              className={styles.catalogCard}
              data-stability={section.stability}
            >
              <div className={styles.catalogTopline}>
                <span className={styles.catalogIcon}>
                  <Icon name={sectionIcons[section.slug] ?? fallbackSectionIcon} size={20} />
                </span>
                <span className={styles.status}>{getStabilityLabel(section.stability)}</span>
              </div>
              <h3>{section.title}</h3>
              <p>{section.searchDescription}</p>
              <span className={styles.source}>Source · {section.sourcePath}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${styles.releasePanel} not-prose`} aria-labelledby="qualification-evidence">
        <span className={styles.releaseIcon} aria-hidden="true">
          <Icon name="seal-check-duotone" size={28} />
        </span>
        <div>
          <p className={styles.eyebrow}>Qualification evidence</p>
          <h2 id="qualification-evidence">The manual follows the source, not the other way round.</h2>
          <p>
            Pages are written against the {docsManifest.version} sources and the built CLI. The
            project&apos;s own test, differential, and browser evidence is summarized on one
            page, with its limits stated.
          </p>
        </div>
        <div className={styles.releaseLinks}>
          <Link href="/docs/reference/qualification">Read the qualification notes</Link>
          <a href="/llms.txt">Open the agent index</a>
          <a href="/llms-full.txt">Export the full text</a>
        </div>
      </section>
    </div>
  );
}
