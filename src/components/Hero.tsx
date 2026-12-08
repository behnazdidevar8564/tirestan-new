"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { TireArt } from "./TireArt";

const widths = ["۱۴۵", "۱۵۵", "۱۶۵", "۱۷۵", "۱۸۵", "۱۹۵", "۲۰۵", "۲۱۵", "۲۲۵", "۲۳۵", "۲۴۵", "۲۶۵", "۲۸۵"];
const ratios = ["۳۰", "۳۵", "۴۰", "۴۵", "۵۰", "۵۵", "۶۰", "۶۵", "۷۰", "۷۵", "۸۰", "۸۵"];
const diameters = ["۱۳", "۱۴", "۱۵", "۱۶", "۱۷", "۱۸", "۱۹", "۲۰", "۲۱", "۲۲"];
const cars = [
  "پژو ۲۰۶",
  "پژو پارس",
  "سمند",
  "دنا پلاس",
  "تارا",
  "شاهین",
  "کوییک",
  "تیبا",
  "ساینا",
  "رانا",
  "هایما S7",
  "کوییک S",
  "دنا",
  "اردیس",
];

export function Hero() {
  const router = useRouter();
  const [tab, setTab] = useState<"size" | "car">("size");
  const [width, setWidth] = useState("");
  const [ratio, setRatio] = useState("");
  const [diameter, setDiameter] = useState("");
  const [car, setCar] = useState(cars[0]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (tab === "car") {
      router.push(`/shop?q=${encodeURIComponent(car)}`);
      return;
    }
    const params = new URLSearchParams();
    if (width) params.set("width", width);
    if (ratio) params.set("ratio", ratio);
    if (diameter) params.set("diameter", diameter);
    router.push(`/shop${params.size ? `?${params}` : ""}`);
  };

  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-panel">
          <div className="hero-panel-head">
            <span className="hero-eyebrow">تایرستان | انتخاب مطمئن</span>
            <h1>لاستیک مناسب خودروی خود را پیدا کنید</h1>
          </div>

          <div className="hero-tabs" role="tablist" aria-label="روش جستجو">
            <button
              role="tab"
              aria-selected={tab === "size"}
              className={tab === "size" ? "is-active" : ""}
              onClick={() => setTab("size")}
            >
              بر اساس سایز تایر
            </button>
            <button
              role="tab"
              aria-selected={tab === "car"}
              className={tab === "car" ? "is-active" : ""}
              onClick={() => setTab("car")}
            >
              بر اساس نوع خودرو
            </button>
          </div>

          <form onSubmit={submit} className="hero-form">
            {tab === "size" ? (
              <>
                <label className="field">
                  <span>پهنای لاستیک (میلی‌متر)</span>
                  <select value={width} onChange={(event) => setWidth(event.target.value)}>
                    <option value="">انتخاب کنید</option>
                    {widths.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevron" size={18} className="field-caret" />
                </label>
                <label className="field">
                  <span>نسبت پهنا به ارتفاع</span>
                  <select value={ratio} onChange={(event) => setRatio(event.target.value)}>
                    <option value="">انتخاب کنید</option>
                    {ratios.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevron" size={18} className="field-caret" />
                </label>
                <label className="field">
                  <span>قطر رینگ (اینچ)</span>
                  <select value={diameter} onChange={(event) => setDiameter(event.target.value)}>
                    <option value="">انتخاب کنید</option>
                    {diameters.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevron" size={18} className="field-caret" />
                </label>
              </>
            ) : (
              <label className="field">
                <span>خودروی خود را انتخاب کنید</span>
                <select value={car} onChange={(event) => setCar(event.target.value)}>
                  {cars.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <Icon name="chevron" size={18} className="field-caret" />
              </label>
            )}

            <button type="submit" className="btn btn-primary hero-submit">
              <Icon name="search" size={20} />
              جستجوی لاستیک
            </button>
          </form>

          <div className="hero-help">
            <a href="/size-guide">
              <Icon name="wheel" size={17} /> راهنمای خواندن سایز لاستیک
            </a>
            <span>مشاوره رایگان: ۰۲۱-۷۴۸۳۶</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-art-glow" />
          <TireArt variant="angle" className="hero-tire" accent="#ef4444" />
          <div className="hero-art-card">
            <b>+۱۲٬۸۰۰</b>
            <span>خرید موفق در تایرستان</span>
          </div>
          <div className="hero-art-badge">
            <Icon name="shield" size={22} />
            <div>
              <b>ضمانت اصالت</b>
              <span>تاریخ تولید معتبر</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
