import Link from "next/link";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import { features } from "@/data/site";

const iconMap = {
  shield: "shield",
  verified: "verified",
  wrench: "wrench",
  bolt: "bolt",
  headset: "headset",
  return: "return",
} as const;

export function WhySection() {
  return (
    <section className="section why-section">
      <div className="container">
        <SectionHead
          kicker="تجربه خرید مطمئن"
          title="چرا خرید لاستیک از تایرستان؟"
          text="بیش از یک دهه تجربه در تأمین لاستیک و رینگ؛ با تمرکز بر اصالت کالا، قیمت شفاف و خدمات پس از فروش."
        />
        <div className="feature-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <span className="feature-icon">
                <Icon name={iconMap[feature.icon as keyof typeof iconMap]} size={26} />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
        <div className="why-cta">
          <p>سوالی درباره انتخاب سایز یا برند دارید؟ کارشناسان ما رایگان راهنمایی می‌کنند.</p>
          <Link href="/contact" className="btn btn-outline">
            <Icon name="headset" size={18} /> درخواست مشاوره
          </Link>
        </div>
      </div>
    </section>
  );
}
