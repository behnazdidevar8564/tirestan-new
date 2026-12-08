"use client";

import Link from "next/link";
import { useState } from "react";
import { brands, type Product } from "@/data/catalog";
import { formatPrice, formatRating } from "@/lib/format";
import { BrandMark } from "./BrandMark";
import { Icon } from "./Icon";
import { TireArt } from "./TireArt";
import { useCart } from "./CartProvider";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const brand = brands.find((item) => item.slug === product.brand);
  const [qty, setQty] = useState(2);
  const { add } = useCart();

  return (
    <article className={`product-card ${compact ? "product-card-compact" : ""}`}>
      <div className="product-brand">{brand && <BrandMark name={brand.name} color={brand.color} />}</div>

      <div className="product-media">
        {product.badges.length > 0 && (
          <div className="product-badges">
            {product.badges.map((badge) => (
              <span key={badge} className={badge === "ایرانی" ? "badge badge-green" : "badge"}>
                {badge}
              </span>
            ))}
          </div>
        )}
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <TireArt variant={product.art} accent={brand?.color || "#af101a"} className="product-tire" />
        </Link>
      </div>

      <div className="product-body">
        <h3 className="product-title">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        <div className="product-stars" aria-label={`امتیاز ${product.rating} از ۵`}>
          <span className="stars">
            {Array.from({ length: 5 }, (_, index) => (
              <Icon
                key={index}
                name="star"
                size={13}
                className={index < Math.round(product.rating) ? "star-on" : "star-off"}
              />
            ))}
          </span>
          <b>{formatRating(product.rating)}</b>
          <small>({product.reviews.toLocaleString("fa-IR")} نظر)</small>
        </div>

        <div className="product-meta">
          <span>
            <Icon name="wheel" size={15} /> سایز: {product.size}
          </span>
          <span>
            <Icon name="gauge" size={15} /> شاخص: {product.loadIndex} {product.speed}
          </span>
          <span>
            <Icon name="calendar" size={15} /> تولید: {product.year}
          </span>
        </div>

        <div className="product-price-row">
          <span className="price-label">قیمت هر حلقه</span>
          <div className="price-block">
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
            <b className="price">
              {formatPrice(product.price)} <small>ریال</small>
            </b>
          </div>
        </div>

        <div className="product-actions">
          <button className="btn btn-primary buy-btn" onClick={() => add(product.slug, qty)}>
            <Icon name="cart" size={18} />
            خرید محصول
          </button>
          <div className="qty">
            <button onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="کاهش تعداد">
              −
            </button>
            <span>{qty.toLocaleString("fa-IR")}</span>
            <button onClick={() => setQty((value) => Math.min(20, value + 1))} aria-label="افزایش تعداد">
              +
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
