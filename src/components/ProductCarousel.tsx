"use client";

import { useRef } from "react";
import type { Product } from "@/data/catalog";
import { Icon } from "./Icon";
import { ProductCard } from "./ProductCard";

export function ProductCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const node = trackRef.current;
    if (!node) return;
    const amount = Math.min(node.clientWidth * 0.8, 720);
    node.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <div className="product-carousel">
      <button className="carousel-arrow carousel-prev" onClick={() => scroll(1)} aria-label="محصولات قبلی">
        <Icon name="chevron" size={20} />
      </button>
      <div className="product-carousel-track" ref={trackRef}>
        {products.map((product) => (
          <div className="product-carousel-item" key={product.slug}>
            <ProductCard product={product} compact />
          </div>
        ))}
      </div>
      <button className="carousel-arrow carousel-next" onClick={() => scroll(-1)} aria-label="محصولات بعدی">
        <Icon name="chevron" size={20} />
      </button>
    </div>
  );
}
