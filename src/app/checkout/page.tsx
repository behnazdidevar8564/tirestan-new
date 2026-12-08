import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CheckoutView } from "@/components/CheckoutView";

export const metadata: Metadata = {
  title: "تکمیل سفارش",
  description: "ثبت اطلاعات ارسال و پرداخت سفارش لاستیک.",
};

export default function CheckoutPage() {
  return (
    <>
      <PageHero
        title="تکمیل سفارش"
        subtitle="اطلاعات ارسال را وارد کنید و روش پرداخت را انتخاب کنید."
        breadcrumb={[{ label: "سبد خرید", href: "/cart" }, { label: "تکمیل سفارش" }]}
      />
      <CheckoutView />
    </>
  );
}
