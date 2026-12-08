"use client";

import Link from "next/link";
import { useState } from "react";
import { faqs } from "@/data/site";
import { Icon } from "./Icon";

export function FaqAccordion({ items = faqs }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.q}>
            <button
              className="faq-question"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              <span className="faq-icon">
                <Icon name="chevron" size={18} />
              </span>
              <span>{item.q}</span>
            </button>
            <div className="faq-answer" hidden={!isOpen}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
      <p className="faq-more">
        پاسخ سوال خود را پیدا نکردید؟{" "}
        <Link href="/contact">با کارشناسان تایرستان تماس بگیرید</Link>
      </p>
    </div>
  );
}
