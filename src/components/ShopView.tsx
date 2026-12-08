import Link from "next/link";
import { brands, categories, type Product } from "@/data/catalog";
import { formatPrice } from "@/lib/format";
import { Icon } from "./Icon";
import { ProductCard } from "./ProductCard";
import { Breadcrumb } from "./PageHero";
import { SortSelect } from "./SortSelect";

export type ShopQuery = {
  q?: string;
  category?: string;
  brand?: string;
  width?: string;
  ratio?: string;
  diameter?: string;
  sort?: string;
  price?: string;
  page?: string;
};

const priceRanges = [
  { key: "under-10", label: "تا ۱۰ میلیون ریال", min: 0, max: 10_000_000 },
  { key: "10-20", label: "۱۰ تا ۲۰ میلیون ریال", min: 10_000_000, max: 20_000_000 },
  { key: "20-30", label: "۲۰ تا ۳۰ میلیون ریال", min: 20_000_000, max: 30_000_000 },
  { key: "over-30", label: "بیش از ۳۰ میلیون ریال", min: 30_000_000, max: Number.MAX_SAFE_INTEGER },
];

export function filterProducts(all: Product[], query: ShopQuery) {
  let list = [...all];

  if (query.category) {
    list = list.filter((product) => product.category === query.category);
  }
  if (query.brand) {
    list = list.filter((product) => product.brand === query.brand);
  }
  if (query.width) {
    list = list.filter((product) => product.width === query.width);
  }
  if (query.ratio) {
    list = list.filter((product) => product.ratio === query.ratio);
  }
  if (query.diameter) {
    list = list.filter((product) => product.diameter === query.diameter);
  }
  if (query.q) {
    const needle = query.q.trim().toLowerCase();
    list = list.filter((product) => {
      const brand = brands.find((item) => item.slug === product.brand);
      const category = categories.find((item) => item.slug === product.category);
      return [product.name, product.size, product.slug, brand?.name, brand?.fa, category?.name]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(needle));
    });
  }
  if (query.price) {
    const range = priceRanges.find((item) => item.key === query.price);
    if (range) list = list.filter((product) => product.price >= range.min && product.price < range.max);
  }

  switch (query.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "new":
      list.sort((a, b) => Number(b.year) - Number(a.year));
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      list.sort((a, b) => Number(b.featured) - Number(a.featured) || b.reviews - a.reviews);
  }

  return list;
}

export function buildHref(basePath: string, query: ShopQuery, patch: Partial<ShopQuery>) {
  const params = new URLSearchParams();
  const merged = { ...query, ...patch };
  Object.entries(merged).forEach(([key, value]) => {
    if (value && key !== "page") params.set(key, value);
  });
  if (patch.page) params.set("page", patch.page);
  return `${basePath}${params.size ? `?${params}` : ""}`;
}

export function ShopView({
  results,
  query,
  basePath,
  breadcrumb,
  heading,
  intro,
  hideCategoryFilter = false,
}: {
  results: Product[];
  query: ShopQuery;
  basePath: string;
  breadcrumb: { label: string; href?: string }[];
  heading: string;
  intro?: string;
  hideCategoryFilter?: boolean;
}) {
  const page = Math.max(1, Number(query.page) || 1);
  const perPage = 9;
  const pageCount = Math.max(1, Math.ceil(results.length / perPage));
  const current = Math.min(page, pageCount);
  const slice = results.slice((current - 1) * perPage, current * perPage);

  const activeChips: { label: string; href: string }[] = [];
  if (query.q) activeChips.push({ label: `جستجو: ${query.q}`, href: buildHref(basePath, query, { q: undefined }) });
  if (query.category) {
    const category = categories.find((item) => item.slug === query.category);
    activeChips.push({ label: category?.name || query.category, href: buildHref(basePath, query, { category: undefined }) });
  }
  if (query.brand) {
    const brand = brands.find((item) => item.slug === query.brand);
    activeChips.push({ label: brand?.fa || query.brand, href: buildHref(basePath, query, { brand: undefined }) });
  }
  if (query.width) activeChips.push({ label: `عرض ${query.width}`, href: buildHref(basePath, query, { width: undefined }) });
  if (query.ratio) activeChips.push({ label: `نسبت ${query.ratio}`, href: buildHref(basePath, query, { ratio: undefined }) });
  if (query.diameter) activeChips.push({ label: `رینگ ${query.diameter}`, href: buildHref(basePath, query, { diameter: undefined }) });
  if (query.price) {
    const range = priceRanges.find((item) => item.key === query.price);
    activeChips.push({ label: range?.label || query.price, href: buildHref(basePath, query, { price: undefined }) });
  }

  const withCategory = categories.reduce(
    (acc, category) => {
      acc[category.slug] = results.filter((product) => product.category === category.slug).length;
      return acc;
    },
    {} as Record<string, number>,
  );

  return (
    <>
      <section className="page-hero page-hero-compact">
        <div className="container">
          <Breadcrumb items={breadcrumb} />
          <h1>{heading}</h1>
          {intro && <p>{intro}</p>}
        </div>
      </section>

      <div className="shop-layout container">
        <aside className="shop-sidebar">
          <div className="filter-card">
            <h3>
              <Icon name="filter" size={18} /> فیلترها
            </h3>

            {!hideCategoryFilter && (
              <div className="filter-group">
                <h4>دسته‌بندی</h4>
                <ul className="filter-list filter-categories">
                  <li>
                    <Link href={buildHref(basePath, query, { category: undefined })} className={!query.category ? "is-active" : ""}>
                      همه دسته‌ها
                      <span>{results.length.toLocaleString("fa-IR")}</span>
                    </Link>
                  </li>
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <Link
                        href={buildHref(basePath, query, { category: category.slug })}
                        className={query.category === category.slug ? "is-active" : ""}
                      >
                        {category.short}
                        <span>{(withCategory[category.slug] || 0).toLocaleString("fa-IR")}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="filter-group">
              <h4>برند</h4>
              <ul className="filter-list filter-brands">
                {brands.map((brand) => (
                  <li key={brand.slug}>
                    <Link
                      href={buildHref(basePath, query, { brand: brand.slug })}
                      className={query.brand === brand.slug ? "is-active" : ""}
                    >
                      {brand.fa}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="filter-group">
              <h4>محدوده قیمت</h4>
              <ul className="filter-list">
                {priceRanges.map((range) => (
                  <li key={range.key}>
                    <Link
                      href={buildHref(basePath, query, { price: range.key })}
                      className={query.price === range.key ? "is-active" : ""}
                    >
                      {range.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link href={basePath} className="filter-clear">
              <Icon name="close" size={14} /> حذف همه فیلترها
            </Link>
          </div>

          <div className="sidebar-help">
            <Icon name="headset" size={24} />
            <b>در انتخاب تایر مطمئن نیستید؟</b>
            <p>کارشناسان تایرستان رایگان راهنمایی می‌کنند.</p>
            <a href="tel:02174836">۰۲۱-۷۴۸۳۶</a>
          </div>
        </aside>

        <div className="shop-content">
          <div className="shop-toolbar">
            <span className="shop-count">
              <b>{results.length.toLocaleString("fa-IR")}</b> محصول یافت شد
            </span>
            <SortSelect
              value={query.sort || "popular"}
              basePath={basePath}
              query={{
                q: query.q,
                category: query.category,
                brand: query.brand,
                width: query.width,
                ratio: query.ratio,
                diameter: query.diameter,
                price: query.price,
              }}
              options={[
                { value: "popular", label: "پرفروش‌ترین" },
                { value: "new", label: "جدیدترین" },
                { value: "price-asc", label: "ارزان‌ترین" },
                { value: "price-desc", label: "گران‌ترین" },
                { value: "rating", label: "بیشترین امتیاز" },
              ]}
            />
          </div>

          {activeChips.length > 0 && (
            <div className="active-chips">
              {activeChips.map((chip) => (
                <Link href={chip.href} key={chip.label}>
                  {chip.label} <Icon name="close" size={12} />
                </Link>
              ))}
            </div>
          )}

          {slice.length === 0 ? (
            <div className="empty-state">
              <Icon name="search" size={42} />
              <h3>محصولی با این مشخصات پیدا نشد</h3>
              <p>فیلترها را تغییر دهید یا از جستجوی سایز استفاده کنید.</p>
              <Link href="/shop" className="btn btn-primary">
                مشاهده همه محصولات
              </Link>
            </div>
          ) : (
            <div className="shop-grid">
              {slice.map((product) => (
                <ProductCard product={product} key={product.slug} />
              ))}
            </div>
          )}

          {pageCount > 1 && (
            <nav className="pagination" aria-label="صفحه‌بندی">
              {Array.from({ length: pageCount }, (_, index) => {
                const target = index + 1;
                return (
                  <Link
                    key={target}
                    href={buildHref(basePath, query, { page: String(target) })}
                    className={target === current ? "is-active" : ""}
                  >
                    {target.toLocaleString("fa-IR")}
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="shop-note">
            <span>
              <Icon name="verified" size={18} /> ضمانت اصالت همه محصولات
            </span>
            <span>
              <Icon name="bolt" size={18} /> ارسال روز کاری بعد
            </span>
            <span>
              <Icon name="return" size={18} /> مرجوعی تا ۲۴ ساعت
            </span>
            <span>حداکثر قیمت: {formatPrice(Math.max(...results.map((item) => item.price), 0))} ریال</span>
          </div>
        </div>
      </div>
    </>
  );
}
