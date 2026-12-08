import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findPost, posts } from "@/data/posts";
import { Breadcrumb } from "@/components/PageHero";
import { PostArt } from "@/components/PostArt";
import { Icon } from "@/components/Icon";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return { title: "مقاله یافت نشد" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <div className="article-head">
        <div className="container article-head-inner">
          <Breadcrumb items={[{ label: "مجله", href: "/blog" }, { label: post.category }]} />
          <span className="section-kicker">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="blog-meta">
            <span>
              <Icon name="calendar" size={15} /> {post.date}
            </span>
            <span>
              <Icon name="clock" size={15} /> {post.readTime} دقیقه مطالعه
            </span>
            <span>
              <Icon name="user" size={15} /> تیم محتوای تایرستان
            </span>
          </div>
        </div>
      </div>

      <div className="container article-layout">
        <article className="article-body">
          <div className="article-hero">
            <PostArt art={post.art} />
          </div>
          <p className="article-lead">{post.excerpt}</p>
          {post.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <div className="article-note">
            <Icon name="headset" size={22} />
            <div>
              <b>در انتخاب لاستیک مطمئن نیستید؟</b>
              <p>
                کارشناسان تایرستان رایگان سایز و مدل مناسب خودروی شما را پیشنهاد می‌دهند. با
                شماره <a href="tel:02174836">۰۲۱-۷۴۸۳۶</a> تماس بگیرید.
              </p>
            </div>
          </div>
        </article>

        <aside className="article-aside">
          <div className="aside-card">
            <h3>مقالات مرتبط</h3>
            <ul>
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/blog/${item.slug}`}>
                    <span className="aside-thumb">
                      <PostArt art={item.art} />
                    </span>
                    <span>
                      <b>{item.title}</b>
                      <small>{item.date}</small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="aside-cta">
            <Icon name="shield" size={26} />
            <b>خرید با ضمانت اصالت</b>
            <p>لاستیک اصل با تاریخ تولید معتبر و ارسال سریع.</p>
            <Link href="/shop" className="btn btn-light">
              مشاهده محصولات
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
