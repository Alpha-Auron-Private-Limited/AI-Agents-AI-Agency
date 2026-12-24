import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { PACKAGES } from "../data/content";
import { SITE } from "../data/site";
import { cx, EASE, Reveal, SectionHeading, Tilt, useEnrol } from "../lib/ui";

const SKIN = [
  {
    card: "border border-neon/30 bg-white/[0.03]",
    accent: "text-blue-300",
    check: "bg-neon/15 text-blue-300",
    btn: "btn-ghost",
  },
  {
    card: "beam-border border border-indigo-400/30 bg-gradient-to-b from-abyss/70 via-ink/80 to-ink/90",
    accent: "text-indigo-300",
    check: "bg-indigo-400/20 text-indigo-200",
    btn: "btn-primary",
  },
  {
    card: "border border-plasma/50 bg-gradient-to-b from-deepviolet/80 via-[#1c1147] to-ink shadow-[0_40px_120px_-50px_#A855F7]",
    accent: "text-purple-300",
    check: "bg-plasma/25 text-purple-200",
    btn: "btn-light",
  },
];

function Includes({ items, check, strongFirst }: { items: string[]; check: string; strongFirst: boolean }) {
  const [all, setAll] = useState(false);
  return (
    <>
      <ul className="relative mt-4 grid gap-3 sm:max-lg:grid-cols-2">
        {items.map((it, k) => (
          <li
            key={it}
            className={cx(
              "flex items-start gap-3 text-[0.93rem] leading-snug",
              k === 0 && strongFirst ? "font-semibold text-white" : "text-slate-200",
              k > 5 && !all && "max-sm:hidden"
            )}
          >
            <span className={cx("mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full", check)}>
              <Check size={12} strokeWidth={3} />
            </span>
            {it}
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-expanded={all}
        onClick={() => setAll((v) => !v)}
        className="relative mt-4 flex min-h-11 w-full items-center justify-center rounded-xl border border-white/15 text-sm font-semibold text-white sm:hidden"
      >
        {all ? "Show fewer" : `Show all ${items.length} inclusions`}
      </button>
    </>
  );
}

export default function Pricing() {
  const { choose } = useEnrol();
  return (
    <section id="packages" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-bg absolute inset-0 opacity-70" />
        <div className="absolute -left-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-electric/20 blur-[140px]" />
        <div className="absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-ai/25 blur-[150px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Course packages and pricing"
          title="Three packages. Clear prices. Nothing hidden."
          lead="Standard package prices are shown below. Each higher level includes everything in the level before it."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-start">
          {PACKAGES.map((p, i) => {
            const s = SKIN[i];
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{ duration: 0.85, delay: i * 0.13, ease: EASE }}
                className={cx(i === 1 && "lg:mt-8", i === 2 && "lg:mt-16")}
              >
                <Tilt max={3.5} className={cx("group relative flex h-full flex-col rounded-[1.75rem] p-7 backdrop-blur-md sm:p-8", s.card)}>
                  <span
                    className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(420px circle at var(--gx,50%) var(--gy,0%), rgba(168,85,247,0.16), transparent 60%)" }}
                    aria-hidden="true"
                  />
                  <div className="relative flex items-center justify-between">
                    <p className={cx("mono-label", s.accent)}>Package {p.no}</p>
                    <span className="flex items-end gap-1" aria-hidden="true">
                      {[0, 1, 2].map((b) => (
                        <span
                          key={b}
                          className={cx("w-1.5 rounded-sm", b <= i ? "bg-gradient-to-t from-neon to-plasma" : "bg-white/15")}
                          style={{ height: `${10 + b * 5}px` }}
                        />
                      ))}
                    </span>
                  </div>
                  <h3 className="display relative mt-6 text-[1.6rem] text-white">{p.name}</h3>
                  <p className="relative mt-2 text-sm text-slate-300">{p.subtitle}</p>

                  <p className="relative mt-8 flex items-start gap-1 font-display font-extrabold tracking-tight text-white">
                    <span className="mt-1.5 text-2xl">₹</span>
                    <span className="text-6xl leading-none">{p.price}</span>
                  </p>
                  <p className="mono-label relative mt-3 text-slate-400">Standard package price</p>

                  <button type="button" onClick={() => choose(p.id)} className={cx("btn relative mt-8 w-full", s.btn)}>
                    {p.cta} <ArrowRight size={16} />
                  </button>

                  <p className="mono-label relative mt-9 text-slate-300">Includes</p>
                  <Includes items={p.includes} check={s.check} strongFirst={i > 0} />
                </Tilt>
              </motion.div>
            );
          })}
        </div>

        <Reveal className="mt-12">
          <a
            href="#offer"
            className="group flex flex-col gap-4 rounded-3xl border border-plasma/40 bg-gradient-to-r from-electric/20 via-ai/20 to-plasma/20 p-6 transition-colors hover:border-plasma sm:flex-row sm:items-center sm:justify-between sm:p-7"
          >
            <span>
              <span className="mono-label text-purple-200">January 2027 batch</span>
              <span className="mt-2 block font-display text-lg font-semibold text-white sm:text-xl">
                All three training levels for ₹4,999 as one promotional bundle.
              </span>
              <span className="mt-1 block text-sm text-slate-300">Pre-booking deadline: {SITE.deadlineLabel} IST.</span>
            </span>
            <span className="inline-flex min-h-11 items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.09em] text-white">
              See the January offer <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
