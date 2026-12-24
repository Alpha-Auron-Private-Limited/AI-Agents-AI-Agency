import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { BookOpen, CalendarDays, Database, Filter, Info, LifeBuoy, Mail, Search, TrendingUp, Cpu } from "lucide-react";
import { AGENTS, type Agent } from "../data/content";
import { cx, EASE, MiniFlow, Reveal, SectionHeading } from "../lib/ui";

const ICONS = [Search, LifeBuoy, TrendingUp, Filter, Database, Mail, CalendarDays, BookOpen];
const POS = AGENTS.map((_, i) => {
  const a = ((-90 + i * 45) * Math.PI) / 180;
  return { x: 50 + Math.cos(a) * 39, y: 50 + Math.sin(a) * 39 };
});

function AgentDetail({ a }: { a: Agent }) {
  return (
    <div className="space-y-5">
      <div>
        <p className="mono-label text-blue-300">Agent purpose</p>
        <p className="mt-2 text-[0.97rem] leading-relaxed text-slate-100">{a.purpose}</p>
      </div>
      <div className="grid gap-3">
        <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06] p-4">
          <p className="mono-label text-slate-400">Example input</p>
          <p className="mt-2 text-sm leading-relaxed text-white">{a.input}</p>
        </div>
        <div className="rounded-2xl rounded-br-sm border border-neon/40 bg-gradient-to-br from-electric/25 to-ai/25 p-4">
          <p className="mono-label text-blue-200">Example output</p>
          <p className="mt-2 text-sm leading-relaxed text-white">{a.output}</p>
        </div>
      </div>
      <div>
        <p className="mono-label text-blue-300">Connected tools</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {a.tools.map((t) => (
            <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-100">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="mono-label mb-3 text-blue-300">Example workflow</p>
        <MiniFlow steps={a.flow} />
      </div>
    </div>
  );
}

export default function Agents() {
  const [sel, setSel] = useState(0);
  const [live, setLive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(() => setLive(true), reduce ? 0 : 2300);
    return () => window.clearTimeout(id);
  }, [inView, reduce]);

  const a = AGENTS[sel];

  return (
    <section id="agents" className="relative overflow-hidden bg-[#0b0a22] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-[-10%] top-1/4 h-[44rem] w-[44rem] rounded-full bg-deepviolet/50 blur-[160px]" />
        <div className="absolute right-[-10%] top-0 h-[30rem] w-[30rem] rounded-full bg-electric/20 blur-[140px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          center
          label="AI agent showcase"
          title="Meet the agents you will learn to build"
          lead="Eight agents, each with one job, connected through a shared core. Select any agent to see what it does."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* network */}
          <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[34rem]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
              <motion.polygon
                points={POS.map((p) => `${p.x},${p.y}`).join(" ")}
                stroke="#A855F7"
                strokeOpacity="0.35"
                strokeWidth="0.25"
                className={live ? "dash-flow" : ""}
                style={{ strokeDasharray: "1.2 1.8" }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1.9, duration: 0.8 }}
              />
              {POS.map((p, i) => (
                <g key={i}>
                  <motion.line
                    x1="50"
                    y1="50"
                    x2={p.x}
                    y2={p.y}
                    stroke={sel === i ? "#EDE9FE" : "#3B82F6"}
                    strokeWidth={sel === i ? 0.55 : 0.3}
                    strokeOpacity={sel === i ? 0.95 : 0.55}
                    initial={{ pathLength: 0 }}
                    animate={inView ? { pathLength: 1 } : {}}
                    transition={{ delay: 1.15 + i * 0.08, duration: 0.7, ease: EASE }}
                  />
                  {live && !reduce && (
                    <circle r="0.9" fill={i % 2 ? "#A855F7" : "#93C5FD"}>
                      <animateMotion
                        dur={`${2.2 + (i % 3) * 0.5}s`}
                        begin={`${i * 0.27}s`}
                        repeatCount="indefinite"
                        path={i % 2 ? `M${p.x} ${p.y} L50 50` : `M50 50 L${p.x} ${p.y}`}
                      />
                    </circle>
                  )}
                </g>
              ))}
            </svg>

            {/* core */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: EASE }}
              className="absolute left-1/2 top-1/2 grid h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center"
            >
              <span className="absolute inset-0 animate-ring rounded-full border border-neon/60" aria-hidden="true" />
              <span className="absolute inset-0 animate-ring rounded-full border border-plasma/50 [animation-delay:1.2s]" aria-hidden="true" />
              <span className="absolute -inset-3 animate-spin-slow rounded-full border border-dashed border-white/25" aria-hidden="true" />
              <span className="relative grid h-full w-full place-items-center rounded-full bg-gradient-to-br from-electric via-ai to-deepviolet shadow-[0_0_70px_-6px_#7C3AED]">
                <span className="text-center">
                  <Cpu size={20} className="mx-auto text-white" aria-hidden="true" />
                  <span className="mono-label mt-1 block text-[0.56rem] text-white">AI Core</span>
                </span>
              </span>
            </motion.div>

            {/* agent nodes */}
            {AGENTS.map((ag, i) => {
              const Icon = ICONS[i];
              const on = sel === i;
              return (
                <motion.button
                  key={ag.key}
                  type="button"
                  aria-pressed={on}
                  aria-label={`${ag.name}: ${ag.purpose}`}
                  onClick={() => setSel(i)}
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.09, duration: 0.6, ease: EASE }}
                  style={{ left: `${POS[i].x}%`, top: `${POS[i].y}%` }}
                  className="group absolute flex w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                >
                  <span
                    className={cx(
                      "grid h-11 w-11 place-items-center rounded-full border backdrop-blur-md transition-all duration-300 sm:h-14 sm:w-14",
                      on
                        ? "scale-110 border-white bg-gradient-to-br from-electric to-plasma text-white shadow-[0_0_34px_-2px_#A855F7]"
                        : "border-white/25 bg-ink/80 text-blue-200 group-hover:border-neon group-hover:text-white"
                    )}
                  >
                    <Icon size={18} />
                  </span>
                  <span className={cx("mono-label rounded bg-[#0b0a22]/80 px-1 text-[0.6rem] tracking-[0.06em] sm:text-[0.64rem]", on ? "text-white" : "text-slate-300")}>
                    {ag.short}
                  </span>
                </motion.button>
              );
            })}

            <p className="mono-label absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-slate-300" role="status">
              <span className={cx("h-1.5 w-1.5 rounded-full", live ? "animate-blink bg-neon" : "bg-slate-500")} />
              {live ? "Agent network active — demo" : "Initialising network"}
            </p>
          </div>

          {/* console (desktop) */}
          <div className="glass beam-border hidden rounded-3xl p-8 lg:block">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <h3 className="display text-2xl text-white">{a.name}</h3>
              <span className="mono-label flex-none rounded-full border border-white/20 px-2.5 py-1 text-slate-300">Educational demo</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={a.key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                <AgentDetail a={a} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* agent cards */}
        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AGENTS.map((ag, i) => {
            const Icon = ICONS[i];
            const on = sel === i;
            return (
              <motion.li
                key={ag.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.07, ease: EASE }}
                className={cx(
                  "rounded-2xl border transition-all duration-300",
                  on ? "border-plasma/70 bg-gradient-to-b from-ai/25 to-transparent shadow-[0_0_40px_-18px_#A855F7]" : "border-white/10 bg-white/[0.03] hover:border-neon/50"
                )}
              >
                <button type="button" aria-pressed={on} onClick={() => setSel(i)} className="flex w-full items-start gap-4 p-5 text-left">
                  <span className={cx("grid h-10 w-10 flex-none place-items-center rounded-xl", on ? "bg-gradient-to-br from-electric to-plasma text-white" : "bg-white/[0.07] text-blue-200")}>
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block font-display text-[0.9rem] font-bold uppercase tracking-wide text-white">{ag.name}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-slate-300">{ag.purpose}</span>
                  </span>
                </button>
                {on && (
                  <div className="border-t border-white/10 p-5 lg:hidden">
                    <AgentDetail a={ag} />
                  </div>
                )}
              </motion.li>
            );
          })}
        </ul>

        <Reveal className="mt-10">
          <p className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-slate-300">
            <Info size={16} className="mt-0.5 flex-none text-purple-300" />
            Educational demonstrations. These examples show what each type of agent can be configured to do in class — they are not
            live, deployed services running on this website.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
