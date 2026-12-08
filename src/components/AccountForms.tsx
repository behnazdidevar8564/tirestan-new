"use client";

import { useState } from "react";
import { Icon } from "./Icon";

export function AccountForms() {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [message, setMessage] = useState("");

  return (
    <div className="account-card">
      <div className="account-tabs">
        <button className={tab === "login" ? "is-active" : ""} onClick={() => setTab("login")}>
          ورود
        </button>
        <button className={tab === "register" ? "is-active" : ""} onClick={() => setTab("register")}>
          ثبت‌نام
        </button>
      </div>

      <form
        className="account-form"
        onSubmit={(event) => {
          event.preventDefault();
          setMessage("این نسخه نمایشی است؛ ورود واقعی انجام نمی‌شود.");
        }}
      >
        {tab === "register" && (
          <label className="field">
            <span>نام و نام خانوادگی</span>
            <input required placeholder="نام کامل" />
          </label>
        )}
        <label className="field">
          <span>شماره موبایل یا ایمیل</span>
          <input required placeholder="۰۹۱۲۰۰۰۰۰۰۰" />
        </label>
        <label className="field">
          <span>رمز عبور</span>
          <input required type="password" placeholder="••••••••" />
        </label>
        {tab === "login" && (
          <div className="account-row">
            <label className="check-line">
              <input type="checkbox" /> مرا به خاطر بسپار
            </label>
            <span className="link-more">فراموشی رمز عبور</span>
          </div>
        )}
        <button type="submit" className="btn btn-primary btn-block">
          {tab === "login" ? "ورود به حساب" : "ساخت حساب کاربری"}
        </button>
        {message && <p className="form-message">{message}</p>}
      </form>

      <div className="account-benefits">
        <span>
          <Icon name="cart" size={17} /> پیگیری آسان سفارش‌ها
        </span>
        <span>
          <Icon name="shield" size={17} /> نگهداری امن اطلاعات
        </span>
        <span>
          <Icon name="bolt" size={17} /> خرید سریع‌تر در دفعات بعد
        </span>
      </div>
    </div>
  );
}
