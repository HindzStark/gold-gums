"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  EnvelopeSimple,
  LinkedinLogo,
  MapPin,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { contact, navLinks } from "@/lib/data";
import { mapLink } from "@/lib/locations";
import { useLocations } from "./LocationsProvider";
import { Magnetic } from "@/components/motion/primitives";
import { getLenis } from "@/components/motion/SmoothScroll";

export default function Footer() {
  const locations = useLocations();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);
  const ctaScale = useTransform(scrollYProgress, [0, 0.6], [0.92, 1]);

  const toTop = () => {
    const l = getLenis();
    if (l) l.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={ref} className="relative overflow-hidden bg-bark-950 text-cream-200">
      <motion.div style={{ scale: ctaScale }} className="container-x pb-16 pt-24 md:pt-32">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="eyebrow !text-cream-300/70">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" /> Manufactured in Sagar
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[0.95] tracking-tightest text-cream-50 md:text-7xl">
              Let&apos;s make something
              <br />
              that <span className="italic text-ember-400">holds.</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 md:justify-end">
            <Magnetic>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid h-36 w-36 place-items-center overflow-hidden rounded-full bg-ember-600 text-center text-sm font-medium text-cream-50 md:h-44 md:w-44"
              >
                <span className="absolute inset-0 scale-0 rounded-full bg-cream-100 transition-transform duration-700 ease-expo group-hover:scale-100" />
                <span className="relative flex flex-col items-center gap-2 transition-colors duration-500 group-hover:text-bark-900">
                  <WhatsappLogo size={26} weight="fill" />
                  Start a<br />conversation
                </span>
              </a>
            </Magnetic>
            <Link
              href="/contact"
              className="group flex items-center gap-2 rounded-full border border-cream-100/20 px-6 py-3 text-sm transition-colors hover:border-cream-100/60"
            >
              Request a sample
              <ArrowUpRight size={16} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
            </Link>
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-cream-100/10 pt-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_0.8fr]">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-300/60">Visit</p>
            {locations.map((loc) => (
              <a key={loc.name} href={mapLink(loc)} target="_blank" rel="noopener noreferrer" className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-ember-400" />
                <div>
                  <p className="text-sm text-cream-50">
                    {loc.name}
                    {loc.isMain && <span className="text-ember-300"> &middot; Main factory</span>}
                  </p>
                  <p className="text-sm text-cream-300/80">{loc.address}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-300/60">Talk</p>
            {contact.phones.map((p) => (
              <a key={p} href={`tel:+91${p}`} className="flex items-center gap-3 text-sm hover:text-cream-50">
                <Phone size={16} className="text-ember-400" />
                <span className="font-mono">+91 {p.replace(/(\d{5})(\d{5})/, "$1 $2")}</span>
              </a>
            ))}
            {contact.emails.map((e) => (
              <a key={e} href={`mailto:${e}`} className="flex items-center gap-3 text-sm hover:text-cream-50">
                <EnvelopeSimple size={16} className="text-ember-400" />
                {e}
              </a>
            ))}
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-300/60">Explore</p>
            <ul className="mt-3 space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-2 text-sm">
                    <span className="h-px w-0 bg-ember-400 transition-all duration-500 ease-expo group-hover:w-4" />
                    <span className="transition-colors group-hover:text-cream-50">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex gap-2">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-full border border-cream-100/15 transition-colors hover:bg-cream-100 hover:text-bark-900"
              >
                <LinkedinLogo size={18} weight="fill" />
              </a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-cream-100/15 transition-colors hover:bg-cream-100 hover:text-bark-900"
              >
                <WhatsappLogo size={18} weight="fill" />
              </a>
            </div>
            <button
              onClick={toTop}
              className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cream-300/70 hover:text-cream-50"
            >
              Back to top
              <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-full border border-cream-100/20">
                <ArrowUp size={14} className="transition-transform duration-500 ease-expo group-hover:-translate-y-[150%]" />
              </span>
            </button>
          </div>
        </div>
      </motion.div>

      <div className="relative overflow-hidden">
        <motion.p
          style={{ y: wordY }}
          aria-hidden
          className="select-none whitespace-nowrap text-center font-display text-[25vw] leading-[0.78] tracking-tightest text-cream-100/[0.06]"
        >
          Gold Gums
        </motion.p>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t border-cream-100/10 py-6 font-mono text-[11px] uppercase tracking-[0.18em] text-cream-300/50 md:flex-row">
        <p>&copy; {new Date().getFullYear()} Gold Gums. All rights reserved.</p>
        <p>Industrial adhesives &middot; Sagar, Madhya Pradesh</p>
      </div>
    </footer>
  );
}
