import type { Metadata } from "next";
import Link from "next/link";
import { brands } from "@/data/catalog";
import { BrandMark } from "@/components/BrandMark";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "برندهای لاستیک",
  description: "فهرست برندهای داخلی و خارجی لاستیک موجود در تایرستان همراه با ضمانت اصالت.",
};

export default function BrandsPage() {
  return (
    <>
      <PageHero
        title="برندهای معتبر لاستیک"
        subtitle="محصولات برندهای داخلی و بین‌المللی با ضمانت اصالت و تاریخ تولید معتبر."
        breadcrumb={[{ label: "برندها" }]}
      />
      <section className="section" style={{ background: "#fbfcff" }}>
        <div className="container brand-page-grid">
          {brands.map((brand) => (
            <Link href={`/brand/${brand.slug}`} className="brand-page-card" key={brand.slug}>
              <div className="brand-page-logo">
                <BrandMark name={brand.name} color={brand.color} size="lg" />
              </div>
              <div>
                <h2>{brand.fa}</h2>
                <span className="brand-country">
                  <Icon name="pin" size={13} /> {brand.country}
                </span>
                <p>{brand.description}</p>
              </div>
              <span className="brand-more">
                مشاهده محصولات <Icon name="arrow" size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
