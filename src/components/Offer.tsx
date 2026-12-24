import { motion } from "framer-motion";
import { ArrowRight, CalendarClock, Check, MessageCircle } from "lucide-react";
import { OFFER_CONDITIONS } from "../data/content";
import { SITE, WA_ADMISSIONS } from "../data/site";
import { EASE, Magnetic, Reveal, useCountdown, useEnrol } from "../lib/ui";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Offer() {
  const { choose } = useEnrol();
  const c = useCountdown(SITE.deadlineISO);

  return (
    <section id="offer" className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute left-1/2 top-1/2 h-[90rem] w-[90rem] -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-60 blur-3xl"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0 8%, rgba(37,99,235,0.55) 14%, transparent 22% 40%, rgba(168,85,247,0.5) 48%, transparent 56% 72%, rgba(59,130,246,0.45) 80%, transparent 88%)",
          }}
        />
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ai/30 blur-[150px]" />
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="beam-border rounded-[2rem] bg-ink/75 shadow-[0_0_120px_-30px_#7C3AED] backdrop-blur-xl"
        >
          <div className="relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -top-1/2 left-0 h-[200%] w-1/3 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
              style={{ animation: "sweep 7s ease-in-out infinite" }}
              aria-hidden="true"
            />
            <div className="relative text-center">
              <p className="eyebrow text-purple-200">January special offer</p>
              <h2 className="display mx-auto mt-6 max-w-4xl text-[clamp(1.6rem,4vw,3rem)] text-white">
                One opportunity. Three levels. One special price.
              </h2>

              <p className="mt-10 font-display text-sm font-semibold uppercase tracking-[0.2em] text-slate-200 sm:text-base">All 3 training packages for</p>
              <p className="text-gradient mt-1 font-display text-[clamp(4.2rem,15vw,10rem)] font-extrabold leading-[0.95] tracking-tighter">₹4,999</p>

              <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-3 gap-y-2 font-display text-base font-semibold text-slate-200 sm:text-lg">
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5">₹4,999</span>
                <span className="text-plasma">+</span>
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5">₹9,999</span>
                <span className="text-plasma">+</span>
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5">₹14,999</span>
                <span className="text-plasma">=</span>
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 line-through decoration-plasma decoration-2">₹29,997</span>
              </div>
              <p className="mono-label mt-3 text-slate-400">Standard combined package value · January promotional price ₹4,999</p>

              <p className="mx-auto mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 font-display text-lg font-extrabold uppercase tracking-[0.08em] text-ink shadow-[0_0_60px_-10px_#A855F7] sm:text-xl">
                Save ₹24,998
              </p>
            </div>

            <div className="relative mt-12 grid gap-5 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
                <dl className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="mono-label text-blue-300">Offer validity</dt>
                    <dd className="mt-2 font-display text-lg font-semibold text-white">{SITE.batch} batch.</dd>
                  </div>
                  <div>
                    <dt className="mono-label text-blue-300">Pre-booking deadline</dt>
                    <dd className="mt-2 font-display text-lg font-semibold text-white">
                      {SITE.deadlineLabel} <span className="text-purple-200">IST</span>
                    </dd>
                  </div>
                </dl>

                {c.valid && (
                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="mono-label flex items-center gap-2 text-slate-300">
                      <CalendarClock size={14} /> {c.expired ? "Pre-booking window" : "Time left to pre-book"}
                    </p>
                    {c.expired ? (
                      <p className="mt-3 font-display text-lg font-semibold text-white">
                        The pre-booking deadline has passed. Contact admissions for current availability.
                      </p>
                    ) : (
                      <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-label={`${c.d} days, ${c.h} hours, ${c.m} minutes left to pre-book`}>
                        {[
                          [c.d, "Days"],
                          [c.h, "Hours"],
                          [c.m, "Min"],
                          [c.s, "Sec"],
                        ].map(([v, l]) => (
                          <div key={l as string} className="rounded-2xl border border-white/15 bg-ink/70 px-1 py-3 text-center">
                            <span className="block font-display text-3xl font-extrabold tabular-nums tracking-tight text-white sm:text-4xl">
                              {pad(v as number)}
                            </span>
                            <span className="mono-label mt-1 block text-[0.6rem] text-slate-400">{l}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <p className="mt-4 text-xs leading-relaxed text-slate-400">
                      Counts down to 12:00 AM Indian Standard Time (UTC+05:30) on 31 December 2026. The deadline is fixed and does not
                      extend automatically.
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
                <h3 className="mono-label text-blue-300">Offer conditions</h3>
                <ul className="mt-4 space-y-3">
                  {OFFER_CONDITIONS.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-[0.93rem] leading-relaxed text-slate-200">
                      <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-neon/20 text-blue-200">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-2xl border border-dashed border-plasma/50 bg-plasma/10 p-4 text-sm leading-relaxed text-slate-100">
                  <strong className="font-semibold text-white">Optional, and separate:</strong> the all-certificates combo (proposed
                  ₹1,050) covers paid assessment certificates only.{" "}
                  <a href="#certificates" className="font-semibold text-white underline underline-offset-4">
                    See certificate details
                  </a>
                  .
                </p>
              </div>
            </div>

            <Reveal className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {!c.expired && (
                <Magnetic className="w-full sm:w-auto">
                  <button type="button" onClick={() => choose("january")} className="btn btn-primary w-full !px-8 !py-4 !text-[0.85rem] sm:w-auto">
                    Reserve my January seat <ArrowRight size={17} />
                  </button>
                </Magnetic>
              )}
              <a href={WA_ADMISSIONS} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full !py-4 sm:w-auto">
                <MessageCircle size={17} /> Talk to admissions
              </a>
            </Reveal>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
