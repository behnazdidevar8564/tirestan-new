import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brands, categories, findProduct, products } from "@/data/catalog";
import { formatPrice, formatRating } from "@/lib/format";
import { Breadcrumb } from "@/components/PageHero";
import { BrandMark } from "@/components/BrandMark";
import { Icon } from "@/components/Icon";
import { TireArt } from "@/components/TireArt";
import { ProductPurchase } from "@/components/ProductPurchase";
import { ProductCard } from "@/components/ProductCard";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return { title: "محصول یافت نشد" };
  return {
    title: product.name,
    description: `${product.name} با ضمانت اصالت، تاریخ تولید ${product.year} و ارسال سریع. ${product.description.slice(0, 90)}`,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const brand = brands.find((item) => item.slug === product.brand);
  const category = categories.find((item) => item.slug === product.category);
  const related = products
    .filter((item) => item.slug !== product.slug && (item.category === product.category || item.brand === product.brand))
    .slice(0, 4);

  return (
    <>
      <div className="product-page-head">
        <div className="container">
          <Breadcrumb
            items={[
              { label: "فروشگاه", href: "/shop" },
              category ? { label: category.short, href: `/product-category/${category.slug}` } : { label: "محصولات", href: "/shop" },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      <div className="container product-layout">
        <div className="product-gallery">
          <div className="gallery-main">
            <div className="gallery-badges">
              {product.badges.map((badge) => (
                <span key={badge} className="badge">
                  {badge}
                </span>
              ))}
            </div>
            <TireArt variant={product.art} accent={brand?.color} />
          </div>
          <div className="gallery-thumbs">
            <span className="gallery-thumb is-active">
              <TireArt variant={product.art} />
            </span>
            <span className="gallery-thumb">
              <TireArt variant={product.art === "angle" ? "front" : "angle"} />
            </span>
            <span className="gallery-thumb">
              <TireArt variant="front" />
            </span>
            <span className="gallery-thumb gallery-thumb-info">
              <Icon name="shield" size={22} />
              اصالت کالا
            </span>
          </div>
          <div className="gallery-note">
            <Icon name="check" size={16} />
            تصویر نمایشی است؛ مشخصات دقیق در جدول فنی آمده است.
          </div>
        </div>

        <div className="product-info">
          <div className="product-info-brand">
            {brand && <BrandMark name={brand.name} color={brand.color} size="sm" />}
            <span className="product-sku">کد کالا: TS-{product.slug.slice(0, 6).toUpperCase()}</span>
          </div>

          <h1>{product.name}</h1>

          <div className="product-info-rating">
            <span className="stars">
              {Array.from({ length: 5 }, (_, index) => (
                <Icon key={index} name="star" size={16} className={index < Math.round(product.rating) ? "star-on" : "star-off"} />
              ))}
            </span>
            <b>{formatRating(product.rating)}</b>
            <span>({product.reviews.toLocaleString("fa-IR")} نظر خریداران)</span>
            <span className="stock-pill">
              <Icon name="check" size={13} /> موجود در انبار
            </span>
          </div>

          <div className="product-size-line">
            <span className="size-badge">{product.size}</span>
            <span>
              <Icon name="calendar" size={15} /> تولید {product.year}
            </span>
            <span>
              <Icon name="gauge" size={15} /> شاخص {product.loadIndex} {product.speed}
            </span>
          </div>

          <div className="product-buy-box">
            <div className="buy-price">
              <span>قیمت هر حلقه</span>
              <div>
                {product.oldPrice && <del>{formatPrice(product.oldPrice)} ریال</del>}
                <b>{formatPrice(product.price)} <small>ریال</small></b>
              </div>
              <small>قیمت با احتساب مالیات و فاکتور رسمی</small>
            </div>
            <ProductPurchase slug={product.slug} />
          </div>

          <div className="product-benefits">
            <span>
              <Icon name="verified" size={18} /> ضمانت اصالت
            </span>
            <span>
              <Icon name="bolt" size={18} /> ارسال سریع
            </span>
            <span>
              <Icon name="return" size={18} /> مرجوعی ۲۴ ساعته
            </span>
            <span>
              <Icon name="wrench" size={18} /> نصب در محل
            </span>
          </div>

          <div className="product-short">
            <p>{product.description}</p>
            <ul>
              {product.features.map((feature) => (
                <li key={feature}>
                  <Icon name="check" size={14} /> {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <section className="product-details container">
        <div className="product-tabs" role="tablist">
          <a href="#description">توضیحات</a>
          <a href="#specs">مشخصات فنی</a>
          <a href="#reviews">نظرات ({product.reviews.toLocaleString("fa-IR")})</a>
        </div>

        <div className="product-detail-grid">
          <article id="description" className="detail-card">
            <h2>درباره {product.name}</h2>
            <p>{product.description}</p>
            <p>
              این محصول با تاریخ تولید {product.year} و ضمانت اصالت عرضه می‌شود. پیش از خرید،
              سایز فعلی تایر خودرو و شاخص بار توصیه‌شده سازنده را بررسی کنید. در صورت نیاز به
              مشاوره، کارشناسان تایرستان در همه روزهای کاری پاسخگوی شما هستند.
            </p>
            <ul className="detail-list">
              {product.features.map((feature) => (
                <li key={feature}>
                  <Icon name="check" size={15} /> {feature}
                </li>
              ))}
            </ul>
          </article>

          <aside id="specs" className="detail-card">
            <h2>مشخصات فنی</h2>
            <table className="spec-table">
              <tbody>
                <tr>
                  <th>سایز</th>
                  <td>{product.size}</td>
                </tr>
                <tr>
                  <th>عرض</th>
                  <td>{product.width} میلی‌متر</td>
                </tr>
                <tr>
                  <th>نسبت پهنا</th>
                  <td>{product.ratio}٪</td>
                </tr>
                <tr>
                  <th>قطر رینگ</th>
                  <td>{product.diameter} اینچ</td>
                </tr>
                <tr>
                  <th>شاخص بار</th>
                  <td>{product.loadIndex}</td>
                </tr>
                <tr>
                  <th>کد سرعت</th>
                  <td>{product.speed}</td>
                </tr>
                <tr>
                  <th>تاریخ تولید</th>
                  <td>{product.year}</td>
                </tr>
                <tr>
                  <th>برند</th>
                  <td>{brand?.fa}</td>
                </tr>
                <tr>
                  <th>کاربری</th>
                  <td>{category?.name}</td>
                </tr>
              </tbody>
            </table>
          </aside>
        </div>

        <div id="reviews" className="detail-card reviews-card">
          <h2>نظرات خریداران</h2>
          <div className="review-summary">
            <div className="review-score">
              <b>{formatRating(product.rating)}</b>
              <span className="stars">
                {Array.from({ length: 5 }, (_, index) => (
                  <Icon key={index} name="star" size={16} className={index < Math.round(product.rating) ? "star-on" : "star-off"} />
                ))}
              </span>
              <small>از {product.reviews.toLocaleString("fa-IR")} نظر</small>
            </div>
            <div className="review-bars">
              {[5, 4, 3, 2, 1].map((score, index) => (
                <div key={score}>
                  <span>{score.toLocaleString("fa-IR")} ستاره</span>
                  <i>
                    <b style={{ width: `${[72, 18, 6, 3, 1][index]}%` }} />
                  </i>
                </div>
              ))}
            </div>
          </div>
          <p className="reviews-empty">
            برای ثبت نظر و امتیاز، ابتدا وارد حساب کاربری خود شوید. نظرات پس از تأیید نمایش داده
            می‌شوند.
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-kicker">پیشنهاد مرتبط</span>
                <h2>محصولات مشابه</h2>
              </div>
              <Link href={`/product-category/${product.category}`} className="section-link">
                مشاهده همه <Icon name="arrow" size={16} />
              </Link>
            </div>
            <div className="related-grid">
              {related.map((item) => (
                <ProductCard product={item} key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
