"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { categories } from "@/data/catalog";
import { navItems } from "@/data/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { useCart } from "./CartProvider";

export function Header() {
  const router = useRouter();
  const { count, openCart } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.body.classList.toggle("drawer-open", drawerOpen);
    return () => document.body.classList.remove("drawer-open");
  }, [drawerOpen]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = query.trim();
    router.push(value ? `/shop?q=${encodeURIComponent(value)}` : "/shop");
    setSearchOpen(false);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="topbar">
          <div className="container topbar-inner">
            <div className="topbar-start">
              <span className="topbar-item">
                <Icon name="bolt" size={15} /> ارسال روز بعد به سراسر ایران
              </span>
              <a className="topbar-item" href="tel:02174836">
                <Icon name="phone" size={15} /> ۰۲۱-۷۴۸۳۶
              </a>
            </div>
            <div className="topbar-end">
              <Link href="/tracking" className="topbar-item">
                پیگیری سفارش
              </Link>
              <Link href="/faq" className="topbar-item">
                سوالات متداول
              </Link>
              <Link href="/contact" className="topbar-item">
                تماس با ما
              </Link>
            </div>
          </div>
        </div>

        <div className="header-main">
          <div className="container header-main-inner">
            <button
              className="icon-btn header-burger"
              onClick={() => setDrawerOpen(true)}
              aria-label="باز کردن منو"
            >
              <Icon name="menu" size={24} />
            </button>

            <Logo />

            <form className="header-search" onSubmit={submit} role="search">
              <span className="header-search-icon">
                <Icon name="search" size={20} />
              </span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی برند، سایز یا مدل لاستیک…"
                aria-label="جستجو در محصولات"
              />
              <select aria-label="دسته‌بندی جستجو" defaultValue="">
                <option value="">همه دسته‌ها</option>
                {categories.slice(0, 8).map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.short}
                  </option>
                ))}
              </select>
              <button type="submit" className="search-submit">
                جستجو
              </button>
            </form>

            <div className="header-actions">
              <button className="icon-btn header-search-toggle" onClick={() => setSearchOpen((v) => !v)} aria-label="جستجو">
                <Icon name="search" size={21} />
              </button>
              <Link className="header-action" href="/account">
                <span className="header-action-icon">
                  <Icon name="user" size={21} />
                </span>
                <span>حساب کاربری</span>
              </Link>
              <button className="header-action cart-button" onClick={openCart} aria-label="سبد خرید">
                <span className="header-action-icon">
                  <Icon name="cart" size={22} />
                  {count > 0 && <b className="cart-count">{count.toLocaleString("fa-IR")}</b>}
                </span>
                <span>سبد خرید</span>
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="mobile-search-panel">
              <form className="container" onSubmit={submit} role="search">
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="جستجوی برند، سایز یا مدل لاستیک…"
                  aria-label="جستجو در محصولات"
                  autoFocus
                />
                <button type="submit" className="btn btn-primary">
                  جستجو
                </button>
              </form>
            </div>
          )}
        </div>

        <nav className="header-nav" aria-label="منوی اصلی">
          <div className="container header-nav-inner">
            <ul className="nav-list">
              {navItems.map((item, index) => (
                <li key={item.label} className={index === 0 ? "nav-item has-mega" : "nav-item"}>
                  <Link href={item.href} className="nav-link">
                    {item.label}
                    {index === 0 && <Icon name="chevron" size={14} className="nav-caret" />}
                  </Link>
                  {index === 0 && item.columns && (
                    <div className="mega-menu">
                      <div className="mega-grid">
                        {item.columns.map((column) => (
                          <div key={column.title} className="mega-column">
                            <h4>{column.title}</h4>
                            <ul>
                              {column.links.map((link) => (
                                <li key={link.label}>
                                  <Link href={link.href}>
                                    <span className="mega-dot" /> {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <div className="mega-promo">
                          <span className="mega-promo-badge">پیشنهاد این هفته</span>
                          <h4>تخفیف ویژه لاستیک‌های شاسی‌بلند</h4>
                          <p>تا ۱۵٪ تخفیف روی مدل‌های منتخب، تا پایان موجودی.</p>
                          <Link href="/product-category/special-offer" className="btn btn-light">
                            مشاهده تخفیف‌ها
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <Link href="/services" className="nav-workshop">
              <Icon name="wrench" size={17} />
              مرکز تعویض و بالانس
            </Link>
          </div>
        </nav>
      </header>

      <div
        className={`drawer-backdrop ${drawerOpen ? "is-open" : ""}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />
      <aside className={`mobile-drawer ${drawerOpen ? "is-open" : ""}`} aria-label="منوی موبایل" aria-hidden={!drawerOpen}>
        <div className="drawer-head">
          <Logo compact />
          <button className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="بستن منو">
            <Icon name="close" size={22} />
          </button>
        </div>
        <form className="drawer-search" onSubmit={submit} role="search">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جستجوی محصول…"
            aria-label="جستجو"
          />
          <button type="submit" aria-label="جستجو">
            <Icon name="search" size={20} />
          </button>
        </form>
        <nav className="drawer-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href} onClick={() => setDrawerOpen(false)}>
                  {item.label}
                  <Icon name="chevron" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="drawer-utility">
          <a href="tel:02174836">
            <Icon name="phone" size={18} /> ۰۲۱-۷۴۸۳۶
          </a>
          <Link href="/tracking" onClick={() => setDrawerOpen(false)}>
            <Icon name="clock" size={18} /> پیگیری سفارش
          </Link>
          <p>مشاوره رایگان انتخاب سایز، همه روزه ۹ تا ۱۹</p>
        </div>
      </aside>
    </>
  );
}
