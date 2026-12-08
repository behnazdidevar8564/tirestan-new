import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/LandingPage";
import { findLanding, landings } from "@/data/landings";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return landings.map((landing) => ({ slug: landing.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const landing = findLanding(slug);
  if (!landing) return { title: "صفحه یافت نشد" };

  return {
    title: landing.metaTitle,
    description: landing.description,
    alternates: { canonical: `/${landing.slug}` },
    openGraph: {
      title: landing.metaTitle,
      description: landing.description,
      type: "article",
      locale: "fa_IR",
    },
  };
}

export default async function LandingRoute({ params }: { params: Params }) {
  const { slug } = await params;
  const landing = findLanding(slug);
  if (!landing) notFound();

  return <LandingPage landing={landing} />;
}
