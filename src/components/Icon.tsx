import type { SVGProps } from "react";

type IconName =
  | "car"
  | "suv"
  | "truck"
  | "factory"
  | "gear"
  | "wheel"
  | "tractor"
  | "chain"
  | "shield"
  | "verified"
  | "wrench"
  | "bolt"
  | "headset"
  | "return"
  | "search"
  | "cart"
  | "user"
  | "menu"
  | "close"
  | "chevron"
  | "star"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "calendar"
  | "gauge"
  | "align"
  | "arrow"
  | "check"
  | "filter"
  | "sort"
  | "trash"
  | "plus"
  | "minus"
  | "play"
  | "instagram"
  | "telegram"
  | "whatsapp";

const paths: Record<IconName, React.ReactNode> = {
  car: (
    <>
      <path d="M3 13.5 5 8a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 8l2 5.5" />
      <path d="M3 13.5h18V18a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-.5H6.5V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="M6 16h.5M17.5 16h.5M5.5 11h13" />
    </>
  ),
  suv: (
    <>
      <path d="M3 14V9.5A2 2 0 0 1 5 7.5h8.2l3.3-2h2.8a2 2 0 0 1 1.7 1l1.5 3.8" />
      <path d="M3 14h18v4a1 1 0 0 1-1 1h-1.6a1 1 0 0 1-1-1v-.6H6.6v.6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="M5 11h12M6.5 16h.4M17 16h.4" />
    </>
  ),
  truck: (
    <>
      <path d="M3 7h10v9H3zM13 10h4.5l3 3v3H13z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
      <path d="M5.5 18H15M13 12h4" />
    </>
  ),
  factory: (
    <>
      <path d="M4 20V10l5 3V10l5 3V6l6 4v10z" />
      <path d="M7 17h2M12 17h2M17 17h2" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9 18 18M18 6l-2.1 2.1M8.1 15.9 6 18" />
    </>
  ),
  wheel: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3v5.8M12 15.2V21M3 12h5.8M15.2 12H21" />
    </>
  ),
  tractor: (
    <>
      <circle cx="8" cy="16" r="4" />
      <circle cx="18" cy="17" r="2.4" />
      <path d="M5 12V8h5l2 4h4l1.5-2H20v4M8 8l-1 4" />
    </>
  ),
  chain: (
    <>
      <rect x="3" y="9" width="8" height="6" rx="3" transform="rotate(-30 7 12)" />
      <rect x="13" y="9" width="8" height="6" rx="3" transform="rotate(-30 17 12)" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5c0 4.5 3 8 7.5 10 4.5-2 7.5-5.5 7.5-10V6z" />
      <path d="m8.5 11.8 2.3 2.2 4.7-4.5" />
    </>
  ),
  verified: (
    <>
      <path d="m12 3 2.2 2.1 3 .4.4 3L20 12l-2.4 3.5-.4 3-3 .4L12 21l-2.2-2.1-3-.4-.4-3L4 12l2.4-3.5.4-3 3-.4z" />
      <path d="m8.8 12 2.1 2.1 4.3-4.3" />
    </>
  ),
  wrench: (
    <>
      <path d="M14.7 6.3a4.5 4.5 0 0 0-5.9 5.9L4 17l3 3 4.8-4.8a4.5 4.5 0 0 0 5.9-5.9l-2.6 2.6-2.5-2.5z" />
    </>
  ),
  bolt: <path d="M13 2 5 13h5l-1 9 8-11h-5z" />,
  headset: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="13" width="4" height="6" rx="2" />
      <rect x="17" y="13" width="4" height="6" rx="2" />
      <path d="M19 19v1a2 2 0 0 1-2 2h-3" />
    </>
  ),
  return: (
    <>
      <path d="M4 11a8 8 0 1 1 2.3 6.3" />
      <path d="M4 5v6h6" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 4.5 4.5" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L20.5 8H6" />
      <circle cx="9.5" cy="19.5" r="1.3" />
      <circle cx="17.5" cy="19.5" r="1.3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  phone: <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6 8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 18a8 8 0 1 1 16 0" />
      <path d="m12 14 4-4" />
      <circle cx="12" cy="15" r="1.2" />
    </>
  ),
  align: (
    <>
      <path d="M4 6h16M4 18h16" />
      <path d="M9 10v4M15 10v4" />
    </>
  ),
  arrow: <path d="M19 12H5m6-6-6 6 6 6" />,
  check: <path d="m5 12.5 4.2 4.2L19 7" />,
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  sort: <path d="M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3" />,
  trash: (
    <>
      <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" />
      <path d="M10 11v5M14 11v5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  play: <path d="M9 6.5v11l9-5.5z" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8h.01" />
    </>
  ),
  telegram: <path d="m21 4-3 16-6-4.5L9 19l-1-5.5L20 6l-9.5 7.2" />,
  whatsapp: (
    <>
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.2A8 8 0 1 1 20 11.5z" />
      <path d="M9 8.5c2 4 3.5 5.2 6.2 6.3l1.2-1.8 1.6 1.6c-.5 1.4-1.6 2-2.8 1.8-3.3-.5-5.6-2.8-6.6-5.6-.3-1 .1-1.9 1-2.3z" />
    </>
  ),
};

export function Icon({
  name,
  size = 24,
  ...props
}: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export type { IconName };
