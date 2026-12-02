import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdhesiveDetail from "@/components/shared/AdhesiveDetail";
import { adhesiveProducts } from "@/lib/data";

export function generateStaticParams() {
  return adhesiveProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = adhesiveProducts.find((p) => p.slug === slug);
  if (!product) return {};
  return { title: `${product.title} - Gold Gums`, description: product.kicker };
}

export default async function AdhesiveDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = adhesiveProducts.find((p) => p.slug === slug);
  if (!product) notFound();
  return <AdhesiveDetail product={product} />;
}
