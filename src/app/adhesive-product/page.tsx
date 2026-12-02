import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import HoverRevealList from "@/components/shared/HoverRevealList";
import ProductIndex from "@/components/shared/ProductIndex";
import { Reveal, SplitText } from "@/components/motion/primitives";
import { adhesiveRanges } from "@/lib/data";

export const metadata: Metadata = {
  title: "Adhesive Products - Gold Gums",
  description:
    "Corrugated, paper tube, paper cone, dona lamination and book binding adhesives, plus dextrines and modified starches from Gold Gums, Sagar.",
};

export default function AdhesiveProductPage() {
  let counter = 1;
  return (
    <>
      <PageHero
        index="A"
        eyebrow="Adhesive products"
        title="High-performance adhesives for paper that has to hold."
        italic={["hold."]}
        description="High-quality adhesives for corrugated boxes, paper cones and tubes, dona lamination and book binding, ensuring strong and durable packaging."
        image="/ggHero1.jpg"
        crumbs={[{ href: "/adhesive-product", label: "Adhesives" }]}
      />

      {adhesiveRanges.map((range, idx) => {
        const start = counter;
        counter += range.products.length;
        return (
          <section key={range.header} className="container-x py-16 md:py-24">
            <div className="mb-12 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
              <div>
                <Reveal>
                  <p className="eyebrow">
                    <span className="font-mono text-ember-600">(0{idx + 1})</span> {range.header}
                  </p>
                </Reveal>
                <SplitText text={range.title} className="h-display mt-5 text-4xl md:text-6xl" />
              </div>
              <Reveal delay={0.1}>
                <p className="body-copy">{range.description}</p>
              </Reveal>
            </div>
            <HoverRevealList rows={range.products.map((p) => ({ ...p }))} start={start} />
          </section>
        );
      })}

      <div className="h-10 md:h-16" />
      <ProductIndex />
    </>
  );
}
