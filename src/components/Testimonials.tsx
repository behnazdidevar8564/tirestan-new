import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import { testimonials } from "@/data/site";

export function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <SectionHead
          kicker="نظر خریداران"
          title="تجربه خریداران تایرستان"
          text="امتیاز ۴.۹ از ۵ بر اساس بیش از ۱۲٬۸۰۰ سفارش ثبت‌شده."
        />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <figure className="testimonial-card" key={item.name}>
              <div className="testimonial-top">
                <span className="stars" aria-label={`${item.stars} از ۵ ستاره`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <Icon key={index} name="star" size={15} className="star-on" />
                  ))}
                </span>
                <span className="testimonial-time">{item.time}</span>
              </div>
              <span className="testimonial-car">
                <Icon name="car" size={16} /> {item.car}
              </span>
              <blockquote>{item.text}</blockquote>
              <figcaption>
                <span className="avatar">{item.avatar}</span>
                <span className="testimonial-person">
                  <b>{item.name}</b>
                  <small>{item.city}</small>
                </span>
                <span className="verified-buy">
                  <Icon name="check" size={13} /> خریدار تأییدشده
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
