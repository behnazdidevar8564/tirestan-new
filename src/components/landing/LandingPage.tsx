import Link from "next/link";
import { Icon } from "@/components/Icon";
import { LandingArt } from "./LandingArt";
import { LandingFaq } from "./LandingFaq";
import { LandingProductCard } from "./LandingProductCard";
import { findProduct } from "@/data/catalog";
import { findLanding, type Landing } from "@/data/landings";

export function LandingPage({ landing }: { landing: Landing }) {
  const products = landing.products.map(findProduct).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const related = landing.related.map(findLanding).filter((item): item is Landing => Boolean(item));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "خانه", item: "https://tirestan.com/" },
          { "@type": "ListItem", position: 2, name: landing.eyebrow, item: `https://tirestan.com/${landing.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: landing.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <div dir="rtl" className="overflow-x-clip bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="border-b border-slate-100 bg-[#f8f9ff]">
        <nav aria-label="مسیر صفحه" className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 py-3 text-[11px] text-slate-500 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-brand">
            <Icon name="pin" size={13} /> خانه
          </Link>
          <span className="text-slate-300">/</span>
          <Link href="/shop" className="hover:text-brand">
            فروشگاه
          </Link>
          <span className="text-slate-300">/</span>
          <span className="font-semibold text-ink">{landing.eyebrow}</span>
        </nav>
      </div>

      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff5f5] via-white to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-1.5 text-[11px] font-bold text-brand shadow-sm">
              <span className="size-1.5 rounded-full bg-brand" />
              {landing.eyebrow}
            </span>
            <h1 className="mt-5 text-3xl font-black leading-[1.6] tracking-tight text-ink sm:text-4xl">
              {landing.title}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-8 text-slate-600">{landing.intro}</p>

            <ul className="mt-6 space-y-2.5">
              {landing.heroBullets.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[12.5px] font-medium text-slate-700">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <Icon name="check" size={12} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
              >
                <Icon name="cart" size={18} /> مشاهده محصولات
              </Link>
              <a
                href="tel:02174836"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-sm font-bold text-ink transition hover:border-brand hover:text-brand"
              >
                <Icon name="headset" size={18} /> مشاوره رایگان
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {landing.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center shadow-sm">
                  <b className="block text-lg font-black text-brand">{stat.value}</b>
                  <span className="text-[10px] text-slate-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <LandingArt landing={landing} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-brand/5 px-3 py-1 text-[11px] font-bold text-brand">نکات کلیدی</span>
          <h2 className="mt-3 text-2xl font-black text-ink sm:text-3xl">چه چیزی این انتخاب را مطمئن می‌کند؟</h2>
          <p className="mt-2 text-[13px] leading-7 text-slate-500">
            چهار معیار که پیش از خرید باید بررسی کنید تا هم ایمنی و هم هزینه‌ها در بلندمدت بهینه شود.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {landing.benefits.map((benefit) => (
            <div key={benefit.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand/5 text-brand">
                <Icon name={benefit.icon} size={24} />
              </span>
              <h3 className="mt-4 text-sm font-bold leading-6 text-ink">{benefit.title}</h3>
              <p className="mt-2 text-[11.5px] leading-6 text-slate-500">{benefit.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f8f9ff] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-bold text-brand shadow-sm">پیشنهاد خرید</span>
              <h2 className="mt-3 text-2xl font-black text-ink">محصولات مرتبط با این صفحه</h2>
              <p className="mt-1 text-[12px] text-slate-500">مدل‌های منتخب با موجودی و تاریخ تولید معتبر.</p>
            </div>
            <Link href="/shop" className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:text-brand-dark">
              همه محصولات <Icon name="arrow" size={15} />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <LandingProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <span className="inline-flex rounded-full bg-brand/5 px-3 py-1 text-[11px] font-bold text-brand">مسیر خرید</span>
          <h2 className="mt-3 text-2xl font-black text-ink">در سه گام مطمئن انتخاب کنید</h2>
          <p className="mt-2 text-[12.5px] leading-7 text-slate-500">
            رعایت این سه مرحله، احتمال انتخاب اشتباه را به حداقل می‌رساند و خرید را شفاف می‌کند.
          </p>

          <ol className="mt-7 space-y-4">
            {landing.steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-sm font-black text-white">
                  {(index + 1).toLocaleString("fa-IR")}
                </span>
                <div>
                  <b className="text-[13px] text-ink">{step.title}</b>
                  <p className="mt-1 text-[11.5px] leading-6 text-slate-500">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-[#f8f9ff] p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand text-white">
              <Icon name="headset" size={24} />
            </span>
            <div>
              <b className="block text-sm text-ink">مشاوره تخصصی رایگان</b>
              <span className="text-[11px] text-slate-500">همه روزه ۹ تا ۱۹</span>
            </div>
          </div>
          <p className="mt-4 text-[12px] leading-7 text-slate-600">
            اگر هنوز مطمئن نیستید کدام مدل برای خودرو و مسیر شما مناسب‌تر است، سایز و نوع خودرو را بگویید تا
            کارشناسان تایرستان گزینه‌ها را مقایسه کنند.
          </p>
          <div className="mt-5 space-y-2 text-[12px]">
            <a href="tel:02174836" className="flex items-center gap-2 font-bold text-brand">
              <Icon name="phone" size={16} /> ۰۲۱-۷۴۸۳۶
            </a>
            <Link href="/contact" className="flex items-center gap-2 text-slate-600 hover:text-brand">
              <Icon name="mail" size={16} /> ارسال پیام به کارشناسان
            </Link>
          </div>
          <Link
            href="/size-guide"
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-brand/20 bg-white text-xs font-bold text-brand transition hover:bg-brand hover:text-white"
          >
            <Icon name="wheel" size={17} /> راهنمای انتخاب سایز
          </Link>
        </div>
      </section>

      <section className="bg-[#f8f9ff] py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-bold text-brand shadow-sm">پرسش‌های متداول</span>
            <h2 className="mt-3 text-2xl font-black text-ink">پاسخ سوال‌های رایج</h2>
            <p className="mt-2 text-[12.5px] leading-7 text-slate-500">
              اگر پاسخ سوال خود را پیدا نکردید، با کارشناسان تماس بگیرید.
            </p>
            <a href="tel:02174836" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-black text-brand shadow-sm">
              <Icon name="phone" size={17} /> ۰۲۱-۷۴۸۳۶
            </a>
          </div>
          <LandingFaq items={landing.faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="text-xl font-black text-ink">صفحات مرتبط</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand/30 hover:shadow-md"
              >
                <span>
                  <b className="block text-[13px] text-ink group-hover:text-brand">{item.eyebrow}</b>
                  <span className="mt-1 line-clamp-1 block text-[11px] text-slate-500">{item.title}</span>
                </span>
                <Icon name="arrow" size={18} className="shrink-0 text-brand" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="px-4 pb-16 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 rounded-3xl bg-gradient-to-l from-[#7a0a12] via-[#a51922] to-[#4b0206] p-7 text-white shadow-xl">
          <div>
            <h2 className="text-xl font-black">{landing.ctaTitle}</h2>
            <p className="mt-1 max-w-2xl text-[12px] leading-6 text-white/80">{landing.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/shop" className="inline-flex h-11 items-center rounded-xl bg-white px-5 text-xs font-black text-brand">
              خرید آنلاین
            </Link>
            <a href="tel:02174836" className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/40 px-5 text-xs font-bold text-white">
              <Icon name="phone" size={16} /> تماس با کارشناس
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
