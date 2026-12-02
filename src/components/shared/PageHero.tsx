"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { EASE, SplitText } from "@/components/motion/primitives";

export default function PageHero({
  eyebrow,
  title,
  italic = [],
  description,
  image,
  crumbs = [],
  index,
}: {
  eyebrow: string;
  title: string;
  italic?: string[];
  description: string;
  image?: string;
  crumbs?: { href: string; label: string }[];
  index?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  return (
    <section ref={ref} className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
      <motion.div style={{ y: textY }} className="container-x">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
          className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bark-500"
        >
          <Link href="/" className="hover:text-ember-600">Home</Link>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-2">
              <CaretRight size={10} />
              <Link href={c.href} className="hover:text-ember-600">{c.label}</Link>
            </span>
          ))}
        </motion.nav>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.42fr] lg:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
              className="eyebrow"
            >
              {index && <span className="font-mono text-ember-600">({index})</span>}
              {eyebrow}
            </motion.p>
            <SplitText
              as="h1"
              immediate
              delay={0.5}
              text={title}
              italicWords={italic}
              className="h-display mt-6 text-[11vw] sm:text-6xl lg:text-[5.6rem]"
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.95 }}
            className="body-copy lg:pb-3"
          >
            {description}
          </motion.p>
        </div>
      </motion.div>

      {image && (
        <div className="container-x mt-14 md:mt-20">
          <motion.div
            initial={{ clipPath: "inset(40% 8% 40% 8% round 32px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
            transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.7 }}
            className="relative h-[42vh] overflow-hidden rounded-[32px] bg-bark-800 md:h-[62vh]"
          >
            <motion.div style={{ y, scale }} className="absolute inset-0">
              <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-bark-950/40 to-transparent" />
          </motion.div>
        </div>
      )}
    </section>
  );
}
