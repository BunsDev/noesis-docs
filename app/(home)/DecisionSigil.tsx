import s from './home.module.css';

/*
 * The Decision Sigil: a circle that is literally the decision path. Each ring
 * is a real stage a request passes through on its way in (outermost first):
 * the program and report, the derived beliefs, the proposal, the host's grant,
 * and the WebAssembly checks. The receipt sits at the centre. The dashed outer
 * circle is the host boundary: nothing inside it runs without a grant.
 *
 * Decorative duplicate of information presented in the docs (Runtime), so it
 * is aria-hidden. All motion is disabled under prefers-reduced-motion.
 */

const CX = 280;
const CY = 280;

// Rings, outermost first. `offset` scatters labels around the top arc.
const RINGS = [
  { r: 208, label: 'program · report', offset: '3%', delay: 0.15 },
  { r: 174, label: 'beliefs', offset: '86%', delay: 0.3 },
  { r: 140, label: 'proposal', offset: '8%', delay: 0.45 },
  { r: 106, label: 'grant', offset: '78%', delay: 0.6 },
  { r: 72, label: 'wasm checks', offset: '2%', delay: 0.75 },
];

// Attempts resting on their orbits: [ring radius, angle in degrees].
const NODES: Array<[number, number]> = [
  [208, 130],
  [174, 305],
  [140, 75],
  [106, 140],
];

function polar(r: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(rad), CY + r * Math.sin(rad)];
}

export function DecisionSigil() {
  return (
    <svg className={s.sigil} viewBox="0 0 560 560" role="presentation" aria-hidden="true">
      <defs>
        {RINGS.map(({ r }) => (
          <path
            key={r}
            id={`sigil-tp-${r}`}
            d={`M ${CX} ${CY - r} a ${r} ${r} 0 1 1 -0.01 0`}
            fill="none"
          />
        ))}
      </defs>

      {/* The boundary: dashed outer circle + cardinal ticks, rotating slowly */}
      <g className={s.sigilBoundary}>
        <circle cx={CX} cy={CY} r={240} className={s.sigilDashed} />
        <line x1={CX} y1={32} x2={CX} y2={48} className={s.sigilTick} />
        <line x1={CX} y1={512} x2={CX} y2={528} className={s.sigilTick} />
        <line x1={32} y1={CY} x2={48} y2={CY} className={s.sigilTick} />
        <line x1={512} y1={CY} x2={528} y2={CY} className={s.sigilTick} />
      </g>

      {/* Stage rings, drawn in from the outside toward the receipt */}
      {RINGS.map(({ r, delay }) => (
        <circle
          key={r}
          cx={CX}
          cy={CY}
          r={r}
          pathLength={1}
          className={s.sigilRing}
          style={{ animationDelay: `${delay}s` }}
        />
      ))}

      {/* Ring labels: mono, knocked out of the ring line beneath them */}
      {RINGS.map(({ r, label, offset }) => (
        <text key={label} className={s.sigilLabel}>
          <textPath href={`#sigil-tp-${r}`} startOffset={offset}>
            {label}
          </textPath>
        </text>
      ))}

      {/* Attempts resting on their orbits */}
      {NODES.map(([r, deg]) => {
        const [x, y] = polar(r, deg);
        return <circle key={`${r}-${deg}`} cx={x} cy={y} r={3.2} className={s.sigilNode} />;
      })}

      {/* The receipt: the one ember-gold mark on the page */}
      <circle cx={CX} cy={CY} r={26} className={s.sigilPulse} />
      <circle cx={CX} cy={CY} r={4.5} className={s.sigilCore} />
      <text x={CX} y={CY + 24} className={s.sigilCenterLabel} textAnchor="middle">
        receipt
      </text>
    </svg>
  );
}
