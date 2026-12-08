"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { findProduct, type Product } from "@/data/catalog";
import { Icon } from "./Icon";
import { TireArt } from "./TireArt";
import { formatPrice } from "@/lib/format";

type CartLine = { slug: string; qty: number };
type CartItem = CartLine & { product: Product };

type CartContextValue = {
  lines: CartLine[];
  items: CartItem[];
  count: number;
  total: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  isOpen: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("tirestan-cart");
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem("tirestan-cart", JSON.stringify(lines));
    } catch {
      /* ignore */
    }
    document.body.classList.toggle("cart-open", isOpen);
    return () => document.body.classList.remove("cart-open");
  }, [lines, ready, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const add = useCallback((slug: string, qty = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.slug === slug);
      if (existing) {
        return current.map((line) =>
          line.slug === slug ? { ...line, qty: line.qty + qty } : line,
        );
      }
      return [...current, { slug, qty }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((current) =>
      qty <= 0
        ? current.filter((line) => line.slug !== slug)
        : current.map((line) => (line.slug === slug ? { ...line, qty } : line)),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((current) => current.filter((line) => line.slug !== slug));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const resolved = useMemo(
    () =>
      lines
        .map((line) => {
          const product = findProduct(line.slug);
          return product ? { ...line, product } : null;
        })
        .filter((line): line is CartItem => Boolean(line)),
    [lines],
  );

  const count = resolved.reduce((sum, line) => sum + line.qty, 0);
  const total = resolved.reduce((sum, line) => sum + line.product.price * line.qty, 0);

  const value = useMemo(
    () => ({
      lines,
      items: resolved,
      count,
      total,
      add,
      setQty,
      remove,
      clear,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      isOpen,
    }),
    [lines, resolved, count, total, add, setQty, remove, clear, isOpen],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <div
        className={`cart-drawer-backdrop ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen(false)}
        aria-hidden={!isOpen}
      />
      <aside className={`cart-drawer ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen} aria-label="سبد خرید">
        <header className="cart-drawer-head">
          <h3>
            <Icon name="cart" size={20} /> سبد خرید
          </h3>
          <button className="icon-btn" onClick={() => setIsOpen(false)} aria-label="بستن سبد">
            <Icon name="close" size={20} />
          </button>
        </header>

        {resolved.length === 0 ? (
          <div className="cart-empty">
            <Icon name="cart" size={46} />
            <p>سبد خرید شما خالی است.</p>
            <Link href="/shop" className="btn btn-primary" onClick={() => setIsOpen(false)}>
              مشاهده محصولات
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-lines">
              {resolved.map(({ product, qty }) => (
                <div className="cart-line" key={product.slug}>
                  <div className="cart-line-thumb">
                    <TireArt variant={product.art === "angle" ? "front" : product.art} />
                  </div>
                  <div className="cart-line-body">
                    <Link href={`/product/${product.slug}`} onClick={() => setIsOpen(false)}>
                      {product.name}
                    </Link>
                    <span className="cart-line-size">{product.size}</span>
                    <b>{formatPrice(product.price * qty)} ریال</b>
                  </div>
                  <div className="cart-line-side">
                    <div className="qty">
                      <button onClick={() => setQty(product.slug, qty - 1)} aria-label="کاهش">
                        −
                      </button>
                      <span>{qty}</span>
                      <button onClick={() => setQty(product.slug, qty + 1)} aria-label="افزایش">
                        +
                      </button>
                    </div>
                    <button className="cart-line-remove" onClick={() => remove(product.slug)}>
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <footer className="cart-drawer-foot">
              <div className="cart-total">
                <span>جمع سبد خرید</span>
                <b>{formatPrice(total)} ریال</b>
              </div>
              <Link href="/cart" className="btn btn-primary" onClick={() => setIsOpen(false)}>
                تکمیل خرید
              </Link>
              <Link href="/shop" className="link-more" onClick={() => setIsOpen(false)}>
                ادامه خرید
              </Link>
            </footer>
          </>
        )}
      </aside>
    </CartContext.Provider>
  );
}
