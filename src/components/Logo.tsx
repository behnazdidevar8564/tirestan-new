import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={`logo ${compact ? "logo-compact" : ""}`} aria-label="تایرستان، صفحه اصلی">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="52" height="52">
          <defs>
            <radialGradient id="logoRim" cx="45%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="60%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#7b8794" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="29" fill="#121212" />
          <circle cx="32" cy="32" r="29" fill="none" stroke="#2b2b2b" strokeWidth="4" strokeDasharray="5 3" />
          <circle cx="32" cy="32" r="22" fill="#1f1f1f" />
          <circle cx="32" cy="32" r="17" fill="url(#logoRim)" />
          <circle cx="32" cy="32" r="6" fill="#e11d2e" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={i}
              x="31"
              y="15"
              width="2"
              height="11"
              rx="1"
              fill="#64748b"
              transform={`rotate(${i * 45} 32 32)`}
            />
          ))}
        </svg>
      </span>
      <span className="logo-type">
        <b>تایرستان</b>
        <small>فروشگاه تخصصی لاستیک و رینگ</small>
      </span>
    </Link>
  );
}
