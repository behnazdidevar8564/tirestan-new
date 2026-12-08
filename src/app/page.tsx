import Link from "next/link";
import { Icon } from "@/components/Icon";
import { faqs } from "@/data/site";
import { products } from "@/data/catalog";
import { Hero } from "@/components/Hero";
import { CategoryGrid } from "@/components/CategoryGrid";
import { ProductCarousel } from "@/components/ProductCarousel";
import { CarTypeBanners } from "@/components/CarTypeBanners";
import { WhySection } from "@/components/WhySection";
import { Testimonials } from "@/components/Testimonials";
import { TrackWorkshop } from "@/components/TrackWorkshop";
import { BrandStrip } from "@/components/BrandStrip";
import { BlogSection } from "@/components/BlogSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SectionHead } from "@/components/SectionHead";

const bestSellers = products.filter((product) => product.featured).slice(0, 8);
const newest = products.filter((product) => product.isNew || product.oldPrice || product.badges.length).slice(0, 8);

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="trust-strip">
        <div className="container trust-strip-inner">
          <span>
            <Icon name="verified" size={20} /> ضمانت اصالت کالا
          </span>
          <span>
            <Icon name="bolt" size={20} /> ارسال روز بعد
          </span>
          <span>
            <Icon name="headset" size={20} /> مشاوره تخصصی رایگان
          </span>
          <span>
            <Icon name="return" size={20} /> ۲۴ ساعت مرجوعی
          </span>
        </div>
      </div>

      <CategoryGrid />

      <section className="section product-section product-section-best">
        <div className="container">
          <SectionHead
            kicker="پرفروش‌ترین‌ها"
            title="محبوب‌ترین لاستیک‌های بازار"
            text="انتخاب خریداران تایرستان در سایزهای پرتقاضا؛ همراه با ضمانت اصالت و تاریخ تولید معتبر."
            href="/shop?sort=popular"
            linkLabel="مشاهده همه محصولات"
          />
          <ProductCarousel products={bestSellers} />
        </div>
      </section>

      <CarTypeBanners />

      <section className="section product-section">
        <div className="container">
          <SectionHead
            kicker="تازه‌ها و پیشنهادها"
            title="جدیدترین لاستیک‌ها و تخفیف‌های ویژه"
            text="مدل‌های تازه‌وارد و پیشنهادهای محدود این هفته؛ قبل از پایان موجودی انتخاب کنید."
            href="/shop?sort=new"
            linkLabel="مشاهده جدیدترین‌ها"
          />
          <ProductCarousel products={newest} />
        </div>
      </section>

      <WhySection />
      <Testimonials />
      <TrackWorkshop />
      <BrandStrip />
      <BlogSection />

      <section className="section faq-section">
        <div className="container faq-grid">
          <div className="faq-intro">
            <SectionHead
              kicker="پرسش‌های متداول"
              title="سوالات متداول خریداران تایرستان"
              text="پاسخ کوتاه به پرتکرارترین پرسش‌ها درباره خرید، ارسال و خدمات نصب."
              align="start"
            />
            <div className="faq-side-card">
              <Icon name="headset" size={26} />
              <div>
                <b>هنوز سوال دارید؟</b>
                <p>کارشناسان تایرستان همه روزه از ۹ تا ۱۹ پاسخ می‌دهند.</p>
                <a href="tel:02174836">۰۲۱-۷۴۸۳۶</a>
              </div>
            </div>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="seo-block">
        <div className="container">
          <h2>خرید لاستیک و رینگ از تایرستان</h2>
          <p>
            تایرستان با تمرکز بر تأمین لاستیک اصل و ارائه مشاوره تخصصی، به شما کمک می‌کند سایز
            درست و برند مناسب خودروی خود را انتخاب کنید. در فهرست محصولات، انواع لاستیک سواری،
            شاسی‌بلند، وانت و ون، باری، راه‌سازی، کشاورزی و رینگ چرخ با مشخصات کامل شامل سایز،
            شاخص بار، کد سرعت و تاریخ تولید درج شده است.
          </p>
          <p>
            برای خرید مطمئن، ابتدا سایز لاستیک فعلی خود را از دیواره تایر یا دفترچه راهنمای خودرو
            بردارید و سپس با استفاده از جستجوی سایز، مدل‌های موجود را مقایسه کنید. همه سفارش‌ها
            با فاکتور رسمی ارسال می‌شوند و امکان پیگیری وضعیت ارسال از صفحه پیگیری سفارش وجود دارد.
          </p>
          <div className="seo-links">
            <Link href="/product-category/passenger-tire">لاستیک سواری</Link>
            <Link href="/product-category/suv-tire">لاستیک شاسی‌بلند</Link>
            <Link href="/product-category/van-pickup-tire">لاستیک وانت و ون</Link>
            <Link href="/product-category/tbr">لاستیک باری</Link>
            <Link href="/product-category/irani">لاستیک ایرانی</Link>
            <Link href="/product-category/wheel">رینگ چرخ</Link>
          </div>
        </div>
      </section>
    </>
  );
}
