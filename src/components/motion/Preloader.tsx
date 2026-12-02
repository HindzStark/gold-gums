"use client";

import { AnimatePresence, animate, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getLenis } from "./SmoothScroll";

const EASE = [0.76, 0, 0.24, 1] as const;

/** First-visit intro: logo seal, year counter 1999 -> 2026, then a two-panel curtain lifts. */
export default function Preloader() {
  const [show, setShow] = useState(false);
  const yearRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("gg-intro") === "1";
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();

    const years = new Date().getFullYear() - 1999;
    const counter = animate(0, years, {
      duration: 1.6,
      delay: 0.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (yearRef.current) yearRef.current.textContent = String(Math.round(v)).padStart(2, "0");
      },
    });
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem("gg-intro", "1");
      } catch {}
      setShow(false);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    }, 2700);
    return () => {
      counter.stop();
      clearTimeout(t);
      setShow(false);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[100] flex" exit={{ transition: { duration: 1.2 } }}>
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              className={`absolute inset-y-0 w-[51%] bg-bark-950 ${i === 0 ? "left-0" : "right-0"}`}
              exit={{ y: "-100%" }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.08 }}
            />
          ))}
          <motion.div
            className="absolute inset-0 grid place-items-center text-cream-100"
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="flex flex-col items-center gap-6">
              <motion.div
                initial={{ scale: 0.4, rotate: -90, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="grid h-20 w-20 place-items-center rounded-full bg-cream-100"
              >
                <Image src="/Logo.svg" alt="" width={44} height={44} priority />
              </motion.div>
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                  className="font-display text-4xl tracking-tightest md:text-6xl"
                >
                  Gold <span className="italic text-ember-400">Gums</span>
                </motion.p>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-cream-300">
                <span>Est. 1999</span>
                <span className="h-px w-6 bg-cream-300/40" />
                <span ref={yearRef} className="tabular-nums text-cream-100">
                  00
                </span>
                <span>years bonding</span>
              </div>
              <div className="h-px w-48 overflow-hidden bg-cream-100/15">
                <motion.div
                  className="h-full origin-left bg-ember-500"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 2.1, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
