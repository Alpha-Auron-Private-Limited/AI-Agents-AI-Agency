import { motion } from "framer-motion";
import { ArrowUpRight, Hammer, Info, MapPin, Rocket, BookOpen, FlaskConical } from "lucide-react";
import { DELIVERY } from "../data/content";
import { SITE } from "../data/site";
import { EASE, Reveal } from "../lib/ui";

const VERBS = [
  { w: "Learn.", I: BookOpen },
  { w: "Build.", I: Hammer },
  { w: "Test.", I: FlaskConical },
  { w: "Deploy.", I: Rocket },
];

export default function Delivery() {
  return (
    <section id="delivery" className="relative overflow-hidden bg-lav py-24 text-ink sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-0 h-[36rem] w-[36rem] rounded-full bg-white/80 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-blue-700">Training delivery</p>
        </Reveal>
        <h2 className="display mt-6 grid grid-cols-2 gap-x-4 gap-y-6 text-[clamp(1.9rem,6vw,4.6rem)] text-ink lg:grid-cols-4">
          {VERBS.map(({ w, I }, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.14, ease: EASE }}
              className="block border-t-2 border-ink pt-4"
            >
              <span className="mb-3 flex items-center justify-between text-blue-700">
                <span className="mono-label">0{i + 1}</span>
                <I size={20} aria-hidden="true" />
              </span>
              <span className={i === 3 ? "text-gradient-deep" : ""}>{w}</span>
            </motion.span>
          ))}
        </h2>

        <div className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="space-y-6">
            <Reveal>
              <dl className="panel-light overflow-hidden rounded-3xl">
                {DELIVERY.map((d) => (
                  <div key={d.k} className="grid gap-1 border-b border-abyss/10 px-6 py-4 last:border-b-0 sm:grid-cols-[13rem_1fr] sm:gap-6 sm:px-8">
                    <dt className="mono-label pt-1 text-slate-600">{d.k}</dt>
                    <dd className="font-display text-[1.02rem] font-semibold leading-snug text-ink">{d.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-start gap-4 rounded-3xl border border-electric/25 bg-white/70 p-6">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-electric text-white">
                  <Info size={18} />
                </span>
                <div>
                  <p className="mono-label text-electric">Important curriculum disclosure</p>
                  <p className="mt-2 text-[0.96rem] leading-relaxed text-slate-800">
                    This is a no-code-first curriculum. Students do not need to learn Python or JavaScript to complete the core
                    projects. Students will learn visual API configuration, credentials management, JSON data mapping, and webhook
                    concepts.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal delay={0.08}>
              <div className="relative overflow-hidden rounded-3xl bg-ink p-7 text-white sm:p-8">
                <div className="circuit pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="mono-label text-blue-300">Training schedule</h3>
                    <p className="mono-label rounded-full border border-white/20 px-3 py-1.5 text-white">Batch · {SITE.batch}</p>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    {[
                      ["3", "hours per day"],
                      ["3", "days per week"],
                      ["36", "scheduled classroom hours"],
                    ].map(([n, l]) => (
                      <p key={l}>
                        <span className="block font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{n}</span>
                        <span className="mt-1 block text-sm leading-snug text-slate-300">{l}</span>
                      </p>
                    ))}
                  </div>
                  <div className="mt-7 space-y-2" role="img" aria-label="Four weeks, three sessions per week, three hours per session: 36 scheduled classroom training hours across the four-week period.">
                    {[1, 2, 3, 4].map((wk) => (
                      <div key={wk} className="flex items-center gap-3">
                        <span className="mono-label w-14 flex-none text-slate-400">Week {wk}</span>
                        <div className="grid flex-1 grid-cols-3 gap-2">
                          {[0, 1, 2].map((s) => (
                            <motion.span
                              key={s}
                              initial={{ scaleX: 0, opacity: 0 }}
                              whileInView={{ scaleX: 1, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 0.2 + (wk - 1) * 0.12 + s * 0.06, ease: EASE }}
                              className="mono-label grid h-8 origin-left place-items-center rounded-md bg-gradient-to-r from-electric to-ai text-[0.62rem] text-white"
                            >
                              3 h
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-slate-300">
                    36 scheduled classroom training hours across the four-week period. Exact class weekdays and daily timings will be
                    communicated by the admissions team.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="overflow-hidden rounded-3xl bg-ink text-white">
                <a
                  href={SITE.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open the Alpha Auron Academy location in Google Maps (opens in a new tab)"
                  className="group relative block h-52 overflow-hidden bg-[#0c1230]"
                >
                  <svg viewBox="0 0 400 208" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
                    <g stroke="#3B82F6" strokeOpacity="0.16">
                      {Array.from({ length: 11 }, (_, i) => (
                        <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="208" />
                      ))}
                      {Array.from({ length: 6 }, (_, i) => (
                        <line key={`h${i}`} x1="0" y1={i * 40 + 4} x2="400" y2={i * 40 + 4} />
                      ))}
                    </g>
                    <path d="M-10 150 C 80 140 130 120 200 104 S 330 60 410 48" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="5" />
                    <path d="M-10 150 C 80 140 130 120 200 104 S 330 60 410 48" stroke="#EDE9FE" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="6 8" />
                    <path d="M120 -10 C 140 50 170 80 200 104 S 250 170 262 220" stroke="#A855F7" strokeOpacity="0.5" strokeWidth="3" />
                    <path d="M0 40 L 150 84 M 250 126 L 400 170 M 300 0 L 284 70" stroke="#93C5FD" strokeOpacity="0.25" strokeWidth="2" />
                    <text x="296" y="42" fill="#93C5FD" fillOpacity="0.8" fontSize="8" fontFamily="monospace" letterSpacing="1.5">
                      MADANAPALLI ROAD
                    </text>
                  </svg>
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-ring rounded-full border border-plasma" aria-hidden="true" />
                    <span className="relative grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-electric to-plasma shadow-[0_0_40px_#7C3AED] transition-transform duration-300 group-hover:scale-110">
                      <MapPin size={22} />
                    </span>
                  </span>
                  <span className="mono-label absolute bottom-3 left-4 text-slate-300">Stylised location preview</span>
                  <span className="mono-label absolute right-4 top-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-ink">
                    Open map <ArrowUpRight size={12} />
                  </span>
                </a>
                <div className="p-7 sm:p-8">
                  <h3 className="mono-label text-blue-300">Training location</h3>
                  <p className="mt-3 font-display text-xl font-bold">Alpha Auron Academy, Punganur, Andhra Pradesh.</p>
                  <address className="mt-3 text-[0.95rem] not-italic leading-relaxed text-slate-300">
                    {SITE.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                  <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full sm:w-auto">
                    <MapPin size={16} /> Get directions on Google Maps
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
