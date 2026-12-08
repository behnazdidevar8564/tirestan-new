"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { Icon } from "@/components/Icon";
import { TireArt } from "@/components/TireArt";
import { formatPrice } from "@/lib/format";

export function CartView() {
  const { items, total, remove, setQty, clear } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  const count = items.reduce((sum, line) => sum + line.qty, 0);

  if (items.length === 0) {
    return (
      <section className="section">
        <div className="container empty-state cart-empty-page">
          <span className="empty-icon">
            <Icon name="cart" size={44} />
          </span>
          <h2>سبد خرید شما خالی است</h2>
          <p>محصولات مورد نظر خود را انتخاب کنید تا اینجا نمایش داده شوند.</p>
          <div className="empty-actions">
            <Link href="/shop" className="btn btn-primary">
              مشاهده محصولات
            </Link>
            <Link href="/size-guide" className="btn btn-outline">
              راهنمای انتخاب سایز
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section cart-page">
      <div className="container">
        <div className="cart-layout">
          <div className="cart-main">
            <div className="cart-table-head">
              <span>محصول</span>
              <span>قیمت واحد</span>
              <span>تعداد</span>
              <span>جمع</span>
              <span />
            </div>
            {items.map((line) => (
              <div className="cart-row" key={line.slug}>
                <div className="cart-product">
                  <span className="cart-product-thumb">
                    <TireArt variant={line.product.art} />
                  </span>
                  <div>
                    <Link href={`/product/${line.slug}`}>{line.product.name}</Link>
                    <small>سایز {line.product.size} — تولید {line.product.year}</small>
                  </div>
                </div>
                <span className="cart-unit">{formatPrice(line.product.price)} ریال</span>
                <div className="qty">
                  <button onClick={() => setQty(line.slug, line.qty - 1)} aria-label="کاهش">−</button>
                  <span>{line.qty.toLocaleString("fa-IR")}</span>
                  <button onClick={() => setQty(line.slug, line.qty + 1)} aria-label="افزایش">+</button>
                </div>
                <b className="cart-line-total">{formatPrice(line.product.price * line.qty)} ریال</b>
                <button className="cart-remove" onClick={() => remove(line.slug)} aria-label="حذف محصول">
                  <Icon name="trash" size={18} />
                </button>
              </div>
            ))}
            <div className="cart-actions">
              <button className="link-more" onClick={clear}>
                <Icon name="trash" size={15} /> خالی کردن سبد
              </button>
              <Link href="/shop" className="link-more">
                <Icon name="chevron" size={15} /> ادامه خرید
              </Link>
            </div>
          </div>

          <aside className="cart-summary">
            <h2>خلاصه سفارش</h2>
            <div className="summary-row">
              <span>تعداد اقلام</span>
              <b>{count.toLocaleString("fa-IR")} حلقه</b>
            </div>
            <div className="summary-row">
              <span>جمع کل</span>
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

            <form
              className="coupon-form"
              onSubmit={(event) => {
                event.preventDefault();
                setCouponMessage(
                  coupon.trim() ? "کد تخفیف در این نسخه نمایشی فعال نیست." : "کد تخفیف را وارد کنید.",
                );
              }}
            >
              <input
                value={coupon}
                onChange={(event) => setCoupon(event.target.value)}
                placeholder="کد تخفیف"
                aria-label="کد تخفیف"
              />
              <button type="submit" className="btn btn-outline">
                اعمال
              </button>
            </form>
            {couponMessage && <p className="coupon-message">{couponMessage}</p>}

            <Link href="/checkout" className="btn btn-primary btn-block">
              ادامه و تکمیل سفارش
            </Link>
            <p className="summary-note">
              <Icon name="shield" size={15} /> پرداخت امن؛ اطلاعات شما محفوظ است.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
