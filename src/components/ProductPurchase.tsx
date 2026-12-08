"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { Icon } from "./Icon";

export function ProductPurchase({ slug, max = 20 }: { slug: string; max?: number }) {
  const { add } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(2);

  return (
    <div className="purchase-box">
      <div className="purchase-qty">
        <span>تعداد حلقه</span>
        <div className="qty qty-lg">
          <button onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="کاهش">
            −
          </button>
          <span>{qty.toLocaleString("fa-IR")}</span>
          <button onClick={() => setQty((value) => Math.min(max, value + 1))} aria-label="افزایش">
            +
          </button>
        </div>
      </div>
      <div className="purchase-buttons">
        <button className="btn btn-primary" onClick={() => add(slug, qty)}>
          <Icon name="cart" size={19} /> افزودن به سبد خرید
        </button>
        <button
          className="btn btn-outline"
          onClick={() => {
            add(slug, qty);
            router.push("/cart");
          }}
        >
          خرید سریع
        </button>
      </div>
    </div>
  );
}
