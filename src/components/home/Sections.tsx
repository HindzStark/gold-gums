"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  ArrowUpRight,
  Package,
  Drop,
  Flask,
  Stack,
} from "@phosphor-icons/react/dist/ssr";
import { adhesiveRanges, offerings, stats } from "@/lib/data";
import {
  Counter,
  DrawLine,
  Magnetic,
  ParallaxImage,
  Reveal,
  SplitText,
  Stagger,
  StaggerItem,
} from "@/components/motion/primitives";

/* =========================================================
   Legacy: 25+ years, counters, asymmetric image
   ========================================================= */
export function Legacy() {
  return (
    <section className="container-x py-24 md:py-36">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="eyebrow">
              <span className="font-mono text-ember-600">(01)</span> Legacy
            </p>
          </Reveal>
          <SplitText
            text="25+ years of excellence in industrial adhesive solutions."
            italicWords={["excellence"]}
            className="h-display mt-6 text-5xl md:text-6xl"
          />
          <Reveal delay={0.2}>
            <p className="body-copy mt-8">
              With 25 years of expertise, Gold Gums has become a trusted name in the adhesive
              industry. Our team of engineers runs detailed research and testing to develop
              adhesive solutions with superior strength, durability and versatility, from
              corrugated boxes to industrial applications across Central India.
            </p>
          </Reveal>
        </div>

        <div>
          <ParallaxImage
            src="/ggHero2-1-1.jpeg"
            alt="Gold Gums corrugation line"
            className="aspect-[16/11] rounded-[28px] bg-bark-800"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-10">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <DrawLine className="mb-5" delay={i * 0.08} />
                <p className="font-display text-5xl tracking-tightest text-bark-900 md:text-7xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-bark-500">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   Offerings: sticky stacking cards
   ========================================================= */
const icons = { box: Package, drop: Drop, flask: Flask, stack: Stack } as const;

function StackCard({
  item,
  i,
  total,
  progress,
}: {
  item: (typeof offerings)[number];
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.045]);
  const brightness = useTransform(progress, [start, 1], [1, 0.72 + i * 0.06]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);
  const Icon = icons[item.icon as keyof typeof icons];
  return (
    <div className="sticky top-24 flex h-[78vh] items-start justify-center md:top-28" style={{ paddingTop: i * 22 }}>
      <motion.div
        style={{ scale, filter }}
        className="relative grid h-[64vh] w-full origin-top overflow-hidden rounded-[32px] bg-bark-900 text-cream-100 shadow-[0_-20px_60px_-30px_rgba(34,22,15,0.6)] md:grid-cols-[1fr_1.1fr]"
      >
        <div className="relative z-[1] flex flex-col justify-between p-7 md:p-12">
          <div className="flex items-center justify-between">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-cream-100/10 text-ember-300">
              <Icon size={22} weight="duotone" />
            </span>
            <span className="font-mono text-xs tracking-[0.2em] text-cream-300/60">
              0{i + 1} / 0{total}
            </span>
          </div>
          <div>
            <h3 className="font-display text-3xl leading-[1.02] tracking-tight md:text-5xl">{item.title}</h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-300/90 md:text-base">
              {item.description}
            </p>
            <Link
              href={item.href}
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-cream-100/20 py-2 pl-5 pr-2 text-sm transition-colors hover:bg-cream-100 hover:text-bark-900"
            >
              View range
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ember-600 text-cream-50">
                <ArrowUpRight size={14} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
              </span>
            </Link>
          </div>
        </div>
        <div className="absolute inset-0 md:relative">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover opacity-25 md:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bark-900 via-bark-900/30 to-transparent md:from-bark-900/60" />
        </div>
      </motion.div>
    </div>
  );
}

export function Offerings() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section className="bg-cream-200/60 py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="font-mono text-ember-600">(02)</span> What we make
              </p>
            </Reveal>
            <SplitText
              text="Explore our comprehensive product offerings."
              italicWords={["comprehensive"]}
              className="h-display mt-6 text-5xl md:text-7xl"
            />
          </div>
          <Reveal delay={0.15}>
            <p className="body-copy">
              High-performance corrugated adhesives, modified starch, liquid glucose and specialised
              bags, engineered for superior bonding in packaging, labelling and more.
            </p>
          </Reveal>
        </div>
        <div ref={ref} className="relative mt-14">
          {offerings.map((o, i) => (
            <StackCard key={o.title} item={o} i={i} total={offerings.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   Applications: horizontal scroll gallery driven by vertical scroll
   ========================================================= */
export function Applications() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const items = adhesiveRanges.flatMap((r) => r.products);

  return (
    <section ref={ref} className="relative h-[320vh] bg-bark-950 text-cream-100">
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden">
        <div className="container-x mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow !text-cream-300/60">
              <span className="font-mono text-ember-400">(03)</span> On the line
            </p>
            <h2 className="mt-5 font-display text-4xl leading-[0.95] tracking-tightest md:text-6xl">
              Where our glue <span className="italic text-ember-400">goes to work.</span>
            </h2>
          </div>
          <div className="hidden w-56 md:block">
            <div className="h-px w-full bg-cream-100/15">
              <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-ember-500" />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-cream-300/60">
              Scroll to pan
            </p>
          </div>
        </div>
        <motion.div style={{ x }} className="flex gap-5 pl-5 md:gap-8 md:pl-10">
          {items.map((p, i) => (
            <Link
              href={p.href}
              key={p.title}
              className="group relative h-[52vh] w-[78vw] shrink-0 overflow-hidden rounded-[28px] sm:w-[48vw] lg:w-[30vw]"
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width: 768px) 80vw, 32vw"
                className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bark-950 via-bark-950/20 to-transparent" />
              <span className="absolute left-5 top-5 font-mono text-xs text-cream-100/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute right-5 top-5 grid h-10 w-10 -translate-y-2 place-items-center rounded-full bg-cream-100 text-bark-900 opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight size={16} />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl tracking-tight md:text-3xl">{p.title}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm text-cream-300 opacity-0 transition-all duration-700 ease-expo group-hover:max-h-24 group-hover:opacity-100">
                  {p.description}
                </p>
              </div>
            </Link>
          ))}
          <div className="flex w-[60vw] shrink-0 items-center md:w-[30vw]">
            <Link href="/adhesive-product" className="group font-display text-4xl italic text-ember-400 md:text-5xl">
              See every
              <br />
              product
              <ArrowUpRight className="ml-2 inline transition-transform duration-500 ease-expo group-hover:rotate-45" size={36} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   Promise: words light up as you scroll through them
   ========================================================= */
function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  const accent = ["unmatched", "reliability", "excellence"].includes(word.replace(/[.,]/g, ""));
  return (
    <motion.span style={{ opacity, y }} className={`mr-[0.25em] inline-block ${accent ? "italic text-ember-600" : ""}`}>
      {word}
    </motion.span>
  );
}

export function BrandPromise() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const text =
    "Choosing Gold Gums means unmatched bonding performance. Two decades of industry experience, and the same promise in every bag: reliability and excellence.";
  const words = text.split(" ");
  return (
    <section className="container-x py-28 md:py-40">
      <div className="grid gap-12 lg:grid-cols-[0.35fr_1fr]">
        <div>
          <p className="eyebrow">
            <span className="font-mono text-ember-600">(04)</span> Our promise
          </p>
        </div>
        <div>
          <p ref={ref} className="h-display text-4xl leading-[1.08] md:text-6xl lg:text-[4.4rem]">
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </p>
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-[1.3fr_1fr]">
            <StaggerItem>
              <ParallaxImage
                src="/ggHero2-1.jpeg"
                alt="Gold Gums production floor"
                className="aspect-[16/10] rounded-[24px] bg-bark-800"
                reveal="left"
              />
            </StaggerItem>
            <StaggerItem className="flex flex-col justify-between rounded-[24px] bg-ember-600 p-7 text-cream-50">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-100/70">
                Samples on request
              </p>
              <div>
                <p className="font-display text-3xl leading-tight tracking-tight">
                  Test our grade on your own machine before you order.
                </p>
                <Magnetic className="mt-6">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 rounded-full bg-cream-50 py-2 pl-5 pr-2 text-sm font-medium text-bark-900"
                  >
                    Request a sample
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-bark-900 text-cream-50">
                      <ArrowUpRight size={14} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
                    </span>
                  </Link>
                </Magnetic>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
