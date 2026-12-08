import Link from "next/link";
import { brands } from "@/data/catalog";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const quickLinks = [
  { label: "خرید لاستیک", href: "/shop" },
  { label: "راهنمای خرید لاستیک", href: "/buying-guide" },
  { label: "لاستیک زمستانی", href: "/winter-tires" },
  { label: "لاستیک آفرود", href: "/offroad-tires" },
  { label: "بالانس چرخ", href: "/wheel-balancing" },
  { label: "لاستیک ایرانی", href: "/product-category/irani" },
  { label: "راهنمای انتخاب سایز", href: "/size-guide" },
  { label: "مجله و راهنما", href: "/blog" },
  { label: "خدمات تعویض و بالانس", href: "/services" },
];

const serviceLinks = [
  { label: "پیگیری سفارش", href: "/tracking" },
  { label: "شرایط مرجوعی", href: "/faq" },
  { label: "سوالات متداول", href: "/faq" },
  { label: "حریم خصوصی", href: "/privacy" },
  { label: "تماس با ما", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="container footer-grid">
          <div className="footer-about">
            <Logo />
            <p>
              تایرستان مرجع تخصصی تأمین و فروش آنلاین لاستیک و رینگ خودرو است؛ با تمرکز بر
              اصالت کالا، تاریخ تولید معتبر و مشاوره فنی رایگان برای انتخاب درست سایز.
            </p>
            <div className="footer-badges">
              <span>
                <Icon name="shield" size={18} /> ضمانت اصالت
              </span>
              <span>
                <Icon name="return" size={18} /> ۲۴ ساعت مرجوعی
              </span>
              <span>
                <Icon name="bolt" size={18} /> ارسال سریع
              </span>
            </div>
            <div className="footer-socials">
              <a href="https://instagram.com" aria-label="اینستاگرام" target="_blank" rel="noreferrer">
                <Icon name="instagram" size={20} />
              </a>
              <a href="https://t.me" aria-label="تلگرام" target="_blank" rel="noreferrer">
                <Icon name="telegram" size={20} />
              </a>
              <a href="https://wa.me/982174836" aria-label="واتساپ" target="_blank" rel="noreferrer">
                <Icon name="whatsapp" size={20} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>دسترسی سریع</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>خدمات مشتریان</h4>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>برندهای محبوب</h4>
            <ul>
              {brands.slice(0, 6).map((brand) => (
                <li key={brand.slug}>
                  <Link href={`/brand/${brand.slug}`}>{brand.fa}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4>تماس با تایرستان</h4>
            <p>
              <Icon name="pin" size={18} />
              تهران، بزرگراه رسالت، مجتمع تایرستان
            </p>
            <a href="tel:02174836">
              <Icon name="phone" size={18} />
              ۰۲۱-۷۴۸۳۶ و ۰۲۱-۷۴۲۱۸۰۰۰
            </a>
            <a href="mailto:info@tirestan.com">
              <Icon name="mail" size={18} />
              info@tirestan.com
            </a>
            <div className="footer-hours">
              <Icon name="clock" size={18} />
              <span>
                شنبه تا پنجشنبه ۹ تا ۱۹
                <br />
                جمعه‌ها ۹ تا ۱۳
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© ۱۴۰۵ تایرستان — همه حقوق محفوظ است.</p>
          <div className="payment-badges">
            <span>پرداخت امن شاپرک</span>
            <span>فاکتور رسمی</span>
            <span>ضمانت بازگشت وجه</span>
          </div>
        </div>
      </div>

      <a href="tel:02174836" className="expert-tab" aria-label="تماس با کارشناسان">
        <Icon name="headset" size={22} />
        <span>تماس با کارشناسان</span>
      </a>
    </footer>
  );
}
