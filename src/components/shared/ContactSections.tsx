"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle,
  Clock,
  EnvelopeSimple,
  MapPin,
  Phone,
  Plus,
  WarningCircle,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { contact, faqs } from "@/lib/data";
import { mapEmbed, mapLink } from "@/lib/locations";
import { useLocations } from "@/components/layout/LocationsProvider";
import { EASE, Magnetic, Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion/primitives";

/* ---------- Quick channels ---------- */
export function Channels() {
  const items = [
    { icon: WhatsappLogo, label: "WhatsApp", value: `+91 ${contact.phones[0]}`, href: contact.whatsapp },
    { icon: Phone, label: "Call", value: `+91 ${contact.phones[1]}`, href: `tel:+91${contact.phones[1]}` },
    { icon: EnvelopeSimple, label: "Email", value: contact.emails[0], href: `mailto:${contact.emails[0]}` },
  ];
  return (
    <section className="container-x">
      <Stagger className="grid gap-px overflow-hidden rounded-[28px] border border-bark-800/10 bg-bark-800/10 md:grid-cols-3">
        {items.map(({ icon: Icon, label, value, href }) => (
          <StaggerItem key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group relative flex h-full items-center justify-between gap-4 overflow-hidden bg-cream-50 p-7 transition-colors duration-500"
            >
              <span className="absolute inset-0 translate-y-full bg-bark-900 transition-transform duration-700 ease-expo group-hover:translate-y-0" />
              <span className="relative flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ember-600 text-cream-50">
                  <Icon size={20} weight="fill" />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-bark-500 transition-colors group-hover:text-cream-300/70">
                    {label}
                  </span>
                  <span className="block text-[15px] text-bark-900 transition-colors group-hover:text-cream-50">{value}</span>
                </span>
              </span>
              <ArrowUpRight size={18} className="relative text-bark-500 transition-all duration-500 ease-expo group-hover:rotate-45 group-hover:text-cream-50" />
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* ---------- Locations + map + hours ---------- */
export function Locations() {
  const locations = useLocations();
  // Tracked by name: the list changes on the factory switch date.
  const [selected, setSelected] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const loc = locations.find((l) => l.name === selected) ?? locations[0];

  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="font-mono text-ember-600">(01)</span> Locations
            </p>
          </Reveal>
          <SplitText text="Find us in Sagar." italicWords={["Sagar."]} className="h-display mt-6 text-5xl md:text-6xl" />
          <Reveal delay={0.1}>
            <p className="body-copy mt-6">Visit our factory or office during working hours below.</p>
          </Reveal>

          <div className="mt-10 space-y-3">
            {locations.map((l) => (
              <button
                key={l.name}
                onClick={() => setSelected(l.name)}
                className="relative flex w-full items-start gap-4 rounded-[22px] p-5 text-left"
              >
                {loc.name === l.name && (
                  <motion.span
                    layoutId="loc-active"
                    className="absolute inset-0 rounded-[22px] bg-bark-900"
                    transition={{ type: "spring", stiffness: 260, damping: 30 }}
                  />
                )}
                <span
                  className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                    loc.name === l.name ? "bg-ember-600 text-cream-50" : "bg-cream-200 text-bark-700"
                  }`}
                >
                  <MapPin size={20} weight="fill" />
                </span>
                <span className="relative">
                  <span className={`block font-display text-2xl tracking-tight transition-colors duration-500 ${loc.name === l.name ? "text-cream-50" : "text-bark-900"}`}>
                    {l.name}
                    {l.isMain && (
                      <span className="ml-3 inline-block rounded-full bg-ember-600 px-2.5 py-1 align-middle font-mono text-[10px] uppercase tracking-[0.15em] text-cream-50">
                        Main factory
                      </span>
                    )}
                  </span>
                  <span className={`block text-sm transition-colors duration-500 ${loc.name === l.name ? "text-cream-300" : "text-bark-500"}`}>
                    {l.address}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-10 rounded-[22px] border border-bark-800/10 bg-cream-50 p-6">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bark-500">
              <Clock size={14} /> Access on given time
            </p>
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="text-left text-bark-400">
                  <th className="pb-2 font-normal">Day</th>
                  <th className="pb-2 font-normal">Working</th>
                  <th className="pb-2 font-normal">Lunch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bark-800/10">
                {contact.hours.map((h) => (
                  <tr key={h.day} className="text-bark-700">
                    <td className="py-2.5 pr-3">{h.day}</td>
                    <td className={`py-2.5 pr-3 font-mono text-[13px] ${h.work === "Closed" ? "text-ember-600" : ""}`}>{h.work}</td>
                    <td className="py-2.5 font-mono text-[13px]">{h.lunch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>

        <Reveal className="relative min-h-[420px] overflow-hidden rounded-[32px] bg-cream-200 lg:min-h-full">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={loc.coords}
              className="absolute inset-0"
              initial={{ clipPath: "circle(0% at 50% 50%)" }}
              animate={{ clipPath: "circle(100% at 50% 50%)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
              {!loaded[loc.name] && (
                <div className="absolute inset-0 overflow-hidden bg-cream-200">
                  <motion.div
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-cream-50/70 to-transparent"
                    animate={{ x: ["-100%", "250%"] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              )}
              <iframe
                src={mapEmbed(loc)}
                title={`Map: ${loc.name}`}
                loading="lazy"
                onLoad={() => setLoaded((s) => ({ ...s, [loc.name]: true }))}
                className="h-full w-full border-0 grayscale-[0.4] sepia-[0.25]"
              />
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-cream-50/90 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bark-800 backdrop-blur">
            {loc.name} &middot; Sagar
          </div>
          <a
            href={mapLink(loc)}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-bark-900 px-5 py-3 text-sm text-cream-50"
          >
            Open in Google Maps <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Form: validated, hands the message to WhatsApp ---------- */
type Field = { id: string; label: string; type: "text" | "email" | "tel" | "textarea"; placeholder: string; required?: boolean; helper?: string; full?: boolean };
const fields: Field[] = [
  { id: "name", label: "Name", type: "text", placeholder: "Your full name", required: true },
  { id: "email", label: "Email", type: "email", placeholder: "you@company.in", required: true },
  { id: "contact", label: "Contact no.", type: "tel", placeholder: "10-digit mobile", required: true },
  { id: "whatsapp", label: "WhatsApp no.", type: "tel", placeholder: "If different" },
  { id: "state", label: "State", type: "text", placeholder: "e.g. Madhya Pradesh", helper: "Within India" },
  { id: "city", label: "City", type: "text", placeholder: "e.g. Jabalpur" },
  { id: "title", label: "Subject", type: "text", placeholder: "Sample request, pricing, a grade for my plant...", full: true },
  { id: "description", label: "Message", type: "textarea", placeholder: "Tell us about your machine, paper grade and monthly volume.", required: true, full: true },
];

export function ContactForm() {
  const [data, setData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = (data[f.id] ?? "").trim();
      if (f.required && !v) e[f.id] = `${f.label} is required.`;
      else if (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v)) e[f.id] = "Enter a valid email address.";
      else if (f.type === "tel" && v && !/^[+\d\s-]{10,15}$/.test(v)) e[f.id] = "Enter a valid phone number.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const lines = fields
      .filter((f) => data[f.id]?.trim())
      .map((f) => `${f.label}: ${data[f.id].trim()}`)
      .join("\n");
    const url = `${contact.whatsapp}?text=${encodeURIComponent(`New enquiry from goldgums.in\n\n${lines}`)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section className="bg-bark-950 py-24 text-cream-100 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow !text-cream-300/60">
            <span className="font-mono text-ember-400">(02)</span> Write to us
          </p>
          <h2 className="mt-6 font-display text-5xl leading-[0.95] tracking-tightest md:text-6xl">
            Any suggestion? <span className="italic text-ember-400">We&apos;re listening.</span>
          </h2>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-cream-300/80">
            Fill out the form and we&apos;ll get back to you as soon as possible. Your message opens
            in WhatsApp, ready to send to our sales desk.
          </p>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="flex min-h-[420px] flex-col items-start justify-center rounded-[28px] border border-cream-100/10 p-10"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.15 }}
                  className="grid h-16 w-16 place-items-center rounded-full bg-ember-600"
                >
                  <CheckCircle size={30} weight="fill" />
                </motion.span>
                <h3 className="mt-6 font-display text-4xl tracking-tight">Almost there.</h3>
                <p className="mt-3 max-w-md text-cream-300/80">
                  We opened WhatsApp with your message filled in. Press send there and our team will reply.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setData({});
                  }}
                  className="mt-8 rounded-full border border-cream-100/20 px-6 py-3 text-sm hover:border-cream-100/60"
                >
                  Write another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={submit}
                exit={{ opacity: 0, y: -20 }}
                className="grid gap-x-6 gap-y-7 sm:grid-cols-2"
              >
                {fields.map((f, i) => (
                  <motion.div
                    key={f.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE, delay: i * 0.05 }}
                    className={`flex flex-col gap-2 ${f.full ? "sm:col-span-2" : ""}`}
                  >
                    <label htmlFor={f.id} className="flex justify-between text-sm text-cream-200">
                      <span>
                        {f.label}
                        {f.required && <span className="text-ember-400"> *</span>}
                      </span>
                      {f.helper && <span className="font-mono text-[11px] text-cream-300/50">{f.helper}</span>}
                    </label>
                    <div className="group relative">
                      {f.type === "textarea" ? (
                        <textarea
                          id={f.id}
                          rows={4}
                          placeholder={f.placeholder}
                          value={data[f.id] ?? ""}
                          onChange={(e) => setData({ ...data, [f.id]: e.target.value })}
                          aria-invalid={!!errors[f.id]}
                          className="peer w-full resize-none border-b border-cream-100/20 bg-transparent pb-3 text-base text-cream-50 placeholder:text-cream-300/35 focus:outline-none"
                        />
                      ) : (
                        <input
                          id={f.id}
                          type={f.type}
                          placeholder={f.placeholder}
                          value={data[f.id] ?? ""}
                          onChange={(e) => setData({ ...data, [f.id]: e.target.value })}
                          aria-invalid={!!errors[f.id]}
                          className="peer w-full border-b border-cream-100/20 bg-transparent pb-3 text-base text-cream-50 placeholder:text-cream-300/35 focus:outline-none"
                        />
                      )}
                      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ember-500 transition-transform duration-700 ease-expo peer-focus:scale-x-100" />
                    </div>
                    <AnimatePresence>
                      {errors[f.id] && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex items-center gap-1.5 text-xs text-ember-300"
                        >
                          <WarningCircle size={14} /> {errors[f.id]}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
                <div className="sm:col-span-2">
                  <Magnetic>
                    <button
                      type="submit"
                      className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-ember-600 py-3 pl-7 pr-3 text-sm font-medium text-cream-50 active:scale-[0.97]"
                    >
                      <span className="absolute inset-0 -translate-x-full rounded-full bg-cream-100 transition-transform duration-700 ease-expo group-hover:translate-x-0" />
                      <span className="relative transition-colors duration-500 group-hover:text-bark-900">Send via WhatsApp</span>
                      <span className="relative grid h-9 w-9 place-items-center rounded-full bg-cream-50 text-bark-900 transition-colors duration-500 group-hover:bg-bark-900 group-hover:text-cream-50">
                        <WhatsappLogo size={16} weight="fill" />
                      </span>
                    </button>
                  </Magnetic>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ accordion ---------- */
export function FAQs() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="font-mono text-ember-600">(03)</span> FAQs
            </p>
          </Reveal>
          <SplitText text="Answers, before you ask." italicWords={["before"]} className="h-display mt-6 text-5xl md:text-6xl" />
          <Reveal delay={0.1}>
            <p className="body-copy mt-6">Products, shipping, samples and more. Still have a question? We&apos;re here to help.</p>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-bark-900 py-2.5 pl-6 pr-2.5 text-sm font-medium text-cream-50"
            >
              Ask on WhatsApp
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ember-600">
                <ArrowUpRight size={14} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
              </span>
            </a>
          </Reveal>
        </div>
        <ul className="border-t border-bark-800/15">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={f.question} delay={i * 0.06} className="border-b border-bark-800/15">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-bark-400">0{i + 1}</span>
                    <span
                      className={`font-display text-2xl tracking-tight transition-colors duration-500 md:text-3xl ${
                        isOpen ? "italic text-ember-600" : "text-bark-900 group-hover:text-ember-600"
                      }`}
                    >
                      {f.question}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 135 : 0, backgroundColor: isOpen ? "#991B1B" : "rgba(34,22,15,0)" }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border ${
                      isOpen ? "border-ember-600 text-cream-50" : "border-bark-800/20 text-bark-800"
                    }`}
                  >
                    <Plus size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pl-10 text-[15px] leading-relaxed text-bark-600">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
