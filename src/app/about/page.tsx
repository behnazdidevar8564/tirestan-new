import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { Testimonials } from "@/components/Testimonials";
import { stats } from "@/data/site";

export const metadata: Metadata = {
  title: "درباره تایرستان",
  description: "داستان تایرستان، ارزش‌ها و خدمات تخصصی فروش لاستیک و رینگ.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="درباره تایرستان"
        subtitle="از یک تعمیرگاه تخصصی تا فروشگاه آنلاین لاستیک با خدمات نصب و مشاوره فنی."
        breadcrumb={[{ label: "درباره ما" }]}
      />

      <section className="section about-page">
        <div className="container about-grid">
          <div>
            <span className="section-kicker">داستان ما</span>
            <h2>تجربه‌ای که به انتخاب درست منتهی می‌شود</h2>
            <p>
              تایرستان کار خود را با یک تعمیرگاه کوچک و تمرکز بر نصب و بالانس تخصصی آغاز کرد.
              در طول سال‌ها، دغدغه اصلی مشتریان یک چیز بود: پیدا کردن لاستیک اصل با سایز درست و
              قیمت شفاف. همین دغدغه، مسیر ما را به سمت تأمین مستقیم و فروش آنلاین تغییر داد.
            </p>
            <p>
              امروز تایرستان مجموعه‌ای از محصولات سواری، شاسی‌بلند، وانت، ون، راه‌سازی و
              کشاورزی را با مشخصات کامل و ضمانت اصالت ارائه می‌کند. تیم فنی ما پیش از ارسال،
              تاریخ تولید و سالم بودن هر حلقه را بررسی می‌کند و در انتخاب سایز کنار شماست.
            </p>
            <div className="about-points">
              <span>
                <Icon name="verified" size={20} /> تأمین مستقیم از واردکنندگان رسمی
              </span>
              <span>
                <Icon name="wrench" size={20} /> خدمات نصب و بالانس در محل
              </span>
              <span>
                <Icon name="headset" size={20} /> مشاوره فنی رایگان
              </span>
            </div>
            <Link href="/shop" className="btn btn-primary">
              مشاهده محصولات
            </Link>
          </div>

          <div className="about-visual">
            <div className="about-stat-grid">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="about-card">
              <Icon name="shield" size={26} />
              <b>تعهد ما</b>
              <p>
                هر محصول با ضمانت اصالت، فاکتور رسمی و امکان مرجوعی ۲۴ ساعته (در صورت عدم نصب)
                ارائه می‌شود.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
