import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "راهنمای انتخاب سایز لاستیک",
  description: "آموزش خواندن کد سایز لاستیک، شاخص بار و کد سرعت همراه با جدول سایزهای رایج.",
};

const rows = [
  { size: "175/70R13", cars: "پراید، تیبا، ساینا", note: "سایز رایج شهری" },
  { size: "185/65R15", cars: "پژو ۲۰۶ تیپ ۵، رانا، کوییک", note: "پرفروش‌ترین سایز" },
  { size: "195/65R15", cars: "سمند، پژو پارس، دنا", note: "سواری خانوادگی" },
  { size: "205/55R16", cars: "پژو ۲۰۷، تارا، شاهین", note: "متعادل و کم‌صدا" },
  { size: "215/60R16", cars: "شاسی‌بلندهای کامپکت", note: "مناسب سفر" },
  { size: "225/65R17", cars: "اسپورتیج، توسان، هایما", note: "چهارفصل" },
  { size: "265/65R17", cars: "لندکروزر، پاترول، آفرود", note: "گل‌جنگی AT" },
  { size: "195/70R15C", cars: "وانت‌های باری سبک", note: "تحمل بار بالا" },
];

export default function SizeGuidePage() {
  return (
    <>
      <PageHero
        title="راهنمای انتخاب سایز لاستیک"
        subtitle="با خواندن کد روی دیواره لاستیک، دقیقاً بدانید چه سایزی برای خودروی شما مناسب است."
        breadcrumb={[{ label: "راهنمای سایز" }]}
      />

      <section className="section size-page">
        <div className="container">
          <div className="size-hero">
            <div className="size-explain">
              <span className="section-kicker">آموزش سریع</span>
              <h2>کد سایز لاستیک را چطور بخوانیم؟</h2>
              <p>
                سایز لاستیک معمولاً به شکل <b>۲۰۵/۵۵R16</b> نوشته می‌شود. عدد اول عرض لاستیک
                به میلی‌متر است، عدد دوم نسبت ارتفاع دیواره به عرض (به درصد) و عدد بعد از R قطر
                رینگ به اینچ است.
              </p>
              <ul className="size-legend">
                <li>
                  <b>۲۰۵</b>
                  <span>عرض لاستیک (میلی‌متر)</span>
                </li>
                <li>
                  <b>۵۵</b>
                  <span>نسبت ارتفاع به عرض (٪)</span>
                </li>
                <li>
                  <b>R</b>
                  <span>ساختار رادیال</span>
                </li>
                <li>
                  <b>۱۶</b>
                  <span>قطر رینگ (اینچ)</span>
                </li>
              </ul>
              <p className="size-tip">
                <Icon name="shield" size={17} /> همیشه سایزهای تأییدشده سازنده خودرو را مبنا
                بگیرید؛ تغییر سایز بدون مشاوره می‌تواند روی ایمنی و کیلومترشمار اثر بگذارد.
              </p>
              <Link href="/shop" className="btn btn-primary">
                جستجو بر اساس سایز
              </Link>
            </div>

            <div className="size-visual">
              <svg viewBox="0 0 360 300" role="img" aria-label="نمودار اجزای سایز لاستیک">
                <defs>
                  <linearGradient id="sizeTire" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#0b1c30" />
                  </linearGradient>
                </defs>
                <circle cx="180" cy="150" r="112" fill="url(#sizeTire)" />
                <circle cx="180" cy="150" r="112" fill="none" stroke="#1e293b" strokeWidth="12" strokeDasharray="10 6" />
                <circle cx="180" cy="150" r="78" fill="#94a3b8" />
                <circle cx="180" cy="150" r="68" fill="#1e293b" />
                {Array.from({ length: 8 }, (_, i) => (
                  <rect key={i} x="177" y="82" width="6" height="32" rx="3" fill="#cbd5e1" transform={`rotate(${i * 45} 180 150)`} />
                ))}
                <circle cx="180" cy="150" r="14" fill="#cbd5e1" />
                <line x1="180" y1="150" x2="330" y2="60" stroke="#af101a" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="180" y1="150" x2="60" y2="272" stroke="#af101a" strokeWidth="1.5" strokeDasharray="4 4" />
                <g fill="#0b1c30" fontFamily="inherit" fontSize="13" fontWeight="700">
                  <rect x="232" y="32" width="96" height="30" rx="8" fill="#fff" stroke="#fecaca" />
                  <text x="280" y="52" textAnchor="middle" fill="#af101a">
                    عرض ۲۰۵
                  </text>
                  <rect x="16" y="262" width="122" height="30" rx="8" fill="#fff" stroke="#fecaca" />
                  <text x="77" y="282" textAnchor="middle" fill="#af101a">
                    نسبت ۵۵
                  </text>
                  <rect x="222" y="126" width="112" height="30" rx="8" fill="#fff" stroke="#cbd5e1" />
                  <text x="278" y="146" textAnchor="middle">
                    رینگ ۱۶ اینچ
                  </text>
                </g>
              </svg>
            </div>
          </div>

          <div className="size-table-card">
            <h2>سایزهای پرکاربرد در بازار ایران</h2>
            <p>این جدول راهنمای کلی است؛ سایز دقیق خودرو را از دفترچه راهنما یا دیواره تایر فعلی بردارید.</p>
            <div className="table-scroll">
              <table className="size-table">
                <thead>
                  <tr>
                    <th>سایز</th>
                    <th>خودروهای رایج</th>
                    <th>ویژگی</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.size}>
                      <td>
                        <b>{row.size}</b>
                      </td>
                      <td>{row.cars}</td>
                      <td>{row.note}</td>
                      <td>
                        <Link href={`/shop?q=${encodeURIComponent(row.size)}`}>مشاهده</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
