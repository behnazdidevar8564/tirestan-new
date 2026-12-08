import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, products } from "@/data/catalog";
import { ShopView, filterProducts, type ShopQuery } from "@/components/ShopView";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pick(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) return { title: "دسته‌بندی یافت نشد" };
  return { title: category.name, description: category.description };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const raw = await searchParams;
  const query: ShopQuery = {
    q: pick(raw.q),
    brand: pick(raw.brand),
    width: pick(raw.width),
    ratio: pick(raw.ratio),
    diameter: pick(raw.diameter),
    sort: pick(raw.sort),
    price: pick(raw.price),
    page: pick(raw.page),
  };

  const results = filterProducts(products, { ...query, category: category.slug });

  return (
    <ShopView
      results={results}
      query={query}
      basePath={`/product-category/${category.slug}`}
      breadcrumb={[{ label: "فروشگاه", href: "/shop" }, { label: category.short }]}
      heading={category.name}
      intro={category.description}
      hideCategoryFilter
    />
  );
}
