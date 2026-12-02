"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { contact, navLinks } from "@/lib/data";
import { Magnetic } from "@/components/motion/primitives";
import { getLenis } from "@/components/motion/SmoothScroll";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 220 && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4"
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav
          aria-label="Main navigation"
          className={`mx-auto flex max-w-[1400px] items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 ease-expo md:px-4 ${
            scrolled || open
              ? "border-bark-800/10 bg-cream-50/75 shadow-[0_18px_40px_-24px_rgba(34,22,15,0.45)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link href="/" className="group relative z-[2] flex items-center gap-2.5 pl-1" aria-label="Gold Gums home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-cream-200 transition-transform duration-700 ease-expo group-hover:rotate-[200deg]">
              <Image src="/Logo.svg" alt="" width={22} height={22} priority />
            </span>
            <span className="font-display text-[22px] leading-none tracking-tight text-bark-900">
              Gold <span className="italic text-ember-600">Gums</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHovered(null)}>
            {navLinks.map((l) => (
              <li key={l.href} className="relative" onMouseEnter={() => setHovered(l.href)}>
                {hovered === l.href && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full bg-bark-900/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Link
                  href={l.href}
                  className={`relative flex items-center gap-2 px-4 py-2 text-[14px] font-medium transition-colors ${
                    isActive(l.href) ? "text-ember-700" : "text-bark-700 hover:text-bark-900"
                  }`}
                >
                  {isActive(l.href) && (
                    <motion.span layoutId="nav-dot" className="h-1.5 w-1.5 rounded-full bg-ember-600" />
                  )}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="relative z-[2] flex items-center gap-2">
            <Magnetic className="hidden md:inline-block">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-ember-600 py-2.5 pl-4 pr-2.5 text-[14px] font-medium text-cream-50 transition-transform active:scale-[0.97]"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-bark-900 transition-transform duration-500 ease-expo group-hover:translate-y-0" />
                <span className="relative">Message us</span>
                <span className="relative grid h-7 w-7 place-items-center rounded-full bg-cream-50/15">
                  <WhatsappLogo size={15} weight="fill" />
                </span>
              </a>
            </Magnetic>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full bg-bark-900 text-cream-50 lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  className="absolute left-0 top-0 h-[1.5px] w-full bg-current"
                  animate={open ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-[1.5px] w-full bg-current"
                  animate={open ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bark-950 px-6 pb-10 pt-28 text-cream-100 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b border-cream-100/10">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.06 }}
                  >
                    <Link
                      href={l.href}
                      className="flex items-baseline justify-between py-3 font-display text-[44px] leading-none tracking-tightest"
                    >
                      <span className={isActive(l.href) ? "italic text-ember-400" : ""}>{l.label}</span>
                      <span className="font-mono text-xs text-cream-300/60">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="space-y-4"
            >
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-full bg-ember-600 px-6 py-4 text-base font-medium"
              >
                Message on WhatsApp <ArrowUpRight size={18} />
              </a>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cream-300/70">
                +91 {contact.phones[0]} · Sagar, MP
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
