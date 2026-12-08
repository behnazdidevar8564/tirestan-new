import { Icon } from "@/components/Icon";
import { TireArt } from "@/components/TireArt";
import type { Landing } from "@/data/landings";

const themes: Record<
  Landing["art"],
  { bg: string; ring: string; label: string; badge: string; icon: "snow" | "road" | "mountain" | "leaf" | "wrench" | "shield" }
> = {
  guide: {
    bg: "from-[#7a0a12] via-[#a51922] to-[#4b0206]",
    ring: "bg-white/10",
    label: "راهنمای انتخاب",
    badge: "bg-white text-brand",
    icon: "road",
  },
  winter: {
    bg: "from-[#1e3a5f] via-[#2d5f8a] to-[#0f2438]",
    ring: "bg-white/10",
    label: "فصل سرد",
    badge: "bg-white text-[#1e3a5f]",
    icon: "snow",
  },
  offroad: {
    bg: "from-[#4a3a1d] via-[#7a5a28] to-[#241b0d]",
    ring: "bg-white/10",
    label: "خارج جاده",
    badge: "bg-white text-[#6b4e1f]",
    icon: "mountain",
  },
  iran: {
    bg: "from-[#123b2a] via-[#1f6b45] to-[#0a2118]",
    ring: "bg-white/10",
    label: "تولید داخلی",
    badge: "bg-white text-[#1f6b45]",
    icon: "shield",
  },
  service: {
    bg: "from-[#26303f] via-[#3f5068] to-[#141b25]",
    ring: "bg-white/10",
    label: "خدمات تخصصی",
    badge: "bg-white text-[#26303f]",
    icon: "wrench",
  },
  brand: {
    bg: "from-[#3b0b0f] via-[#7a0a12] to-[#1e0507]",
    ring: "bg-white/10",
    label: "برند منتخب",
    badge: "bg-white text-brand",
    icon: "shield",
  },
};

export function LandingArt({ landing }: { landing: Landing }) {
  const theme = themes[landing.art];
  const accent = landing.accent || "#ef4444";

  return (
    <div
      className={`relative isolate flex min-h-[380px] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br ${theme.bg} p-8 shadow-2xl shadow-brand/20`}
    >
      <div className={`absolute -right-16 -top-16 h-56 w-56 rounded-full ${theme.ring} blur-2xl`} />
      <div className={`absolute -bottom-24 -left-20 h-72 w-72 rounded-full ${theme.ring} blur-3xl`} />

      {landing.art === "winter" && (
        <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="320" cy="70" r="38" fill="white" opacity=".35" />
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={(i * 73) % 400} cy={(i * 41) % 360} r={2 + (i % 3)} fill="white" opacity=".6" />
          ))}
        </svg>
      )}

      {landing.art === "offroad" && (
        <svg className="absolute inset-x-0 bottom-0 h-40 w-full opacity-25" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 150 70 70l55 45 65-85 75 90 60-55 75 85v60H0z" fill="white" />
        </svg>
      )}

      {landing.art === "guide" && (
        <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 400 400" aria-hidden="true">
          <path d="M200 0v400M0 200h400" stroke="white" strokeWidth="1" strokeDasharray="8 10" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 8" />
        </svg>
      )}

      <div className="relative z-10 w-full">
        <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold shadow-sm ${theme.badge}`}>
          <Icon name="verified" size={14} />
          {theme.label}
        </span>
        <TireArt variant="angle" accent={accent} className="mx-auto mt-2 w-[300px] max-w-full drop-shadow-[0_30px_45px_rgba(0,0,0,0.45)]" />
        <div className="mx-auto mt-1 flex max-w-xs items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-center text-[11px] font-semibold text-white backdrop-blur">
          <Icon name="shield" size={16} />
          ضمانت اصالت و تاریخ تولید معتبر
        </div>
      </div>
    </div>
  );
}
