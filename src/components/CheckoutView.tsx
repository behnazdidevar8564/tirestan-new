"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/CartProvider";
import { Icon } from "@/components/Icon";
import { formatPrice } from "@/lib/format";

export function CheckoutView() {
  const { items, total } = useCart();
  const [done, setDone] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setDone(true);
  };

  if (done) {
    return (
      <section className="section">
        <div className="container empty-state">
          <span className="empty-icon success">
            <Icon name="check" size={40} />
          </span>
          <h2>سفارش شما ثبت شد</h2>
          <p>
            این یک نسخه نمایشی است و سفارش واقعی ثبت نمی‌شود. در نسخه نهایی، کد پیگیری از طریق
            پیامک ارسال خواهد شد.
          </p>
          <div className="empty-actions">
            <Link href="/tracking" className="btn btn-primary">
              پیگیری سفارش
            </Link>
            <Link href="/shop" className="btn btn-outline">
              بازگشت به فروشگاه
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section checkout-page">
      <div className="container">
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={submit}>
            <div className="form-card">
              <h2>
                <Icon name="user" size={20} /> اطلاعات خریدار
              </h2>
              <div className="form-grid">
                <label className="field">
                  <span>نام و نام خانوادگی</span>
                  <input required placeholder="مثلاً علی رضایی" />
                </label>
                <label className="field">
                  <span>شماره موبایل</span>
                  <input required type="tel" placeholder="۰۹۱۲۰۰۰۰۰۰۰" />
                </label>
                <label className="field">
                  <span>استان</span>
                  <input required placeholder="تهران" />
                </label>
                <label className="field">
                  <span>شهر</span>
                  <input required placeholder="تهران" />
                </label>
              </div>
              <label className="field">
                <span>نشانی کامل</span>
                <textarea required rows={3} placeholder="خیابان، کوچه، پلاک و واحد" />
              </label>
              <div className="form-grid">
                <label className="field">
                  <span>کد پستی</span>
                  <input placeholder="۱۰ رقم" inputMode="numeric" />
                </label>
                <label className="field">
                  <span>روش ارسال</span>
                  <select defaultValue="express">
                    <option value="express">ارسال سریع (۱ تا ۲ روز کاری)</option>
                    <option value="normal">ارسال عادی (۲ تا ۴ روز کاری)</option>
                    <option value="pickup">تحویل حضوری در فروشگاه</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="form-card">
              <h2>
                <Icon name="cart" size={20} /> روش پرداخت
              </h2>
              <label className="radio-card">
                <input type="radio" name="pay" defaultChecked />
                <span>
                  <b>پرداخت آنلاین</b>
                  <small>انتقال به درگاه امن بانکی</small>
                </span>
                <Icon name="shield" size={20} />
              </label>
              <label className="radio-card">
                <input type="radio" name="pay" />
                <span>
                  <b>پرداخت در محل</b>
                  <small>فقط برای تهران و با هماهنگی تلفنی</small>
                </span>
                <Icon name="pin" size={20} />
              </label>
            </div>

            <button type="submit" className="btn btn-primary btn-block checkout-submit">
              ثبت سفارش و پرداخت
            </button>
            <p className="summary-note">
              با ثبت سفارش، قوانین فروش و شرایط مرجوعی تایرستان را می‌پذیرید.
            </p>
          </form>

          <aside className="cart-summary checkout-summary">
            <h2>سفارش شما</h2>
            {items.length === 0 ? (
              <p className="checkout-empty">سبد خرید شما خالی است.</p>
            ) : (
              <ul className="checkout-lines">
                {items.map((line) => (
                  <li key={line.slug}>
                    <span>
                      {line.product.name}
                      <small>
                        {line.qty.toLocaleString("fa-IR")} × {line.product.size}
                      </small>
                    </span>
                    <b>{formatPrice(line.product.price * line.qty)}</b>
                  </li>
                ))}
              </ul>
            )}
            <div className="summary-row">
              <span>جمع کالاها</span>
              <b>{formatPrice(total)} ریال</b>
            </div>
            <div className="summary-row">
              <span>هزینه ارسال</span>
              <b className="free">رایگان</b>
            </div>
            <div className="summary-row summary-total">
              <span>مبلغ قابل پرداخت</span>
              <b>{formatPrice(total)} ریال</b>
            </div>
            <p className="summary-note">
              <Icon name="verified" size={15} /> همه محصولات با ضمانت اصالت ارسال می‌شوند.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
