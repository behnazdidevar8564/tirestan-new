import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { workshopServices } from "@/data/site";

export const metadata: Metadata = {
  title: "خدمات تعویض و بالانس",
  description: "خدمات نصب، تعویض، بالانس، باد نیتروژن و تنظیم فرمان در مرکز تخصصی تایرستان.",
};

const process = [
  { title: "رزرو نوبت", text: "از طریق تلفن یا فرم آنلاین زمان مراجعه را هماهنگ کنید." },
  { title: "بازرسی تایر و رینگ", text: "سلامت آج، دیواره و رینگ پیش از نصب بررسی می‌شود." },
  { title: "نصب و بالانس", text: "نصب با دستگاه کالیبره و بالانس دقیق هر چرخ." },
  { title: "کنترل نهایی", text: "فشار باد، گشتاور پیچ‌ها و تست کوتاه مسیر." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="مرکز تخصصی تعویض و بالانس"
        subtitle="نصب حرفه‌ای تایر، بالانس دقیق و خدمات تکمیلی در تعمیرگاه تایرستان یا به‌صورت سیار."
        breadcrumb={[{ label: "خدمات" }]}
      />

      <section className="section services-page">
        <div className="container">
          <div className="service-cards">
            {workshopServices.map((service) => (
              <div className="service-card" key={service.title}>
                <span>
                  <Icon name={service.icon as "wrench"} size={24} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            ))}
          </div>

          <div className="process-card">
            <div className="process-intro">
              <span className="section-kicker">فرایند خدمات</span>
              <h2>از رزرو نوبت تا تحویل خودرو</h2>
              <p>
                تیم فنی تایرستان با تجهیزات به‌روز و رعایت اصول ایمنی، تایرهای شما را نصب و
                بالانس می‌کند. زمان تقریبی انجام خدمات برای یک ست چهارحلقه، ۲۰ تا ۴۰ دقیقه است.
              </p>
              <a href="tel:02174836" className="btn btn-primary">
                <Icon name="phone" size={18} /> رزرو نوبت
              </a>
            </div>
            <ol className="process-steps">
              {process.map((step, index) => (
                <li key={step.title}>
                  <span>{(index + 1).toLocaleString("fa-IR")}</span>
                  <div>
                    <b>{step.title}</b>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="service-cta">
            <div>
              <h2>تعویض تایر در محل، در محدوده تهران</h2>
              <p>تیم سیار تایرستان با تجهیزات کامل در محل شما حاضر می‌شود.</p>
            </div>
            <div className="service-cta-actions">
              <a href="tel:02174836" className="btn btn-primary">
                هماهنگی تیم سیار
              </a>
              <Link href="/product-category/passenger-tire" className="btn btn-outline">
                خرید تایر
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
