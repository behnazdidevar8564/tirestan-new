import Link from "next/link";
import { posts } from "@/data/posts";
import { Icon } from "./Icon";
import { PostArt } from "./PostArt";
import { SectionHead } from "./SectionHead";

export function BlogSection() {
  return (
    <section className="section blog-section">
      <div className="container">
        <SectionHead
          kicker="مجله تایرستان"
          title="راهنمای خرید و نگهداری لاستیک"
          text="مقالات آموزشی برای انتخاب سایز، تشخیص اصالت و افزایش عمر تایر."
          href="/blog"
          linkLabel="همه مقالات"
        />
        <div className="blog-grid">
          {posts.slice(0, 3).map((post) => (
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
                    <Icon name="clock" size={15} /> {post.readTime} دقیقه مطالعه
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
  );
}
