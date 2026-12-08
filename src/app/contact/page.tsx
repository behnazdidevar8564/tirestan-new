import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "راه‌های تماس با تایرستان، آدرس فروشگاه و ساعات پاسخ‌گویی.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="تماس با تایرستان"
        subtitle="برای مشاوره خرید، پیگیری سفارش یا هماهنگی خدمات نصب با ما در ارتباط باشید."
        breadcrumb={[{ label: "تماس با ما" }]}
      />

      <section className="section contact-page">
        <div className="container contact-layout">
          <div className="contact-info">
            <div className="contact-card">
              <span>
                <Icon name="phone" size={22} />
              </span>
              <div>
                <b>تلفن فروش و پشتیبانی</b>
                <a href="tel:02174836">۰۲۱-۷۴۸۳۶</a>
                <a href="tel:02174218000">۰۲۱-۷۴۲۱۸۰۰۰</a>
              </div>
            </div>
            <div className="contact-card">
              <span>
                <Icon name="mail" size={22} />
              </span>
              <div>
                <b>ایمیل</b>
                <a href="mailto:info@tirestan.com">info@tirestan.com</a>
                <a href="mailto:sales@tirestan.com">sales@tirestan.com</a>
              </div>
            </div>
            <div className="contact-card">
              <span>
                <Icon name="pin" size={22} />
              </span>
              <div>
                <b>نشانی فروشگاه</b>
                <p>تهران، بزرگراه رسالت، مجتمع تایرستان، پلاک ۱۲</p>
              </div>
            </div>
            <div className="contact-card">
              <span>
                <Icon name="clock" size={22} />
              </span>
              <div>
                <b>ساعات کاری</b>
                <p>شنبه تا پنجشنبه ۹ تا ۱۹ — جمعه ۹ تا ۱۳</p>
              </div>
            </div>
            <div className="contact-map">
              <Icon name="pin" size={30} />
              <span>نقشه موقعیت فروشگاه</span>
              <small>تهران، بزرگراه رسالت</small>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
