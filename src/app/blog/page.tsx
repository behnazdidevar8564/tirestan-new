import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/data/posts";
import { PageHero } from "@/components/PageHero";
import { PostArt } from "@/components/PostArt";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "مجله و راهنمای لاستیک",
  description: "مقالات آموزشی درباره انتخاب سایز، نگهداری و خرید لاستیک خودرو.",
};

const categories = ["همه", "راهنمای خرید", "آموزش", "نگهداری", "آفرود", "مقالات"];

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        title="مجله تایرستان"
        subtitle="راهنمای خرید، آموزش نگهداری و نکات فنی برای انتخاب بهتر لاستیک."
        breadcrumb={[{ label: "مجله" }]}
      />

      <section className="section blog-page">
        <div className="container">
          <div className="blog-cats">
            {categories.map((category, index) => (
              <span key={category} className={index === 0 ? "is-active" : ""}>
                {category}
              </span>
            ))}
          </div>

          <article className="blog-featured">
            <Link href={`/blog/${featured.slug}`} className="blog-featured-media">
              <PostArt art={featured.art} />
              <span className="blog-chip">{featured.category}</span>
            </Link>
            <div className="blog-featured-body">
              <span className="section-kicker">مقاله ویژه</span>
              <h2>
                <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p>{featured.excerpt}</p>
              <div className="blog-meta">
                <span>
                  <Icon name="calendar" size={15} /> {featured.date}
                </span>
                <span>
                  <Icon name="clock" size={15} /> {featured.readTime} دقیقه مطالعه
                </span>
              </div>
              <Link href={`/blog/${featured.slug}`} className="btn btn-primary">
                خواندن مقاله
              </Link>
            </div>
          </article>

          <div className="blog-grid blog-page-grid">
            {rest.map((post) => (
              <article className="blog-card" key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="blog-media">
                  <PostArt art={post.art} />
                  <span className="blog-chip">{post.category}</span>
                </Link>
                <div className="blog-body">
                  <h3>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-foot">
                    <span>
                      <Icon name="clock" size={15} /> {post.readTime} دقیقه
                    </span>
                    <Link href={`/blog/${post.slug}`}>
                      ادامه مطلب <Icon name="arrow" size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
