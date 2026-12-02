"use client";

import { Asterisk } from "@phosphor-icons/react/dist/ssr";
import { manufactured } from "@/lib/data";
import { VelocityMarquee } from "@/components/motion/effects";

/** Two tilted ribbons of everything we make. Wider than the screen so the tilt never shows an end. */
export default function ProductRibbons() {
  const half = Math.ceil(manufactured.length / 2);
  return (
    <section aria-label="Products we manufacture" className="overflow-hidden py-10">
      <div className="-mx-6 -rotate-[1.5deg] py-8">
        <div className="relative z-[1] bg-bark-900 py-4 text-cream-100 shadow-[0_30px_60px_-30px_rgba(34,22,15,0.6)]">
          <VelocityMarquee baseVelocity={-0.45}>
            {manufactured.slice(0, half).map((m) => (
              <span key={m} className="flex items-center">
                <span className="px-6 py-2 font-display text-4xl leading-tight tracking-tight md:px-10 md:text-6xl md:leading-tight">
                  {m}
                </span>
                <Asterisk size={28} weight="bold" className="text-ember-600" />
              </span>
            ))}
          </VelocityMarquee>
        </div>
        <div className="mt-3 rotate-[1.5deg] bg-ember-600 py-4 text-cream-50">
          <VelocityMarquee baseVelocity={0.4}>
            {manufactured.slice(half).map((m) => (
              <span key={m} className="flex items-center gap-6 px-6 font-mono text-sm uppercase tracking-[0.2em]">
                {m} <span className="h-1.5 w-1.5 rounded-full bg-cream-50/60" />
              </span>
            ))}
          </VelocityMarquee>
        </div>
      </div>
    </section>
  );
}
