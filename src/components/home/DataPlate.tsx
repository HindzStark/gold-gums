"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { adhesiveProducts, type Spec } from "@/lib/data";
import { EASE } from "@/components/motion/primitives";

type Plate = { name: string; use: string; href: string; specs: Spec[] };

/** Every grade that has published specs, read from the product data so figures live in one place. */
const graded: Plate[] = adhesiveProducts.flatMap((p) =>
  (p.ranges ?? []).flatMap((r) =>
    r.items.flatMap((item) =>
      item.specs
        ? [{ name: item.name, use: "Manual and semi-automatic plants", href: `/adhesive-product/${p.slug}`, specs: item.specs }]
        : []
    )
  )
);

/** Figures stated in the auto-plant product copy in lib/data.ts. */
const autoPlant: Plate = {
  name: "Auto-plant Powder",
  use: "Automatic corrugation plants",
  href: "/adhesive-product/auto-plant-adhesive",
  specs: [
    { label: "Tested speed", value: "210 m/min" },
    { label: "Compatible up to", value: "250 m/min" },
    { label: "Viscosity drop", value: "10-15%" },
    { label: "Fibre tear", value: "100%" },
    { label: "Starch base", value: "Maize" },
  ],
};

const plates = [...graded, autoPlant];
const rivets = ["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"];

export default function DataPlate() {
  const [active, setActive] = useState(0);
  const plate = plates[active];

  return (
    <section aria-label="Adhesive technical data" className="container-x py-14 md:py-20">
      <div className="relative rounded-lg bg-bark-800 p-7 text-cream-50 md:p-9">
        {rivets.map((pos) => (
          <span key={pos} aria-hidden className={`absolute h-2.5 w-2.5 rounded-full border border-bark-950 bg-cream-400 ${pos}`} />
        ))}

        <div className="border border-cream-400/40">
          <div className="flex flex-col gap-5 border-b border-cream-400/40 p-5 md:flex-row md:items-center md:justify-between md:px-7">
            <p className="flex items-center gap-3 text-lg font-medium">
              <Image src="/Logo.svg" alt="" width={26} height={26} className="brightness-0 invert" />
              Gold Gums, Sagar
            </p>
            <div role="group" aria-label="Choose a grade" className="flex flex-wrap gap-2">
              {plates.map((p, i) => (
                <button
                  key={p.name}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`rounded px-4 py-2.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-cream-50 ${
                    i === active ? "bg-ember-600 text-cream-50" : "bg-bark-700 text-cream-200 hover:bg-bark-600"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)]">
            <div className="flex flex-col justify-between gap-6 border-b border-cream-400/40 p-5 md:px-7 md:py-8 lg:border-b-0 lg:border-r">
              <div aria-live="polite">
                <h2 className="text-2xl font-medium leading-tight tracking-tight md:text-3xl">{plate.name}</h2>
                <p className="mt-2 text-[15px] text-cream-300">{plate.use}</p>
              </div>
              <Link href={plate.href} className="w-fit text-[15px] font-medium underline decoration-ember-400 decoration-2 underline-offset-[6px] hover:decoration-cream-50">
                See full details
              </Link>
            </div>

            {/* 1px gaps over a tinted ground draw the engraved dividers at any column count */}
            <dl className="grid grid-cols-2 gap-px bg-cream-400/40 md:grid-cols-6">
              {plate.specs.map((s, i) => (
                <div
                  key={i}
                  className={`flex flex-col-reverse justify-end gap-2 bg-bark-800 p-5 md:px-7 md:py-6 ${
                    i < 2 ? "md:col-span-3" : "md:col-span-2"
                  } ${i === plate.specs.length - 1 && plate.specs.length % 2 ? "col-span-2" : ""}`}
                >
                  <dt className="text-sm text-cream-300">{s.label}</dt>
                  <dd className="overflow-hidden text-xl font-medium tabular-nums tracking-tight md:text-2xl">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={s.value}
                        className="block"
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.22, ease: EASE }}
                      >
                        {s.value}
                      </motion.span>
                    </AnimatePresence>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
