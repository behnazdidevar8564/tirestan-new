import Link from "next/link";
import { Icon } from "./Icon";

export function SectionHead({
  kicker,
  title,
  text,
  href,
  linkLabel = "مشاهده همه",
  align = "center",
}: {
  kicker?: string;
  title: string;
  text?: string;
  href?: string;
  linkLabel?: string;
  align?: "center" | "start";
}) {
  return (
    <div className={`section-head section-head-${align}`}>
      <div>
        {kicker && <span className="section-kicker">{kicker}</span>}
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {href && (
        <Link href={href} className="section-link">
          {linkLabel} <Icon name="arrow" size={17} />
        </Link>
      )}
    </div>
  );
}
