import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { brands, products } from "@/data/catalog";
import { ShopView, filterProducts } from "@/components/ShopView";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pick(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) return { title: "برند یافت نشد" };
  return {
    title: `لاستیک ${brand.fa}`,
    description: `خرید لاستیک ${brand.fa} با ضمانت اصالت و تاریخ تولید معتبر در تایرستان.`,
  };
}

export default async function BrandPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { slug } = await params;
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) notFound();

  const raw = await searchParams;
  const query = {
    q: pick(raw.q),
    brand: pick(raw.brand),
    width: pick(raw.width),
    ratio: pick(raw.ratio),
    diameter: pick(raw.diameter),
    sort: pick(raw.sort),
    price: pick(raw.price),
    page: pick(raw.page),
  };

  const results = filterProducts(products, { ...query, brand: brand.slug });

  return (
    <ShopView
      results={results}
      query={query}
      basePath={`/brand/${brand.slug}`}
      breadcrumb={[{ label: "برندها", href: "/brands" }, { label: brand.fa }]}
      heading={`لاستیک ${brand.fa}`}
      intro={`${brand.description} — کشور سازنده: ${brand.country}`}
      hideCategoryFilter
    />
  );
}
