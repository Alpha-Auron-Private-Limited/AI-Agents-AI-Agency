import { motion } from "framer-motion";
import { AlertTriangle, BadgeCheck, QrCode, ShieldCheck } from "lucide-react";
import { FREE_CERTS, FREE_CERT_POLICY, PAID_CERTS, PAID_CERT_NOTES } from "../data/content";
import { EASE, Reveal, SectionHeading, Tilt } from "../lib/ui";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const TOTAL = PAID_CERTS.reduce((s, c) => s + c.fee, 0);
const COMBO = 1050;

function CertificateMock() {
  return (
    <Tilt max={8} className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-electric/40 to-plasma/40 blur-3xl" aria-hidden="true" />
      <div className="relative rounded-2xl bg-white p-2 shadow-2xl">
        <div className="rounded-xl border-2 border-abyss/80 p-6 text-ink sm:p-8">
          <div className="flex items-center justify-between">
            <span className="mono-label text-[0.56rem] text-slate-600">Alpha Auron Academy</span>
            <span className="mono-label rounded-full bg-lav px-2 py-1 text-[0.56rem] text-ai">Illustrative preview</span>
          </div>
          <p className="mono-label mt-8 text-electric">Certificate of</p>
          <p className="display mt-1 text-3xl text-ink">Participation</p>
          <div className="mt-6 space-y-2" aria-hidden="true">
            <span className="block h-2 w-3/4 rounded bg-slate-200" />
            <span className="block h-2 w-1/2 rounded bg-slate-200" />
          </div>
          <div className="mt-8 flex items-end justify-between">
            <div>
              <span className="block h-px w-28 bg-ink" />
              <span className="mono-label mt-2 block text-[0.56rem] text-slate-600">Certificate ID · where supported</span>
            </div>
            <span className="grid h-14 w-14 place-items-center rounded-lg border border-abyss/20 text-abyss">
              <QrCode size={34} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </Tilt>
  );
}

export default function Certificates() {
  return (
    <section id="certificates" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-electric/15 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[40rem] w-[40rem] rounded-full bg-deepviolet/40 blur-[160px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <SectionHeading
              label="Certificate system"
              title="Your learning journey deserves recognition"
              lead="Alpha Auron Academy has two certificate categories, and they are kept clearly separate."
            />
            <Reveal delay={0.2}>
              <ol className="mt-8 grid gap-3 sm:grid-cols-2">
                <li className="rounded-2xl border border-neon/40 bg-neon/10 p-5">
                  <p className="mono-label text-blue-200">Category A</p>
                  <p className="mt-2 font-display text-lg font-semibold text-white">Free participation certificates.</p>
                </li>
                <li className="rounded-2xl border border-plasma/40 bg-plasma/10 p-5">
                  <p className="mono-label text-purple-200">Category B</p>
                  <p className="mt-2 font-display text-lg font-semibold text-white">Optional paid assessment-based certificates.</p>
                </li>
              </ol>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <CertificateMock />
          </Reveal>
        </div>

        {/* A — free */}
        <div className="mt-24">
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mono-label text-blue-300">A</p>
                <h3 className="display mt-2 text-2xl text-white sm:text-4xl">Eight free participation certificates</h3>
              </div>
              <p className="inline-flex items-center gap-3 self-start rounded-full bg-gradient-to-r from-electric to-ai px-5 py-3 font-display text-sm font-bold uppercase tracking-[0.1em] text-white shadow-[0_0_44px_-8px_#3B82F6] sm:self-auto">
                <BadgeCheck size={18} /> 100% free — no additional fee
              </p>
            </div>
          </Reveal>

          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
            <div className="mono-label hidden grid-cols-[3.5rem_1.25fr_1fr_1fr] gap-4 border-b border-white/10 px-7 py-4 text-slate-400 md:grid" aria-hidden="true">
              <span>No.</span>
              <span>Certificate name</span>
              <span>Issued based on</span>
              <span>When students receive it</span>
            </div>
            <ol>
              {FREE_CERTS.map((c, i) => (
                <motion.li
                  key={c.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -30px 0px" }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
                  className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 border-b border-white/[0.07] px-5 py-4 last:border-b-0 hover:bg-white/[0.04] md:grid-cols-[3.5rem_1.25fr_1fr_1fr] md:items-center md:px-7"
                >
                  <span className="row-span-3 font-display text-xl font-extrabold text-gradient md:row-span-1">{i + 1}</span>
                  <span className="font-display text-[0.98rem] font-semibold text-white">{c.name}</span>
                  <span className="text-sm text-slate-300">
                    <span className="mono-label mr-2 text-[0.6rem] text-slate-400 md:hidden">Based on</span>
                    {c.basis}
                  </span>
                  <span className="text-sm text-slate-300">
                    <span className="mono-label mr-2 text-[0.6rem] text-slate-400 md:hidden">When</span>
                    {c.when} <span className="text-plasma">→</span> {c.short}
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <Reveal>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <h4 className="mono-label flex items-center gap-2 text-blue-300">
                  <ShieldCheck size={14} /> Free certificate policy
                </h4>
                <ul className="mt-5 space-y-3">
                  {FREE_CERT_POLICY.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[0.94rem] leading-relaxed text-slate-200">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-neon" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <blockquote className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-electric to-ai p-8">
                <p className="mono-label text-blue-100">AAU's promise</p>
                <p className="mt-4 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                  Students don't have to pay extra to receive recognition for participating in their learning journey.
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* B — paid */}
        <div className="mt-24">
          <Reveal>
            <p className="mono-label text-purple-300">B · Optional paid assessment certificates</p>
            <h3 className="display mt-2 text-2xl text-white sm:text-4xl">Advanced assessment &amp; skill recognition</h3>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
              These certificates are optional. They are issued by Alpha Auron University (AAU) only after students register for the
              relevant assessment, satisfy the requirements, and pass.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                <div className="mono-label hidden grid-cols-[1.2fr_1.2fr_5rem] gap-4 border-b border-white/10 px-7 py-4 text-slate-400 sm:grid" aria-hidden="true">
                  <span>Certificate</span>
                  <span>Assessment requirement</span>
                  <span className="text-right">Fee</span>
                </div>
                <ul>
                  {PAID_CERTS.map((c) => (
                    <li
                      key={c.name}
                      className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-white/[0.07] px-5 py-4 hover:bg-white/[0.04] sm:grid-cols-[1.2fr_1.2fr_5rem] sm:items-center sm:px-7"
                    >
                      <span className="font-display text-[0.98rem] font-semibold text-white">{c.name}</span>
                      <span className="col-start-1 row-start-2 text-sm text-slate-300 sm:col-start-2 sm:row-start-1">{c.req}</span>
                      <span className="col-start-2 row-span-2 row-start-1 self-center text-right font-display text-lg font-bold text-white sm:col-start-3 sm:row-span-1">
                        {inr(c.fee)}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="flex items-center justify-between gap-4 bg-white/[0.05] px-5 py-5 sm:px-7">
                  <span className="mono-label text-slate-300">Individual certificate total (sum of listed fees)</span>
                  <span className="font-display text-xl font-extrabold text-white">{inr(TOTAL)}</span>
                </p>
              </div>
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.08}>
                <div className="beam-border rounded-3xl bg-gradient-to-b from-deepviolet/70 to-ink p-7 sm:p-8">
                  <p className="mono-label text-purple-200">All-certificates combo · optional</p>
                  <p className="display mt-4 text-xl text-white">All 7 assessment certificates</p>
                  <p className="mt-3 font-display text-5xl font-extrabold tracking-tight text-white">
                    {inr(COMBO)} <span className="text-lg font-semibold uppercase tracking-wide text-purple-200">only</span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200">
                    An optional combo offer, subject to the relevant assessment and eligibility requirements. Proposed price.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="flex items-start gap-3 rounded-3xl border-2 border-dashed border-plasma/60 bg-plasma/10 p-6">
                  <AlertTriangle size={18} className="mt-0.5 flex-none text-purple-200" />
                  <div>
                    <p className="mono-label text-purple-100">Pricing validation — pending confirmation</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-100">
                      The seven listed fees add up to {inr(TOTAL)}. The proposed combo is {inr(COMBO)} — a difference of{" "}
                      {inr(TOTAL - COMBO)}. Combo pricing is proposed and awaits administrator confirmation before any payment
                      checkout is published.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal className="mt-6">
            <ul className="grid gap-x-10 gap-y-3 rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:grid-cols-2">
              {PAID_CERT_NOTES.map((n) => (
                <li key={n} className="flex items-start gap-3 text-[0.94rem] leading-relaxed text-slate-200">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-plasma" />
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
