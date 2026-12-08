"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form className="contact-form form-card" onSubmit={submit}>
      <h2>
        <Icon name="mail" size={20} /> ارسال پیام به تایرستان
      </h2>
      <div className="form-grid">
        <label className="field">
          <span>نام و نام خانوادگی</span>
          <input required placeholder="نام شما" />
        </label>
        <label className="field">
          <span>شماره تماس</span>
          <input required type="tel" placeholder="۰۹۱۲۰۰۰۰۰۰۰" />
        </label>
      </div>
      <label className="field">
        <span>موضوع پیام</span>
        <input placeholder="مثلاً مشاوره انتخاب سایز" />
      </label>
      <label className="field">
        <span>متن پیام</span>
        <textarea required rows={5} placeholder="پیام خود را بنویسید…" />
      </label>
      <button type="submit" className="btn btn-primary">
        ارسال پیام
      </button>
      {sent && (
        <p className="form-message success">
          <Icon name="check" size={15} /> پیام شما ثبت شد؛ این نسخه نمایشی است و پیامی ارسال
          نمی‌شود.
        </p>
      )}
    </form>
  );
}
