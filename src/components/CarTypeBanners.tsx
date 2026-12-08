import Link from "next/link";
import { Icon } from "./Icon";

const banners = [
  {
    title: "لاستیک خودروی سواری",
    href: "/product-category/passenger-tire",
    icon: "car" as const,
    caption: "شهری، اسپرت و کم‌صدا",
  },
  {
    title: "لاستیک شاسی‌بلند",
    href: "/product-category/suv-tire",
    icon: "suv" as const,
    caption: "چهارفصل و آفرود",
  },
  {
    title: "لاستیک کامیون و باری",
    href: "/product-category/tbr",
    icon: "truck" as const,
    caption: "تحمل بار و دوام بالا",
  },
];

export function CarTypeBanners() {
  return (
    <section className="car-type-section">
      <div className="container car-type-grid">
        {banners.map((banner) => (
          <Link href={banner.href} key={banner.title} className="car-type-card">
            <div className="car-type-text">
              <h3>{banner.title}</h3>
              <span>{banner.caption}</span>
              <b className="car-type-btn">مشاهده</b>
            </div>
            <Icon name={banner.icon} size={150} className="car-type-icon" />
          </Link>
        ))}
      </div>
    </section>
  );
}
