"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { heroSlides } from "@/lib/data";
import { EASE, Magnetic, SplitText } from "@/components/motion/primitives";
import { RotatingBadge } from "@/components/motion/effects";

const SLIDE_MS = 5200;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const imgRadius = useTransform(scrollYProgress, [0, 1], [28, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const bigY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [index]);

  const slide = heroSlides[index];

  return (
    <section ref={ref} className="relative min-h-[100dvh] overflow-hidden pb-16 pt-28 md:pt-32">
      {/* Oversized background numerals */}
      <motion.p
        aria-hidden
        style={{ y: bigY }}
        className="pointer-events-none absolute -right-[4vw] top-[8vh] select-none font-display text-[34vw] italic leading-none tracking-tightest text-bark-900/[0.035]"
      >
        1999
      </motion.p>

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-[1]">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            className="eyebrow"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-breathe rounded-full bg-ember-500" />
              <span className="relative h-2 w-2 rounded-full bg-ember-600" />
            </span>
            Central India&apos;s adhesive house &middot; Est. 1999
          </motion.p>

          <SplitText
            as="h1"
            immediate
            delay={0.55}
            text="Industrial adhesive, bonded to quality since 1999."
            italicWords={["bonded"]}
            className="h-display mt-7 text-[13vw] sm:text-6xl lg:text-[5.4rem] xl:text-[6.2rem]"
          />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.1 }}
            className="body-copy mt-8"
          >
            As Central India&apos;s foremost industrial adhesive manufacturer, Gold Gums has set the
            standard for quality and reliability since 1999, with adhesive solutions built for the
            diverse needs of every line they run on.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.25 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link
                href="/adhesive-product"
                className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-bark-900 py-3 pl-6 pr-3 text-sm font-medium text-cream-50 active:scale-[0.97]"
              >
                <span className="absolute inset-0 -translate-x-full rounded-full bg-ember-600 transition-transform duration-700 ease-expo group-hover:translate-x-0" />
                <span className="relative">Explore adhesives</span>
                <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-cream-50 text-bark-900">
                  <ArrowUpRight size={16} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
                </span>
              </Link>
            </Magnetic>
            <Link
              href="/contact"
              className="group relative px-2 py-3 text-sm font-medium text-bark-800"
            >
              Talk to our team
              <span className="absolute inset-x-2 bottom-2 h-px origin-right scale-x-100 bg-bark-800/30 transition-transform duration-500 ease-expo group-hover:origin-left group-hover:bg-ember-600" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Visual stack */}
        <div className="relative">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 28px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
            style={{ borderTopLeftRadius: imgRadius }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-bark-800 sm:aspect-[5/5] lg:aspect-[4/5]"
          >
            <motion.div style={{ scale: imgScale }} className="absolute inset-0">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={slide.image}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(0% 0% 0% 100%)", scale: 1.15 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  exit={{ opacity: 0.6 }}
                  transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-bark-950/85 via-bark-950/10 to-transparent" />

            {/* Slide caption */}
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream-50 md:p-7">
              <div className="mb-4 flex gap-2">
                {heroSlides.map((s, i) => (
                  <button
                    key={s.title}
                    onClick={() => setIndex(i)}
                    aria-label={`Show ${s.title}`}
                    className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-cream-50/25"
                  >
                    {i === index && (
                      <motion.span
                        key={`bar-${index}`}
                        className="absolute inset-0 origin-left bg-cream-50"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                      />
                    )}
                    {i < index && <span className="absolute inset-0 bg-cream-50/70" />}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.title}
                  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-300">
                    0{index + 1} / 0{heroSlides.length}
                  </p>
                  <h3 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">{slide.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-cream-200/90">{slide.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Rotating seal */}
          <motion.div
            initial={{ scale: 0, rotate: -120 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 14, delay: 1.3 }}
            className="absolute -left-6 -top-8 hidden md:block"
          >
            <RotatingBadge
              text="Gold Gums · Sagar MP · Since 1999 · "
              className="h-36 w-36 rounded-full bg-cream-50 text-bark-800 shadow-[0_20px_50px_-20px_rgba(34,22,15,0.5)]"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-ember-600 text-cream-50">
                <Image src="/Logo.svg" alt="" width={26} height={26} className="brightness-0 invert" />
              </span>
            </RotatingBadge>
          </motion.div>

          {/* Floating spec chip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { delay: 1.6, duration: 0.8 },
              y: { delay: 1.6, duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute -right-3 top-[18%] hidden rounded-2xl border border-cream-50/60 bg-cream-50/80 p-4 shadow-[0_24px_50px_-24px_rgba(34,22,15,0.5)] backdrop-blur-md sm:block md:-right-8"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bark-500">Tested speed</p>
            <p className="mt-1 font-display text-3xl tracking-tight text-bark-900">
              210<span className="text-base text-bark-500"> mtr/min</span>
            </p>
            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-ember-700">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-600" /> 100% fibre tear
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="container-x mt-14 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-bark-500 lg:flex"
      >
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDownRight size={14} />
        </motion.span>
        Scroll to see the line
      </motion.div>
    </section>
  );
}
