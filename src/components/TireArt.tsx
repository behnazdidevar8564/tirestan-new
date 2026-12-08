type TireVariant = "front" | "angle" | "suv" | "sport" | "truck";

const variantSpec: Record<
  TireVariant,
  { outer: number; rim: number; spokes: number; blocks: number; rimTone: "silver" | "dark" | "gold" }
> = {
  front: { outer: 148, rim: 88, spokes: 12, blocks: 30, rimTone: "silver" },
  angle: { outer: 150, rim: 94, spokes: 10, blocks: 34, rimTone: "dark" },
  sport: { outer: 147, rim: 104, spokes: 10, blocks: 26, rimTone: "dark" },
  suv: { outer: 150, rim: 84, spokes: 6, blocks: 22, rimTone: "silver" },
  truck: { outer: 151, rim: 76, spokes: 8, blocks: 18, rimTone: "silver" },
};

export function TireArt({
  variant = "front",
  className = "",
  accent = "#ef4444",
}: {
  variant?: TireVariant;
  className?: string;
  accent?: string;
}) {
  const spec = variantSpec[variant];
  const c = 170;
  const rimGrad =
    spec.rimTone === "dark"
      ? ["#64748b", "#1e293b", "#94a3b8"]
      : spec.rimTone === "gold"
        ? ["#fcd34d", "#b45309", "#fde68a"]
        : ["#f8faff", "#94a3b8", "#e2e8f0"];

  const spokes = Array.from({ length: spec.spokes }, (_, i) => {
    const angle = (360 / spec.spokes) * i;
    return (
      <g key={i} transform={`rotate(${angle} ${c} ${c})`}>
        <path
          d={`M${c - 7} ${c - 26} L${c - 13} ${c - spec.rim + 6} L${c - 2} ${c - spec.rim + 3} L${c + 4} ${c - 30} Z`}
          fill={`url(#rimFace)`}
          stroke="rgba(43,40,30,.35)"
          strokeWidth="1"
        />
      </g>
    );
  });

  const blocks = Array.from({ length: spec.blocks }, (_, i) => (
    <rect
      key={i}
      x={c - 6.5}
      y={c - spec.outer + 3}
      width="13"
      height={variant === "truck" ? 22 : 17}
      rx="3"
      fill="#0a0a0a"
      stroke="#2f2f2f"
      strokeWidth="1"
      transform={`rotate(${(360 / spec.blocks) * i} ${c} ${c})`}
    />
  ));

  return (
    <svg
      viewBox="0 0 340 340"
      className={className}
      role="img"
      aria-label="تصویر لاستیک"
      style={{ overflow: "hidden" }}
    >
      <defs>
        <radialGradient id={`tire-${variant}`} cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#3a3a3a" />
          <stop offset="45%" stopColor="#1c1c1c" />
          <stop offset="100%" stopColor="#060606" />
        </radialGradient>
        <linearGradient id="rimFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={rimGrad[0]} />
          <stop offset="55%" stopColor={rimGrad[2]} />
          <stop offset="100%" stopColor={rimGrad[1]} />
        </linearGradient>
        <radialGradient id="rimWell" cx="45%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0b1120" />
        </radialGradient>
        <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,.28)" />
          <stop offset="45%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      <ellipse cx={c} cy={c + spec.outer - 4} rx={spec.outer * 0.86} ry="14" fill="rgba(43,40,30,.14)" />

      <g transform={variant === "angle" ? "rotate(-14 170 170)" : undefined}>
        <circle cx={c} cy={c} r={spec.outer} fill={`url(#tire-${variant})`} />
        <circle cx={c} cy={c} r={spec.outer - 10} fill="none" stroke="#0a0a0a" strokeWidth="6" />
        {blocks}
        <circle cx={c} cy={c} r={spec.outer - 1} fill="none" stroke="#1a1a1a" strokeWidth="4" />
        <circle cx={c} cy={c} r={spec.outer - 22} fill="#0b0b0b" />
        <circle cx={c} cy={c} r={spec.outer - 24} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="2" />
        <circle cx={c} cy={c} r={spec.outer - 38} fill="none" stroke="rgba(255,255,255,.05)" strokeWidth="10" />
        <circle cx={c} cy={c} r={spec.rim + 10} fill="#050505" />
        <circle cx={c} cy={c} r={spec.rim + 3} fill="none" stroke="rgba(255,255,255,.10)" strokeWidth="3" />

        <circle cx={c} cy={c} r={spec.rim} fill="url(#rimWell)" stroke="#0b1c30" strokeWidth="2" />
        {spokes}
        <circle cx={c} cy={c} r={spec.rim - 2} fill="none" stroke="url(#rimFace)" strokeWidth="4" />
        <circle cx={c} cy={c} r="30" fill="url(#rimFace)" stroke="rgba(43,40,30,.4)" strokeWidth="1.5" />
        <circle cx={c} cy={c} r="12" fill={spec.rimTone === "dark" ? accent : "#1e293b"} opacity="0.9" />
        {spec.rimTone === "dark" && (
          <circle cx={c} cy={c} r={spec.rim - 12} fill="none" stroke={accent} strokeWidth="2" opacity=".55" />
        )}
        {Array.from({ length: 5 }, (_, i) => (
          <circle
            key={i}
            cx={c + Math.cos(((360 / 5) * i - 90) * (Math.PI / 180)) * 21}
            cy={c + Math.sin(((360 / 5) * i - 90) * (Math.PI / 180)) * 21}
            r="3.4"
            fill="#0b1c30"
            opacity=".7"
          />
        ))}
      </g>

      <ellipse
        cx={c}
        cy={c}
        rx={spec.outer - 8}
        ry={spec.outer - 8}
        fill="url(#gloss)"
        transform={variant === "angle" ? "rotate(-14 170 170)" : undefined}
        pointerEvents="none"
      />
    </svg>
  );
}
