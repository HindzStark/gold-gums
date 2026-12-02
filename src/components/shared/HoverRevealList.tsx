"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { EASE } from "@/components/motion/primitives";

type Row = { title: string; description: string; image: string; href: string };

/** Editorial index rows. On desktop a framed image trails the cursor and tilts with its velocity. */
export default function HoverRevealList({ rows, start = 1 }: { rows: Row[]; start?: number }) {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 160, damping: 20, mass: 0.4 });
  const rotate = useTransform(() => (x.get() - sx.get()) * 0.06);

  return (
    <ul
      ref={ref}
      className="relative border-t border-bark-800/15"
      onPointerMove={(e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      {rows.map((row, i) => (
        <motion.li
          key={row.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
          onPointerEnter={() => setActive(i)}
          className="relative border-b border-bark-800/15"
        >
          <Link href={row.href} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-7 md:gap-10 md:py-9">
            <span className="font-mono text-xs text-bark-400">{String(start + i).padStart(2, "0")}</span>
            <div className="min-w-0">
              <h3 className="font-display text-3xl tracking-tight text-bark-900 transition-all duration-700 ease-expo group-hover:translate-x-3 group-hover:italic group-hover:text-ember-600 md:text-5xl">
                {row.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm text-bark-500 md:text-[15px]">{row.description}</p>
              <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-2xl md:hidden">
                <Image src={row.image} alt={row.title} fill sizes="100vw" className="object-cover" />
              </div>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-full border border-bark-800/20 text-bark-800 transition-all duration-500 ease-expo group-hover:border-ember-600 group-hover:bg-ember-600 group-hover:text-cream-50">
              <ArrowUpRight size={18} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
            </span>
            <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-ember-600 transition-transform duration-700 ease-expo group-hover:scale-x-100" />
          </Link>
        </motion.li>
      ))}

      <motion.div
        aria-hidden
        style={{ x: sx, y: sy, rotate, translateX: "-50%", translateY: "-50%" }}
        className="pointer-events-none absolute left-0 top-0 z-10 hidden h-64 w-52 md:block"
      >
        <AnimatePresence mode="popLayout">
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.6, clipPath: "inset(50% 50% 50% 50% round 18px)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 18px)" }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="absolute inset-0 overflow-hidden rounded-[18px] shadow-[0_30px_60px_-20px_rgba(34,22,15,0.55)]"
            >
              <Image src={rows[active].image} alt="" fill sizes="220px" className="object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </ul>
  );
}
