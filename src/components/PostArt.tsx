import { Icon } from "./Icon";

const tones = {
  road: "linear-gradient(135deg,#c7d6ef,#eef4ff 60%,#dbe6fb)",
  tread: "linear-gradient(135deg,#f2c9c6,#fff1ee 55%,#f6dcd8)",
  offroad: "linear-gradient(135deg,#c8c2b4,#f4efe6 55%,#ded6c6)",
  garage: "linear-gradient(135deg,#c3cbd8,#eef2f8 55%,#d3dbe8)",
  winter: "linear-gradient(135deg,#bed3e9,#f1f8ff 55%,#cfe0f2)",
  wheel: "linear-gradient(135deg,#d7c7e8,#f1f8ff 55%,#e3d7f2)",
};

export function PostArt({ art }: { art: keyof typeof tones }) {
  return (
    <div className="post-art" style={{ background: tones[art] }}>
      <svg viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true" className="post-art-bg">
        {art === "offroad" && (
          <>
            <path d="M0 190 70 120l50 40 60-80 70 80 60-50 90 80v50H0z" fill="rgba(120,110,95,.22)" />
            <path d="M0 210 90 165l70 25 80-35 80 30 80-20v55H0z" fill="rgba(90,80,65,.18)" />
          </>
        )}
        {art === "winter" && (
          <>
            <path d="M0 200 60 160l45 20 55-45 65 45 60-30 70 40 45-25v55H0z" fill="rgba(255,255,255,.65)" />
            <circle cx="320" cy="52" r="26" fill="rgba(255,255,255,.5)" />
          </>
        )}
        {art === "road" && (
          <>
            <path d="M120 220 185 60h30l65 160z" fill="rgba(84,102,132,.18)" />
            <path d="M195 220 198 60h4l4 160z" fill="rgba(255,255,255,.75)" />
          </>
        )}
        {art === "tread" && <circle cx="330" cy="50" r="90" fill="rgba(175,16,26,.08)" />}
        {art === "garage" && <rect x="30" y="30" width="120" height="160" rx="16" fill="rgba(84,102,132,.12)" />}
        {art === "wheel" && <circle cx="70" cy="180" r="80" fill="rgba(120,80,160,.12)" />}
      </svg>
      <svg viewBox="0 0 340 340" className="post-art-tire" aria-hidden="true">
        <circle cx="170" cy="170" r="146" fill="#171717" />
        <circle cx="170" cy="170" r="146" fill="none" stroke="#000" strokeWidth="10" strokeDasharray="14 9" />
        <circle cx="170" cy="170" r="118" fill="#0b0b0b" />
        <circle cx="170" cy="170" r="92" fill="#94a3b8" />
        <circle cx="170" cy="170" r="84" fill="#1e293b" />
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x="167" y="88" width="6" height="42" rx="3" fill="#cbd5e1" transform={`rotate(${i * 36} 170 170)`} />
        ))}
        <circle cx="170" cy="170" r="18" fill="#cbd5e1" />
      </svg>
      <span className="post-art-sheen" />
    </div>
  );
}
