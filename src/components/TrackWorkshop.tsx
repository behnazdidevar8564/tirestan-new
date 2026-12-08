"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { workshopServices } from "@/data/site";
import { Icon } from "./Icon";

const icons = {
  wrench: "wrench",
  gauge: "gauge",
  align: "align",
  search: "search",
} as const;

export function TrackWorkshop() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (phone) params.set("phone", phone);
    if (code) params.set("code", code);
    router.push(`/tracking${params.size ? `?${params}` : ""}`);
  };

  return (
    <section className="section track-section">
      <div className="container track-grid">
        <div className="track-card">
          <div className="track-head">
            <span className="track-icon">
              <Icon name="search" size={22} />
            </span>
            <div>
              <h2>پیگیری سریع سفارش تایرستان</h2>
              <p>با شماره موبایل یا کد سفارش، وضعیت ارسال و تحویل را ببینید.</p>
            </div>
          </div>
          <form className="track-form" onSubmit={submit}>
            <label className="field">
              <span>شماره موبایل ثبت‌شده</span>
              <input
                type="tel"
                inputMode="numeric"
                placeholder="۰۹۱۲۰۰۰۰۰۰۰"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>
            <label className="field">
              <span>کد سفارش</span>
              <input
                type="text"
                placeholder="مثلاً TS-۱۲۳۴۵"
                value={code}
                onChange={(event) => setCode(event.target.value)}
              />
            </label>
            <button type="submit" className="btn btn-dark">
              استعلام وضعیت سفارش
              <Icon name="search" size={18} />
            </button>
          </form>
          <p className="track-note">
            <Icon name="clock" size={15} /> پاسخ‌گویی شنبه تا پنجشنبه، ۹ تا ۱۹
          </p>
        </div>

        <div className="workshop-card">
          <div className="workshop-head">
            <span className="section-kicker">خدمات پس از خرید</span>
            <h2>مرکز تخصصی تعویض و بالانس تایرستان</h2>
            <p>
              نصب، بالانس، باد نیتروژن و تنظیم فرمان با تجهیزات به‌روز؛ در تعمیرگاه اختصاصی یا
              به‌صورت سیار در محل شما.
            </p>
          </div>
          <div className="workshop-grid">
            {workshopServices.map((service) => (
              <div className="workshop-item" key={service.title}>
                <span>
                  <Icon name={icons[service.icon as keyof typeof icons]} size={20} />
                </span>
                <div>
                  <b>{service.title}</b>
                  <p>{service.text}</p>
                </div>
              </div>
            ))}
          </div>
          <a className="btn btn-outline" href="tel:02174836">
            <Icon name="phone" size={18} /> رزرو نوبت خدمات
          </a>
        </div>
      </div>
    </section>
  );
}
