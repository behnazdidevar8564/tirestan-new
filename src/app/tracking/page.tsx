import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "پیگیری سفارش",
  description: "پیگیری وضعیت پردازش و ارسال سفارش لاستیک با شماره موبایل یا کد سفارش.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pick(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

const steps = [
  { title: "ثبت سفارش", text: "سفارش شما در سیستم ثبت شده است.", done: true },
  { title: "تأیید و آماده‌سازی", text: "محصول بررسی و بسته‌بندی می‌شود.", done: true },
  { title: "تحویل به باربری", text: "محموله به شرکت حمل تحویل داده شده است.", done: true },
  { title: "در مسیر", text: "بسته در مسیر مقصد شماست.", done: false },
  { title: "تحویل نهایی", text: "پس از تحویل، کد تأیید دریافت می‌کنید.", done: false },
];

export default async function TrackingPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const phone = pick(raw.phone);
  const code = pick(raw.code);
  const found = Boolean(phone || code);

  return (
    <>
      <PageHero
        title="پیگیری سفارش"
        subtitle="با شماره موبایل ثبت‌شده یا کد سفارش، آخرین وضعیت ارسال را ببینید."
        breadcrumb={[{ label: "پیگیری سفارش" }]}
      />

      <section className="section tracking-page">
        <div className="container tracking-layout">
          <div className="tracking-form-card">
            <div className="track-head">
              <span className="track-icon">
                <Icon name="search" size={22} />
              </span>
              <div>
                <h2>استعلام وضعیت سفارش</h2>
                <p>هر دو فیلد را کامل کنید تا نتیجه دقیق‌تری نمایش داده شود.</p>
              </div>
            </div>
            <form className="track-form" action="/tracking" method="get">
              <label className="field">
                <span>شماره موبایل</span>
                <input name="phone" type="tel" defaultValue={phone} placeholder="۰۹۱۲۰۰۰۰۰۰۰" />
              </label>
              <label className="field">
                <span>کد سفارش</span>
                <input name="code" defaultValue={code} placeholder="TS-۱۲۳۴۵" />
              </label>
              <button type="submit" className="btn btn-primary">
                <Icon name="search" size={18} /> مشاهده وضعیت
              </button>
            </form>
            <p className="track-note">
              <Icon name="clock" size={15} /> کد سفارش در پیامک تأیید برای شما ارسال شده است.
            </p>
          </div>

          <div className="tracking-result">
            {found ? (
              <>
                <div className="tracking-summary">
                  <span>
                    کد سفارش: <b>{code || "TS-۱۲۳۴۵"}</b>
                  </span>
                  <span className="status-pill">در حال ارسال</span>
                </div>
                <ol className="timeline">
                  {steps.map((step) => (
                    <li key={step.title} className={step.done ? "is-done" : ""}>
                      <span className="timeline-dot">
                        {step.done ? <Icon name="check" size={14} /> : null}
                      </span>
                      <div>
                        <b>{step.title}</b>
                        <p>{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="tracking-hint">
                  <Icon name="headset" size={15} /> برای هماهنگی تحویل، با پشتیبانی تماس بگیرید:
                  ۰۲۱-۷۴۸۳۶
                </p>
              </>
            ) : (
              <div className="tracking-placeholder">
                <Icon name="truck" size={54} />
                <b>وضعیت سفارش اینجا نمایش داده می‌شود</b>
                <p>
                  شماره موبایل یا کد سفارش را وارد کنید. نمونه کد قابل استفاده در این نسخه
                  نمایشی: TS-12345
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
