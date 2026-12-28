const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  vectorEffect: "non-scaling-stroke",
} as const;

/** A small board: a microcontroller, its pins, and traces running out to parts. */
export function WirePlane() {
  const pins = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <g {...line}>
        <rect x="150" y="95" width="100" height="110" rx="6" />
        <rect x="172" y="117" width="56" height="42" rx="3" />
        {pins.map((i) => (
          <path key={i} d={`M150 ${108 + i * 17}h-12M250 ${108 + i * 17}h12`} />
        ))}
        <path d="M138 108H96V52H52M138 125H72V120H40M138 142H60V188H36M138 159H104V246H60" />
        <path d="M262 108H300V44H352M262 125H330V104H364M262 142H344V176H366M262 176H296V250H340" />
        <path d="M138 193H120V272H200V205M262 193H280V272H200" />
        <circle cx="352" cy="44" r="9" />
        <path d="M340 238v24h22M346 232l12 12M40 108v24M34 108v24M46 176h-20v24h20" />
      </g>
      <g fill="currentColor">
        {[
          [52, 52],
          [96, 108],
          [60, 246],
          [300, 108],
          [364, 104],
          [366, 176],
          [296, 176],
          [200, 272],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />
        ))}
      </g>
    </svg>
  );
}

/** Taken from my rocket landing project: the advantage estimate, computed backwards. */
const CODE = `def compute_gae(rewards, values, dones,
                gamma=0.99, lam=0.95):
    T = len(rewards)
    advantages = np.zeros(T)
    gae = 0.0
    for t in reversed(range(T)):
        nonterminal = 1.0 - dones[t]
        delta = (rewards[t] + gamma
            * values[t + 1] * nonterminal
            - values[t])
        gae = delta + gamma * lam \\
            * nonterminal * gae
        advantages[t] = gae
    return advantages`;

export function CodePlane() {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <g fill="currentColor" fontFamily="var(--font-mono)" fontSize="13">
        {CODE.split("\n").map((row, i) => (
          <text key={i} x="26" y={36 + i * 18.5} xmlSpace="preserve">
            {row}
          </text>
        ))}
      </g>
    </svg>
  );
}

const LAYERS = [4, 6, 6, 3];
const nodes = LAYERS.map((n, l) =>
  Array.from({ length: n }, (_, i) => ({ x: 62 + l * 92, y: 150 + (i - (n - 1) / 2) * 42 })),
);

/** A small policy network: state in, action out. */
export function ThinkPlane() {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <g {...line} strokeWidth={1} opacity={0.55}>
        {nodes
          .slice(1)
          .map((layer, l) =>
            layer.map((b, j) =>
              (nodes[l] ?? []).map((a, i) => (
                <path key={`${l}-${i}-${j}`} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} />
              )),
            ),
          )}
      </g>
      <g fill="var(--card)" stroke="currentColor" strokeWidth="1.8">
        {nodes.flat().map((n) => (
          <circle key={`${n.x}-${n.y}`} cx={n.x} cy={n.y} r="8" />
        ))}
      </g>
      <circle cx={nodes[3]?.[1]?.x} cy={nodes[3]?.[1]?.y} r="8" fill="currentColor" />
    </svg>
  );
}
