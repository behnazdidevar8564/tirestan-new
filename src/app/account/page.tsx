import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { AccountForms } from "@/components/AccountForms";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "حساب کاربری",
  description: "ورود و ثبت‌نام در حساب کاربری تایرستان.",
};

export default function AccountPage() {
  return (
    <>
      <PageHero
        title="حساب کاربری"
        subtitle="برای پیگیری سفارش‌ها و خرید سریع‌تر وارد شوید."
        breadcrumb={[{ label: "حساب کاربری" }]}
      />
      <section className="section account-page">
        <div className="container account-layout">
          <AccountForms />
          <aside className="account-aside">
            <div className="aside-card">
              <h3>مزایای حساب تایرستان</h3>
              <ul className="account-list">
                <li>
                  <Icon name="check" size={16} /> مشاهده تاریخچه سفارش‌ها
                </li>
                <li>
                  <Icon name="check" size={16} /> ذخیره سایز خودرو برای خرید بعدی
                </li>
                <li>
                  <Icon name="check" size={16} /> اطلاع از تخفیف‌های ویژه
                </li>
                <li>
                  <Icon name="check" size={16} /> پیگیری وضعیت ارسال
                </li>
              </ul>
            </div>
            <div className="aside-cta">
              <Icon name="headset" size={26} />
              <b>نیاز به کمک دارید؟</b>
              <p>کارشناسان ما همه روزه ۹ تا ۱۹ پاسخ می‌دهند.</p>
              <a href="tel:02174836" className="btn btn-light">
                ۰۲۱-۷۴۸۳۶
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
