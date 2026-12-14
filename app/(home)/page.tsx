import Link from 'next/link';
import { REPO_URL } from '@/app/layout.config';
import { Icon } from '@/components/icon';
import type { IconName } from '@/components/icon-data';
import { CopyButton } from './CopyButton';
import { DecisionSigil } from './DecisionSigil';
import { RevealDismiss } from './RevealDismiss';
import s from './home.module.css';

// One screen, no scroll: the thesis and build command stay in view, and
// detail opens as a panel laid over the page (see .reveal in home.module.css)
// instead of pushing it down. Each reveal is a native <details> sharing one
// name, so only one is open at a time.
const REVEAL_GROUP = 'home-reveal';

type Feature = {
  title: string;
  desc: string;
  href: string;
  tag: string;
};

const features: Feature[] = [
  {
    title: 'Typed rules',
    desc: 'Inputs are integers and booleans. Beliefs, the proposal condition, and every check are boolean expressions, with no loops, calls, strings, or imports.',
    href: '/docs/language',
    tag: 'language',
  },
  {
    title: 'One grant per attempt',
    desc: 'A program can only propose an assessment. The host grants or withholds it for one attempt. A fork inherits nothing, and a denial is recorded.',
    href: '/docs/runtime/statuses',
    tag: 'authority',
  },
  {
    title: 'Sealed checks',
    desc: 'Each check compiles to a straight-line WebAssembly function with no imports, memory, or calls, run under a fuel budget and compared with a reference evaluator.',
    href: '/docs/runtime/sandbox',
    tag: 'sandbox',
  },
  {
    title: 'Receipts that replay',
    desc: 'Attempts and receipts are appended to a local SQLite ledger with linked SHA-256 digests. Verification replays a decision without a model or a worker.',
    href: '/docs/runtime/verification',
    tag: 'record',
  },
];

// The README names macOS and Linux as the supported hosts, and CI runs both.
const platforms: Array<{ label: string; icon: IconName }> = [
  { label: 'macOS', icon: 'apple-logo' },
  { label: 'Linux', icon: 'linux-logo' },
];

function CloseButton() {
  return (
    <button type="button" className={s.revealClose} data-reveal-close aria-label="Close">
      <Icon name="x" size={16} />
    </button>
  );
}

export default function HomePage() {
  const buildCommand = 'npm ci && npm run build && npm start';

  return (
    <div className={s.homeMain}>
      <RevealDismiss />

      <section className={s.stage} aria-labelledby="home-title">
        <span className={s.stageGlow} aria-hidden="true" />
        <div className={s.stageText}>
          <p className={s.heroEyebrow}>A local language for bounded decisions</p>
          <h1 id="home-title" className={s.heroTitle}>
            <span className={s.heroTitleLine}>Write the rule.</span>
            <span className={`${s.heroTitleLine} ${s.heroTitleAccent}`}>
              Keep the receipt<span className={s.recordMark}>.</span>
            </span>
          </h1>
          <p className={s.heroLead}>
            Noesis is a small typed language and a local workbench. Declare a rule, supply a
            report, grant or withhold one assessment, then fork the evidence to see what changed.
          </p>
          <div className={s.heroActions}>
            <Link href="/docs/guide/getting-started" className={s.heroButtonPrimary}>
              Follow a decision <Icon name="arrow-right-bold" size={14} />
            </Link>
            <Link href={REPO_URL} target="_blank" className={s.heroButtonSecondary}>
              <Icon name="github-logo-duotone" size={16} />
              <span className={s.compactLabel}>GitHub</span>
            </Link>
          </div>
          <div className={s.install}>
            <span className={s.installPrompt} aria-hidden="true">$</span>
            <span className={s.installCommand} translate="no">{buildCommand}</span>
            <CopyButton text={buildCommand} />
          </div>

          <div className={s.heroMeta}>
            <p className={s.platforms}>
              <span className={s.platformsLabel}>Runs on</span>
              {platforms.map(({ label, icon }) => (
                <span key={label} className={s.platform}>
                  <Icon name={icon} size={13} />
                  <span className={s.compactLabel}>{label}</span>
                </span>
              ))}
            </p>

            <details data-reveal name={REVEAL_GROUP} className={s.why}>
              <summary className={s.whySummary}>
                What Noesis owns
                <Icon name="plus" size={13} className={s.revealIcon} />
              </summary>
              <div className={`${s.reveal} ${s.whyPanel}`}>
                <CloseButton />
                <p className={s.revealEyebrow}>The boundary around a decision</p>
                <p className={s.whyCopy}>
                  A report supplies the facts and a host supplies permission. Noesis owns what
                  stays fixed between them: the <span>rule</span>, the <span>grant</span>, and
                  the <span>receipt</span>.
                </p>
                <p className={s.revealText}>
                  A pass describes the supplied evidence. It cannot establish that a build
                  occurred or that a source is trustworthy.
                </p>
                <h2 className={s.revealTitle}>Record one decision. Fork the evidence.</h2>
                <p className={s.revealText}>
                  Build the workspace, run the demo, and open the workbench on loopback.
                </p>
                <div className={s.revealLinks}>
                  <Link href="/docs/guide/getting-started" className={s.revealLink}>
                    Read the guide <Icon name="arrow-right-bold" size={13} />
                  </Link>
                  <Link href="/docs/guide/scope-and-trust" className={s.revealLink}>
                    See the trust boundary <Icon name="arrow-right-bold" size={13} />
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </div>

        <div className={s.stageSigil}><DecisionSigil /></div>
      </section>

      <section className={s.band} aria-labelledby="home-band-title">
        <h2 id="home-band-title" className={s.srOnly}>What a Noesis decision is made of</h2>
        {features.map((feature) => (
          <details key={feature.title} data-reveal name={REVEAL_GROUP} className={s.tile}>
            <summary className={s.tileSummary}>
              <span className={s.tileTag}>{feature.tag}</span>
              <span className={s.tileTitle}>{feature.title}</span>
              <Icon name="plus" size={13} className={s.revealIcon} />
            </summary>
            <div className={`${s.reveal} ${s.tilePanel}`}>
              <CloseButton />
              <p className={s.revealEyebrow}>{feature.tag}</p>
              <h3 className={s.revealTitle}>{feature.title}</h3>
              <p className={s.revealText}>{feature.desc}</p>
              <Link href={feature.href} className={s.revealLink}>
                Read the docs <Icon name="arrow-right-bold" size={13} />
              </Link>
            </div>
          </details>
        ))}
      </section>
    </div>
  );
}
