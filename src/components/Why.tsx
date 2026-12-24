import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Bot, Check, Flag, MessageCircle, RotateCcw, Sparkles, Table2, Zap } from "lucide-react";
import { WHY_POINTS, WORKFLOW_STEPS } from "../data/content";
import { cx, SectionHeading, staggerChild, staggerParent } from "../lib/ui";

const ICONS = [Zap, Bot, Sparkles, Table2, MessageCircle, Flag];

function WorkflowDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  const [run, setRun] = useState(0);
  const last = WORKFLOW_STEPS.length - 1;

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setStep(last);
    setStep(-1);
    let i = -1;
    const id = window.setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= last) window.clearInterval(id);
    }, 1150);
    return () => window.clearInterval(id);
  }, [inView, run, reduce, last]);

  const status = step < 0 ? "Standing by" : WORKFLOW_STEPS[step].status;

  return (
    <div ref={ref} className="glass relative overflow-hidden rounded-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
        <p className="mono-label text-slate-300">
          workflow <span className="text-slate-500">/</span> enquiry-to-whatsapp <span className="text-slate-500">/</span>{" "}
          <span className="text-blue-300">demo</span>
        </p>
        <div className="flex items-center gap-3">
          <p className="mono-label flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-3 py-1.5 text-blue-100" role="status">
            <span className={cx("h-1.5 w-1.5 rounded-full bg-neon", step < last && step >= 0 && "animate-blink")} />
            {status}
          </p>
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className="mono-label flex min-h-9 items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-white transition-colors hover:border-plasma hover:bg-ai/30"
          >
            <RotateCcw size={13} /> Replay
          </button>
        </div>
      </div>

      <div className="circuit relative px-5 py-8 sm:px-7 lg:py-12">
        <ol className="flex flex-col lg:flex-row lg:items-stretch">
          {WORKFLOW_STEPS.map((s, i) => {
            const Icon = ICONS[i];
            const on = step >= i;
            const current = step === i;
            return (
              <li key={s.node} className="flex flex-col lg:min-w-0 lg:flex-1 lg:flex-row lg:items-center">
                <div
                  className={cx(
                    "relative flex items-center gap-4 rounded-2xl border p-4 transition-all duration-500 lg:w-full lg:flex-col lg:items-start lg:gap-3",
                    on ? "border-neon/60 bg-abyss/70 shadow-[0_0_34px_-10px_#3B82F6]" : "border-white/10 bg-ink/70",
                    current && "ring-1 ring-plasma/70"
                  )}
                >
                  <span
                    className={cx(
                      "grid h-11 w-11 flex-none place-items-center rounded-xl transition-colors duration-500",
                      on ? "bg-gradient-to-br from-electric to-ai text-white" : "bg-white/5 text-slate-400"
                    )}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cx("block font-display text-sm font-semibold", on ? "text-white" : "text-slate-300")}>{s.node}</span>
                    <span className="mono-label mt-1 block text-[0.62rem] text-slate-400">{s.sub}</span>
                  </span>
                  <span
                    className={cx(
                      "grid h-5 w-5 flex-none place-items-center rounded-full transition-all duration-300 lg:absolute lg:right-3 lg:top-3",
                      step > i || (on && i === last) ? "scale-100 bg-neon text-white" : "scale-0"
                    )}
                    aria-hidden="true"
                  >
                    <Check size={12} strokeWidth={3} />
                  </span>
                </div>
                {i < last && (
                  <span className="relative ml-[2.35rem] block h-6 w-px flex-none bg-white/15 lg:ml-0 lg:h-px lg:w-5 xl:w-8" aria-hidden="true">
                    <span
                      className={cx(
                        "absolute inset-0 origin-top bg-gradient-to-b from-neon to-plasma transition-transform duration-700 lg:origin-left lg:bg-gradient-to-r",
                        step > i ? "scale-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100"
                      )}
                    />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="grid gap-4 border-t border-white/10 px-5 py-5 sm:px-7 lg:grid-cols-[1fr_auto] lg:items-center">
        <ol className="mono-label flex flex-wrap gap-x-5 gap-y-2 text-[0.64rem]">
          {WORKFLOW_STEPS.map((s, i) => (
            <li key={s.status} className={cx("flex items-center gap-2 transition-colors duration-500", step >= i ? "text-blue-200" : "text-slate-400")}>
              <span className="text-slate-400">0{i + 1}</span> {s.status}
            </li>
          ))}
        </ol>
        <p className="text-xs leading-relaxed text-slate-400">Visual demonstration only — no external automation runs from this page.</p>
      </div>
    </div>
  );
}

export default function Why() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-abyss/70 blur-[140px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading label="Why this program stands out" title="You don't watch automation here. You wire it." />
          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:justify-self-end">
            This is the kind of visual workflow you assemble in n8n: a trigger, an agent, a model, your business tools, and a result
            you can check. Watch one run, node by node.
          </p>
        </div>

        <div className="mt-12">
          <WorkflowDemo />
        </div>

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {WHY_POINTS.map((p) => (
            <motion.li key={p.title} variants={staggerChild} className="group border-t border-white/15 py-7">
              <h3 className="flex items-start gap-3 font-display text-lg font-semibold tracking-tight text-white">
                <span className="mt-2 h-1.5 w-1.5 flex-none bg-gradient-to-br from-neon to-plasma transition-transform duration-300 group-hover:scale-[2.2]" />
                {p.title}
              </h3>
              <p className="mt-3 pl-[1.15rem] text-[0.95rem] leading-relaxed text-slate-300">{p.body}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
