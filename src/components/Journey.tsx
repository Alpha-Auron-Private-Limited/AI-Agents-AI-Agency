import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, Target } from "lucide-react";
import { JOURNEY } from "../data/content";
import { cx, EASE, Reveal, SectionHeading } from "../lib/ui";

export default function Journey() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const w = JOURNEY[active];

  const onKey = (e: KeyboardEvent) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + JOURNEY.length) % JOURNEY.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="journey" className="relative overflow-hidden bg-lav py-24 text-ink sm:py-32 [&_.eyebrow]:text-blue-700">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-white/70 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading tone="light" label="28-day learning journey" title="From your first AI workflow to advanced agent systems" />

        <Reveal delay={0.1} className="mt-12">
          <div role="tablist" aria-label="Weeks of the programme" onKeyDown={onKey} className="grid grid-cols-4 gap-2 sm:gap-4">
            {JOURNEY.map((j, i) => {
              const on = i === active;
              const past = i < active;
              return (
                <button
                  key={j.week}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`week-tab-${i}`}
                  aria-selected={on}
                  aria-controls="week-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className="group relative rounded-2xl px-1 pb-3 pt-3 text-left sm:px-4"
                >
                  {on && (
                    <motion.span
                      layoutId="week-pill"
                      className="absolute inset-0 rounded-2xl bg-white shadow-[0_18px_40px_-22px_rgba(37,99,235,0.6)] ring-1 ring-electric/20"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                  <span className="relative block">
                    <span className={cx("mono-label block transition-colors", on ? "text-electric" : "text-slate-600 group-hover:text-ink")}>
                      Week {j.week}
                    </span>
                    <span className="mt-1 hidden text-xs text-slate-600 sm:block">{j.days}</span>
                    <span className="mt-3 flex gap-[3px]" aria-hidden="true">
                      {Array.from({ length: 7 }, (_, d) => (
                        <span
                          key={d}
                          className={cx(
                            "h-5 flex-1 rounded-[3px] transition-all duration-500",
                            on ? "bg-gradient-to-t from-electric to-ai" : past ? "bg-electric/45" : "bg-abyss/15"
                          )}
                          style={{ transitionDelay: on ? `${d * 40}ms` : "0ms", transform: on ? "scaleY(1)" : "scaleY(0.55)", transformOrigin: "bottom" }}
                        />
                      ))}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div id="week-panel" role="tabpanel" aria-labelledby={`week-tab-${active}`} className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={w.week}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="panel-light grid overflow-hidden rounded-3xl lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
            >
              <div className="relative p-7 sm:p-10">
                <span className="pointer-events-none absolute right-4 top-0 font-display text-[9rem] font-extrabold leading-none text-lav sm:text-[12rem]" aria-hidden="true">
                  {w.week}
                </span>
                <p className="mono-label relative text-electric">
                  Week {w.week} · {w.days}
                </p>
                <h3 className="display relative mt-4 text-2xl text-ink sm:text-3xl">{w.title}</h3>
                <p className="mono-label relative mt-8 text-slate-600">Learning</p>
                <ul className="relative mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {w.learning.map((l, i) => (
                    <motion.li
                      key={l}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.05 }}
                      className="flex items-start gap-3 text-[0.98rem] font-medium text-slate-800"
                    >
                      <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-electric/10 text-electric">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {l}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="relative flex flex-col justify-between gap-8 bg-ink p-7 text-white sm:p-10">
                <div className="circuit pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
                <div className="relative">
                  <p className="mono-label flex items-center gap-2 text-blue-300">
                    <Target size={14} /> Expected practical outcomes
                  </p>
                  <p className="mt-4 font-display text-xl font-semibold leading-snug sm:text-2xl">{w.outcome}</p>
                </div>
                <p className="relative flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 text-sm leading-relaxed text-slate-200">
                  <Info size={16} className="mt-0.5 flex-none text-purple-300" />
                  {w.note}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
