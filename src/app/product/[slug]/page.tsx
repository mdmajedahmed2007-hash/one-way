import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, getProduct, COLLECTION_NAME } from "@/lib/site";
import ProductDetail from "@/components/ProductDetail";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return { title: "পাঞ্জাবি পাওয়া যায়নি" };
  return {
    title: `${p.name} — প্রিমিয়াম পাঞ্জাবি`,
    description: `${p.name} (${p.colour}) — ${COLLECTION_NAME}, One Way, ফুলবাড়িয়া ঢাকা।`,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);
  return <ProductDetail product={product} related={related} />;
}
