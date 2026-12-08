import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "بررسی و تکمیل سبد خرید لاستیک.",
};

export default function CartPage() {
  return (
    <>
      <PageHero title="سبد خرید" subtitle="محصولات انتخابی خود را بررسی و سفارش را تکمیل کنید." breadcrumb={[{ label: "سبد خرید" }]} />
      <CartView />
    </>
  );
}
