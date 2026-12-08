import Link from "next/link";
import { categories } from "@/data/catalog";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";

export function CategoryGrid() {
  return (
    <section className="section categories-section">
      <div className="container">
        <SectionHead
          kicker="دسته‌بندی تخصصی"
          title="تایر و رینگ مناسب خودروی شما"
          text="از لاستیک شهری و اسپرت تا باری، کشاورزی و رینگ؛ انتخاب بر اساس نوع خودرو و کاربری."
          href="/shop"
          linkLabel="مشاهده همه دسته‌ها"
        />

        <div className="category-grid">
          {categories.slice(0, 6).map((category) => (
            <Link
              key={category.slug}
              href={`/product-category/${category.slug}`}
              className={`category-card tint-${category.tint}`}
            >
              <div className="category-top">
                <span className="category-count">{category.count}</span>
                <span className="category-icon">
                  <Icon name={category.icon} size={30} />
                </span>
              </div>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <div className="category-tags">
                {category.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <span className="category-more">
                <Icon name="arrow" size={18} />
                مشاهده محصولات
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
