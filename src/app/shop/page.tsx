import type { Metadata } from "next";
import { products } from "@/data/catalog";
import { ShopView, filterProducts, type ShopQuery } from "@/components/ShopView";

export const metadata: Metadata = {
  title: "فروشگاه لاستیک و رینگ",
  description:
    "مشاهده و خرید آنلاین انواع لاستیک سواری، شاسی‌بلند، وانت، باری و رینگ با فیلتر برند، سایز و قیمت.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pick(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const query: ShopQuery = {
    q: pick(raw.q),
    category: pick(raw.category),
    brand: pick(raw.brand),
    width: pick(raw.width),
    ratio: pick(raw.ratio),
    diameter: pick(raw.diameter),
    sort: pick(raw.sort),
    price: pick(raw.price),
    page: pick(raw.page),
  };
  const results = filterProducts(products, query);

  return (
    <ShopView
      results={results}
      query={query}
      basePath="/shop"
      breadcrumb={[{ label: "فروشگاه" }]}
      heading="فروشگاه لاستیک و رینگ"
      intro="همه محصولات با مشخصات کامل سایز، شاخص بار و تاریخ تولید؛ فیلتر کنید و مناسب‌ترین گزینه را انتخاب کنید."
    />
  );
}
