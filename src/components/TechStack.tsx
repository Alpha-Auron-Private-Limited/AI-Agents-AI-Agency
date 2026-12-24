import { motion } from "framer-motion";
import { BrainCircuit, Info, MessagesSquare, Plug, Table2 } from "lucide-react";
import { STACK } from "../data/content";
import { cx, EASE, Reveal, SectionHeading } from "../lib/ui";

const ICON = { ai: BrainCircuit, comms: MessagesSquare, google: Table2, connect: Plug } as const;

function Category({ k, i }: { k: (typeof STACK)[number]; i: number }) {
  const Icon = ICON[k.key as keyof typeof ICON];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
      className="panel-light relative z-10 rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric to-ai text-white">
          <Icon size={18} />
        </span>
        <h3 className="font-display text-base font-bold uppercase tracking-wide text-ink">{k.title}</h3>
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
        {k.items.map((it) => (
          <li key={it} className="rounded-full border border-abyss/15 bg-soft px-3 py-1.5 text-sm font-semibold text-abyss">
            {it}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section id="stack" className="relative overflow-hidden bg-white py-24 text-ink sm:py-32">
      <div className="grid-bg-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="light"
          center
          label="Technology and integrations"
          title="The technology behind intelligent automation"
          lead="n8n sits at the centre. Everything else — models, messaging, workspace apps, and APIs — connects through it."
        />

        <div className="relative mt-14 grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-16">
          {/* animated connections (desktop) */}
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
            {[
              [30, 24],
              [30, 76],
              [70, 24],
              [70, 76],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="50" y1="50" x2={x} y2={y} stroke="#C7D2FE" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                <line
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  stroke={i % 2 ? "#7C3AED" : "#2563EB"}
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  className="dash-flow"
                  style={{ animationDirection: i % 2 ? "reverse" : "normal" }}
                />
              </g>
            ))}
          </svg>

          <div className="order-2 grid gap-5 lg:order-1">
            <Category k={STACK[0]} i={0} />
            <Category k={STACK[1]} i={1} />
          </div>

          {/* hub */}
          <Reveal className="order-1 lg:order-2">
            <div className="relative z-10 mx-auto grid h-52 w-52 place-items-center sm:h-60 sm:w-60">
              <span className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-electric/40" aria-hidden="true" />
              <span className="absolute inset-5 rounded-full bg-gradient-to-br from-electric/15 to-ai/20" aria-hidden="true" />
              <span className="relative grid h-36 w-36 place-items-center rounded-full bg-ink text-center shadow-[0_30px_70px_-20px_rgba(124,58,237,0.75)] sm:h-40 sm:w-40">
                <span>
                  <span className="mono-label block text-[0.58rem] text-blue-300">Core automation platform</span>
                  <span className="text-gradient mt-1 block font-display text-5xl font-extrabold tracking-tight">n8n</span>
                </span>
              </span>
            </div>
            <span className={cx("mx-auto mt-2 block h-8 w-px bg-gradient-to-b from-electric to-transparent lg:hidden")} aria-hidden="true" />
          </Reveal>

          <div className="order-3 grid gap-5">
            <Category k={STACK[2]} i={2} />
            <Category k={STACK[3]} i={3} />
          </div>
        </div>

        <Reveal className="mt-14">
          <div className="mx-auto flex max-w-4xl items-start gap-4 rounded-3xl border border-electric/25 bg-lav/60 p-6 sm:p-7">
            <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-electric text-white">
              <Info size={18} />
            </span>
            <div>
              <p className="mono-label text-electric">Important disclosure</p>
              <p className="mt-2 text-[0.97rem] leading-relaxed text-slate-800">
                Students learn visual configuration, credentials, JSON mapping, and webhook concepts. Third-party API usage, cloud
                hosting, subscriptions, and other external services may involve separate charges outside the course fee.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
