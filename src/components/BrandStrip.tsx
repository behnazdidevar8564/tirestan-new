"use client";

import Link from "next/link";
import { useRef } from "react";
import { brands } from "@/data/catalog";
import { BrandMark } from "./BrandMark";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";

export function BrandStrip() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * 420, behavior: "smooth" });
  };

  return (
    <section className="section brands-section">
      <div className="container">
        <SectionHead
          kicker="برندهای معتبر"
          title="برندهای محبوب تایر در تایرستان"
          text="تأمین مستقیم از برندهای داخلی و بین‌المللی با ضمانت اصالت و تاریخ تولید معتبر."
          href="/brands"
          linkLabel="مشاهده همه برندها"
        />
        <div className="brand-strip">
          <button className="carousel-arrow carousel-prev" onClick={() => scroll(1)} aria-label="برندهای قبلی">
            <Icon name="chevron" size={20} />
          </button>
          <div className="brand-track" ref={trackRef}>
            {brands.slice(0, 10).map((brand) => (
              <Link href={`/brand/${brand.slug}`} className="brand-card" key={brand.slug}>
                <div className="brand-card-logo">
                  <BrandMark name={brand.name} color={brand.color} size="lg" />
                </div>
                <h3>{brand.fa}</h3>
                <p>{brand.description}</p>
                <div className="brand-card-foot">
                  <span className="brand-verified">
                    <Icon name="verified" size={15} /> اصالت تضمینی
                  </span>
                  <span className="brand-more">
                    مشاهده <Icon name="arrow" size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <button className="carousel-arrow carousel-next" onClick={() => scroll(-1)} aria-label="برندهای بعدی">
            <Icon name="chevron" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
