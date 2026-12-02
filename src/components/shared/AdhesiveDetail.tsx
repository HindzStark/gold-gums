"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle, Lightning } from "@phosphor-icons/react/dist/ssr";
import { adhesiveProducts, type AdhesiveProduct } from "@/lib/data";
import {
  EASE,
  ParallaxImage,
  Reveal,
  SplitText,
  Stagger,
  StaggerItem,
} from "@/components/motion/primitives";
import { TiltCard } from "@/components/motion/effects";

function SideNav({ current }: { current: string }) {
  return (
    <nav aria-label="Adhesive products" className="lg:sticky lg:top-28">
      <p className="eyebrow mb-4">Paper adhesive range</p>
      <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0">
        {adhesiveProducts.map((p, i) => {
          const active = p.slug === current;
          return (
            <li key={p.slug} className="relative shrink-0">
              {active && (
                <motion.span
                  layoutId="side-active"
                  className="absolute inset-0 rounded-full bg-bark-900 lg:rounded-2xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Link
                href={`/adhesive-product/${p.slug}`}
                className={`relative flex items-center gap-3 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm transition-colors lg:rounded-2xl lg:border-transparent lg:py-3 ${
                  active ? "border-bark-900 text-cream-50" : "border-bark-800/15 text-bark-700 hover:bg-bark-900/5"
                }`}
              >
                <span className={`font-mono text-[10px] ${active ? "text-ember-300" : "text-bark-400"}`}>
                  0{i + 1}
                </span>
                {p.short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function AdhesiveDetail({ product }: { product: AdhesiveProduct }) {
  const idx = adhesiveProducts.findIndex((p) => p.slug === product.slug);
  const prev = adhesiveProducts[(idx - 1 + adhesiveProducts.length) % adhesiveProducts.length];
  const next = adhesiveProducts[(idx + 1) % adhesiveProducts.length];

  return (
    <div className="container-x pb-24 pt-32 md:pt-40">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
        <aside className="min-w-0">
          <SideNav current={product.slug} />
        </aside>

        <article className="min-w-0">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
            className="eyebrow"
          >
            <span className="font-mono text-ember-600">(0{idx + 1})</span> Adhesive products
          </motion.p>
          <SplitText
            as="h1"
            immediate
            delay={0.45}
            text={product.title}
            className="h-display mt-5 text-5xl md:text-7xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
            className="body-copy mt-6"
          >
            {product.kicker}
          </motion.p>

          <div className="mt-12 grid gap-6 md:grid-cols-[1.25fr_1fr]">
            <ParallaxImage
              src={product.image}
              alt={product.title}
              priority
              className="aspect-[4/3] rounded-[28px] bg-bark-800"
            />
            <Reveal delay={0.1} className="flex flex-col justify-between gap-8 rounded-[28px] bg-bark-900 p-7 text-cream-100 md:p-9">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-ember-600">
                <Lightning size={20} weight="fill" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-300/60">Product info</p>
                <p className="mt-3 text-[15px] leading-relaxed text-cream-200">{product.productInfo}</p>
              </div>
            </Reveal>
          </div>

          <section className="mt-20 grid gap-10 md:grid-cols-[0.35fr_1fr]">
            <Reveal>
              <p className="eyebrow">Description</p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="font-display text-2xl leading-[1.35] tracking-tight text-bark-800 md:text-[1.9rem]">
                {product.description}
              </p>
            </Reveal>
          </section>

          <section className="mt-20">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="h-display text-4xl md:text-5xl">
                Advantages <span className="italic text-ember-600">on the line</span>
              </h2>
              <span className="hidden font-mono text-xs text-bark-400 md:block">
                {String(product.advantages.length).padStart(2, "0")} points
              </span>
            </div>
            <Stagger className="grid gap-px overflow-hidden rounded-[24px] border border-bark-800/10 bg-bark-800/10 sm:grid-cols-2">
              {product.advantages.map((a, i) => (
                <StaggerItem
                  key={a}
                  className="group flex gap-4 bg-cream-50 p-6 transition-colors duration-500 hover:bg-cream-200/70"
                >
                  <span className="font-mono text-xs text-ember-600">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-[15px] leading-relaxed text-bark-700">{a}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          {product.extra && (
            <section className="mt-20 rounded-[32px] bg-cream-200/70 p-7 md:p-12">
              <SplitText text={product.extra.title} className="h-display text-3xl md:text-5xl" />
              <Reveal delay={0.1}>
                <p className="body-copy mt-6">{product.extra.description}</p>
              </Reveal>
              <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
                {product.extra.items.map((it) => (
                  <StaggerItem key={it.name}>
                    <div className="flex h-full gap-4 rounded-2xl bg-cream-50 p-6">
                      <CheckCircle size={22} weight="fill" className="shrink-0 text-ember-600" />
                      <div>
                        <h3 className="font-display text-xl tracking-tight text-bark-900">{it.name}</h3>
                        <p className="mt-1 text-sm text-bark-600">{it.description}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </section>
          )}

          {product.ranges?.map((group) => (
            <section key={group.category} className="mt-20">
              <div className="mb-8 flex items-center gap-4">
                <h2 className="h-display text-4xl md:text-5xl">{group.category}</h2>
                <span className="h-px flex-1 bg-bark-800/15" />
              </div>
              <Stagger
                className={`grid gap-5 ${
                  group.items.length >= 4 ? "sm:grid-cols-2 xl:grid-cols-4" : group.items.length === 1 ? "" : "md:grid-cols-2"
                }`}
              >
                {group.items.map((item) => (
                  <StaggerItem key={item.name} className="h-full">
                    <TiltCard max={5} className="h-full overflow-hidden rounded-[24px] bg-bark-900 text-cream-100">
                      <div className={group.items.length === 1 ? "grid md:grid-cols-[1fr_0.8fr]" : ""}>
                        {item.image && (
                          <div
                            className={`relative overflow-hidden ${
                              group.items.length === 1 ? "aspect-[4/3] md:order-2 md:aspect-auto" : "aspect-[4/3]"
                            }`}
                          >
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover transition-transform duration-[1.2s] ease-expo group-hover:scale-110"
                            />
                          </div>
                        )}
                        <div className="p-6 md:p-7">
                          <h3 className="font-display text-2xl tracking-tight">{item.name}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-cream-300/90">{item.description}</p>
                          {item.specs && (
                            <dl className="mt-5 divide-y divide-cream-100/10 border-t border-cream-100/10">
                              {item.specs.map((s) => (
                                <div key={s.label} className="flex justify-between gap-4 py-2.5 text-sm">
                                  <dt className="text-cream-300/70">{s.label}</dt>
                                  <dd className="font-mono text-cream-50">{s.value}</dd>
                                </div>
                              ))}
                            </dl>
                          )}
                        </div>
                      </div>
                    </TiltCard>
                  </StaggerItem>
                ))}
              </Stagger>
            </section>
          ))}

          <nav className="mt-24 grid gap-4 border-t border-bark-800/15 pt-10 sm:grid-cols-2">
            <Link href={`/adhesive-product/${prev.slug}`} className="group rounded-2xl p-5 transition-colors hover:bg-cream-200/70">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bark-500">
                <ArrowLeft size={12} className="transition-transform duration-500 group-hover:-translate-x-1" /> Previous
              </span>
              <span className="mt-2 block font-display text-2xl tracking-tight text-bark-900 group-hover:italic group-hover:text-ember-600">
                {prev.short}
              </span>
            </Link>
            <Link
              href={`/adhesive-product/${next.slug}`}
              className="group rounded-2xl p-5 text-right transition-colors hover:bg-cream-200/70"
            >
              <span className="flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bark-500">
                Next <ArrowRight size={12} className="transition-transform duration-500 group-hover:translate-x-1" />
              </span>
              <span className="mt-2 block font-display text-2xl tracking-tight text-bark-900 group-hover:italic group-hover:text-ember-600">
                {next.short}
              </span>
            </Link>
          </nav>
        </article>
      </div>
    </div>
  );
}
