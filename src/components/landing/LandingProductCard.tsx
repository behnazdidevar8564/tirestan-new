"use client";

import Link from "next/link";
import { brands } from "@/data/catalog";
import type { Product } from "@/data/catalog";
import { formatPrice } from "@/lib/format";
import { BrandMark } from "@/components/BrandMark";
import { Icon } from "@/components/Icon";
import { TireArt } from "@/components/TireArt";
import { useCart } from "@/components/CartProvider";

export function LandingProductCard({ product }: { product: Product }) {
  const brand = brands.find((item) => item.slug === product.brand);
  const { add } = useCart();

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl">
      <div className="flex h-8 items-center justify-center">
        {brand && <BrandMark name={brand.name} color={brand.color} />}
      </div>
      <Link href={`/product/${product.slug}`} className="relative mt-2 grid h-44 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100">
        {product.badges[0] && (
          <span className="absolute right-3 top-3 z-10 rounded-md bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
            {product.badges[0]}
          </span>
        )}
        <TireArt variant={product.art} accent={brand?.color} className="w-36 transition duration-300 group-hover:scale-105" />
      </Link>
      <Link href={`/product/${product.slug}`} className="mt-3 line-clamp-2 min-h-11 text-[13px] font-bold leading-7 text-ink hover:text-brand">
        {product.name}
      </Link>
      <div className="mt-2 flex flex-wrap gap-1 text-[10px] text-slate-600">
        <span className="rounded-md bg-slate-50 px-2 py-1">سایز {product.size}</span>
        <span className="rounded-md bg-slate-50 px-2 py-1">تولید {product.year}</span>
      </div>
      <div className="mt-auto flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
        <span className="text-[10px] text-slate-400">هر حلقه</span>
        <b className="text-sm font-black text-brand">
          {formatPrice(product.price)} <small className="text-[10px] font-medium">ریال</small>
        </b>
      </div>
      <button
        type="button"
        onClick={() => add(product.slug, 2)}
        className="mt-3 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-brand px-3 text-xs font-bold text-white transition hover:bg-brand-dark"
      >
        <Icon name="cart" size={16} />
        افزودن به سبد
      </button>
    </article>
  );
}
