"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { foodProducts, type FoodProduct } from "@/lib/data";
import { EASE, Reveal, SplitText } from "@/components/motion/primitives";

/* ---------- Editorial grid: asymmetric tiles, natural-colour photos, captions below ---------- */
const spans = [
  "md:col-span-7 aspect-[16/11]",
  "md:col-span-5 aspect-[4/5] md:aspect-auto",
  "md:col-span-5 aspect-[4/5] md:aspect-auto",
  "md:col-span-7 aspect-[16/11]",
  "md:col-span-6 aspect-[16/11]",
  "md:col-span-6 aspect-[16/11]",
];

export function FoodAccordion() {
  return (
    <section className="container-x py-16 md:py-24">
      <div className="mb-12 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="font-mono text-ember-600">(01)</span> The range
            </p>
          </Reveal>
          <SplitText
            text="Six staples, one standard."
            italicWords={["standard."]}
            className="h-display mt-5 text-4xl md:text-6xl"
          />
        </div>
        <Reveal delay={0.1}>
          <p className="body-copy">
            Premium corn flour, corn starch, custard powder, liquid glucose and glucose powder for
            texture, sweetness and flavour, plus malto dextrin, dextrose anhydrous and plastic sacks.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-16">
        {foodProducts.map((p, i) => (
          <motion.a
            key={p.title}
            href={`#food-${i}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 1, ease: EASE, delay: (i % 2) * 0.12 }}
            className={`group flex flex-col ${spans[i].split(" ")[0]} ${i === 1 || i === 2 ? "md:mt-16" : ""}`}
          >
            <motion.div
              initial={{ clipPath: "inset(12% 12% 12% 12% round 24px)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)" }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
              className={`relative w-full overflow-hidden rounded-[24px] bg-cream-200 ${spans[i].split(" ").slice(1).join(" ")} md:min-h-[340px]`}
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.06]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-cream-50/90 px-3 py-1 font-mono text-[11px] text-bark-800 backdrop-blur">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.div>
            <div className="mt-5 flex items-start justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl tracking-tight text-bark-900 transition-colors duration-500 group-hover:text-ember-600 md:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-1.5 max-w-md text-sm text-bark-500">{p.overview}</p>
              </div>
              <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-bark-800/20 text-bark-700 transition-all duration-500 ease-expo group-hover:border-ember-600 group-hover:bg-ember-600 group-hover:text-cream-50">
                <ArrowDown size={16} className="transition-transform duration-500 ease-expo group-hover:translate-y-0.5" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

/* ---------- Sticky showcase: the image column stays put and swaps as each product scrolls past ---------- */
function Block({ product, i, onActive }: { product: FoodProduct; i: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);

  return (
    <div ref={ref} id={`food-${i}`} className="flex min-h-[80vh] scroll-mt-24 flex-col justify-center py-12">
      <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-[24px] lg:hidden">
        <Image src={product.detailImage} alt={product.title} fill sizes="100vw" className="object-cover" />
      </div>
      <motion.div
        animate={{ opacity: inView ? 1 : 0.25 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <p className="font-mono text-xs text-ember-600">{String(i + 1).padStart(2, "0")} / {String(foodProducts.length).padStart(2, "0")}</p>
        <h3 className="h-display mt-4 text-4xl md:text-6xl">{product.title}</h3>
        <p className="body-copy mt-5">{product.description}</p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {[
            { label: "Advantages", list: product.advantages },
            { label: "Applications", list: product.applications },
          ].map((col) => (
            <div key={col.label}>
              <p className="eyebrow mb-3">{col.label}</p>
              <ul className="divide-y divide-bark-800/10 border-t border-bark-800/10">
                {col.list.map((it) => (
                  <li key={it} className="flex gap-3 py-3 text-sm text-bark-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-600" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function FoodShowcase() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-cream-200/60">
      <div className="container-x grid gap-10 py-16 lg:grid-cols-2 lg:gap-20">
        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-[100dvh] items-center">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-bark-800">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.2 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  exit={{ opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
                >
                  <Image
                    src={foodProducts[active].detailImage}
                    alt={foodProducts[active].title}
                    fill
                    sizes="50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-5 left-5 right-5 flex gap-1.5">
                {foodProducts.map((_, i) => (
                  <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-cream-50/30">
                    <motion.span
                      className="block h-full origin-left bg-cream-50"
                      animate={{ scaleX: i <= active ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div>
          {foodProducts.map((p, i) => (
            <Block key={p.title} product={p} i={i} onActive={setActive} />
          ))}
        </div>
      </div>
    </section>
  );
}
