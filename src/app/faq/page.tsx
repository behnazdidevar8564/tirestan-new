import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "سوالات متداول",
  description: "پاسخ پرسش‌های متداول درباره خرید، ارسال، اصالت کالا و خدمات نصب لاستیک.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="سوالات متداول"
        subtitle="پاسخ پرتکرارترین پرسش‌ها درباره خرید لاستیک از تایرستان."
        breadcrumb={[{ label: "سوالات متداول" }]}
      />
      <section className="section faq-page">
        <div className="container faq-page-inner">
          <FaqAccordion />
          <div className="faq-support">
            <span>
              <Icon name="headset" size={26} />
            </span>
            <div>
              <b>پاسخ سوال خود را پیدا نکردید؟</b>
              <p>کارشناسان تایرستان همه روزه از ۹ تا ۱۹ آماده پاسخ‌گویی هستند.</p>
              <div className="faq-support-actions">
                <a href="tel:02174836" className="btn btn-primary">
                  <Icon name="phone" size={17} /> ۰۲۱-۷۴۸۳۶
                </a>
                <a href="mailto:info@tirestan.com" className="btn btn-outline">
                  <Icon name="mail" size={17} /> ارسال ایمیل
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
