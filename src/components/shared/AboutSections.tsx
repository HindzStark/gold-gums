"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { contact, firms, journey, leaders } from "@/lib/data";
import {
  Magnetic,
  ParallaxImage,
  Reveal,
  SplitText,
  Stagger,
  StaggerItem,
} from "@/components/motion/primitives";
import { TiltCard } from "@/components/motion/effects";

/* ---------- Story: legacy text + image ---------- */
export function Story() {
  return (
    <section className="container-x py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
        <ParallaxImage
          src="/ggAbout1.jpeg"
          alt="Gold Gums mixing plant"
          className="aspect-square rounded-[32px] bg-bark-800 lg:order-2"
          reveal="right"
        />
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="font-mono text-ember-600">(01)</span> Our journey
            </p>
          </Reveal>
          <SplitText
            text="A legacy of quality, poured since 1999."
            italicWords={["quality,"]}
            className="h-display mt-6 text-5xl md:text-6xl"
          />
          <Reveal delay={0.1}>
            <p className="body-copy mt-7">
              Founded in 1999, Gold Gums has grown into Central India&apos;s foremost industrial
              adhesive manufacturer. A commitment to quality and innovation has driven us to meet
              the diverse needs of every industry we serve.
            </p>
          </Reveal>
          <Stagger className="mt-8 space-y-3">
            {[
              "Central India's largest corrugated adhesive manufacturer.",
              "Leading modified starch supplier of our region.",
              "Your trusted partner in industrial adhesive excellence.",
            ].map((t) => (
              <StaggerItem key={t} className="flex items-start gap-3 border-b border-bark-800/10 pb-3 text-[15px] text-bark-700">
                <CheckCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-ember-600" />
                {t}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ---------- Timeline: a vertical line that draws itself as you scroll, nodes fill as it passes ---------- */
export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section className="overflow-hidden bg-bark-950 py-24 text-cream-100 md:py-32">
      <div className="container-x">
        <p className="eyebrow !text-cream-300/60">
          <span className="font-mono text-ember-400">(02)</span> Timeline
        </p>
        <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[0.95] tracking-tightest md:text-7xl">
          Two and a half decades, <span className="italic text-ember-400">one standard.</span>
        </h2>

        <div ref={ref} className="relative mt-16 md:mt-24">
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-cream-100/10 md:left-1/2" />
          <motion.div
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-ember-500 md:left-1/2"
          />
          <ol className="space-y-16 md:space-y-24">
            {journey.map((j, i) => {
              const left = i % 2 === 0;
              return (
                <li key={j.year} className="relative grid md:grid-cols-2 md:gap-20">
                  <TimelineDot index={i} total={journey.length} progress={progress} />
                  <motion.div
                    initial={{ opacity: 0, x: left ? -60 : 60, filter: "blur(8px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-15% 0px" }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className={`pl-12 md:pl-0 ${left ? "md:text-right" : "md:col-start-2"}`}
                  >
                    <p className="font-display text-6xl italic tracking-tightest text-ember-400 md:text-8xl">{j.year}</p>
                    <h3 className="mt-3 font-display text-2xl tracking-tight md:text-3xl">{j.title}</h3>
                    <p className={`mt-2 max-w-sm text-[15px] text-cream-300/80 ${left ? "md:ml-auto" : ""}`}>{j.text}</p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function TimelineDot({
  index,
  total,
  progress,
}: {
  index: number;
  total: number;
  progress: ReturnType<typeof useSpring>;
}) {
  const at = index / (total - 1);
  const fill = useTransform(progress, [Math.max(0, at - 0.08), at], [0, 1]);
  const scale = useTransform(fill, [0, 1], [0.6, 1]);
  return (
    <span className="absolute left-0 top-6 grid h-[23px] w-[23px] place-items-center rounded-full border border-cream-100/25 bg-bark-950 md:left-1/2 md:-translate-x-1/2">
      <motion.span style={{ opacity: fill, scale }} className="h-3 w-3 rounded-full bg-ember-500" />
    </span>
  );
}

/* ---------- Leaders ---------- */
export function Leaders() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="mb-14 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="font-mono text-ember-600">(03)</span> Leadership
            </p>
          </Reveal>
          <SplitText
            text="The people behind every batch."
            italicWords={["every"]}
            className="h-display mt-6 text-5xl md:text-6xl"
          />
        </div>
        <Reveal delay={0.1}>
          <p className="body-copy">Meet the dedicated professionals behind Gold Gums.</p>
        </Reveal>
      </div>
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {leaders.map((l, i) => (
          <Reveal key={l.name} delay={i * 0.12} className={i === 1 ? "md:mt-24" : ""}>
            <TiltCard max={6} className="overflow-hidden rounded-[28px] bg-cream-50 shadow-[0_30px_60px_-40px_rgba(34,22,15,0.5)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-bark-800">
                <Image
                  src={l.image}
                  alt={l.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover object-top grayscale transition-all duration-[1.2s] ease-expo group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="absolute left-5 top-5 rounded-full bg-cream-50/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-bark-800 backdrop-blur">
                  {l.position}
                </span>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-3xl tracking-tight text-bark-900">{l.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-bark-600">{l.description}</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Group firms: bento ---------- */
export function Firms() {
  return (
    <section className="bg-cream-200/60 py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">
            <span className="font-mono text-ember-600">(04)</span> Our branches
          </p>
        </Reveal>
        <SplitText text="Three firms, one family." italicWords={["family."]} className="h-display mt-6 text-5xl md:text-6xl" />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-[1.3fr_1fr] md:grid-rows-2">
          {firms.map((f, i) => (
            <StaggerItem
              key={f.name}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] p-7 md:p-10 ${
                i === 0 ? "min-h-[340px] bg-ember-600 text-cream-50 md:row-span-2" : "min-h-[220px] bg-cream-50 text-bark-900"
              }`}
            >
              {i === 0 && (
                <motion.div
                  aria-hidden
                  className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full border border-cream-50/20"
                  animate={{ rotate: 360, scale: [1, 1.08, 1] }}
                  transition={{ rotate: { duration: 40, repeat: Infinity, ease: "linear" }, scale: { duration: 6, repeat: Infinity } }}
                >
                  <Image src="/Logo.svg" alt="" width={120} height={120} className="absolute left-10 top-10 opacity-20 brightness-0 invert" />
                </motion.div>
              )}
              <span
                className={`w-fit rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] ${
                  i === 0 ? "bg-cream-50/15" : "bg-bark-900/5 text-bark-600"
                }`}
              >
                {f.tag}
              </span>
              <div className="relative">
                <h3 className={`font-display tracking-tight ${i === 0 ? "text-5xl md:text-6xl" : "text-3xl"}`}>{f.name}</h3>
                <p className={`mt-3 max-w-md text-[15px] leading-relaxed ${i === 0 ? "text-cream-100/85" : "text-bark-600"}`}>
                  {f.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------- Upcoming: tile adhesives ---------- */
export function Upcoming() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="relative overflow-hidden rounded-[36px] bg-bark-900 text-cream-100">
        <div className="grid lg:grid-cols-2">
          <div className="relative z-[1] flex flex-col justify-center p-8 md:p-14">
            <p className="eyebrow !text-cream-300/60">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-breathe rounded-full bg-ember-400" />
                <span className="relative h-2 w-2 rounded-full bg-ember-500" />
              </span>
              Coming soon
            </p>
            <h2 className="mt-6 font-display text-4xl leading-[0.98] tracking-tightest md:text-6xl">
              Tile adhesive, <span className="italic text-ember-400">in the works.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream-300/85">
              Our upcoming tile adhesive range is built for the construction industry: enhanced
              durability, superior bonding strength and eco-friendly options for your projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-ember-600 py-2.5 pl-6 pr-2.5 text-sm font-medium"
                >
                  Get notified
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-cream-50 text-bark-900">
                    <ArrowUpRight size={14} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
                  </span>
                </a>
              </Magnetic>
              <Link href="/adhesive-product" className="rounded-full border border-cream-100/20 px-6 py-3 text-sm hover:border-cream-100/60">
                Current range
              </Link>
            </div>
          </div>
          <ParallaxImage src="/images/tile-adhesive.jpg" alt="Tile adhesive application" className="min-h-[320px] lg:min-h-[520px]" reveal="left" />
        </div>
      </div>
    </section>
  );
}
