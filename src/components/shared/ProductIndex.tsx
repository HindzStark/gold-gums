"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "@phosphor-icons/react/dist/ssr";
import { manufactured } from "@/lib/data";
import { EASE, Reveal, SplitText } from "@/components/motion/primitives";

/** Full list of manufactured products as animated chips with a layout-animated expand. */
export default function ProductIndex() {
  const [all, setAll] = useState(false);
  const visible = all ? manufactured : manufactured.slice(0, 11);

  return (
    <section className="bg-bark-900 py-24 text-cream-100 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Reveal>
            <p className="eyebrow !text-cream-300/60">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" /> Full catalogue
            </p>
          </Reveal>
          <SplitText
            text="Everything we manufacture."
            italicWords={["manufacture."]}
            className="mt-6 font-display text-5xl leading-[0.95] tracking-tightest md:text-6xl"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-cream-300/80">
              {manufactured.length} product lines across adhesives, starches and food-grade
              ingredients. Not sure which grade fits your line? Ask us.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ember-600 py-2.5 pl-6 pr-2.5 text-sm font-medium"
            >
              Ask for a recommendation
              <span className="grid h-8 w-8 place-items-center rounded-full bg-cream-50 text-bark-900">
                <ArrowUpRight size={14} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
              </span>
            </Link>
          </Reveal>
        </div>

        <LayoutGroup>
          <motion.ul layout className="flex flex-wrap content-start gap-2.5">
            <AnimatePresence initial={false}>
              {visible.map((p, i) => (
                <motion.li
                  layout
                  key={p}
                  initial={{ opacity: 0, scale: 0.6, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.6, ease: EASE, delay: (i % 11) * 0.035 }}
                  className="group cursor-default rounded-full border border-cream-100/15 px-5 py-3 text-sm transition-colors duration-300 hover:border-ember-500 hover:bg-ember-600"
                >
                  <span className="mr-2 font-mono text-[10px] text-cream-300/50 group-hover:text-cream-100/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p}
                </motion.li>
              ))}
            </AnimatePresence>
            <motion.li layout>
              <button
                onClick={() => setAll((v) => !v)}
                className="flex items-center gap-2 rounded-full bg-cream-100 px-5 py-3 text-sm font-medium text-bark-900 transition-transform active:scale-[0.96]"
              >
                {all ? <Minus size={14} /> : <Plus size={14} />}
                {all ? "Show less" : `${manufactured.length - 11} more`}
              </button>
            </motion.li>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
