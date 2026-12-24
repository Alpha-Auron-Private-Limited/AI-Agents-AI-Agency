import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import NeuralField from "./NeuralField";
import { WORKFLOW_STEPS } from "../data/content";
import { EASE, Magnetic, MiniFlow } from "../lib/ui";

const HeroScene = lazy(() => import("./three/HeroScene"));

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Static SVG core — shown while 3D loads, when WebGL is unavailable, or under reduced motion. */
function CoreFallback() {
  const nodes = [
    [330, 150], [92, 232], [262, 318], [136, 96], [300, 250], [70, 160], [210, 62], [200, 345],
  ];
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 m-auto h-full max-h-[34rem] w-full" aria-hidden="true">
      <defs>
        <radialGradient id="cf-core">
          <stop offset="0" stopColor="#EDE9FE" />
          <stop offset="0.3" stopColor="#3B82F6" />
          <stop offset="0.75" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#4C1D95" />
        </radialGradient>
        <radialGradient id="cf-glow">
          <stop offset="0" stopColor="#7C3AED" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#cf-glow)" />
      <g fill="none" strokeWidth="1">
        <ellipse cx="200" cy="200" rx="150" ry="58" stroke="#3B82F6" strokeOpacity="0.5" transform="rotate(-18 200 200)" />
        <ellipse cx="200" cy="200" rx="165" ry="120" stroke="#A855F7" strokeOpacity="0.4" transform="rotate(28 200 200)" />
        <ellipse cx="200" cy="200" rx="140" ry="150" stroke="#3B82F6" strokeOpacity="0.3" transform="rotate(62 200 200)" />
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <line x1="200" y1="200" x2={x} y2={y} stroke="#93C5FD" strokeOpacity="0.3" />
          <circle cx={x} cy={y} r="5" fill={i % 2 ? "#A855F7" : "#3B82F6"} />
          <circle cx={x} cy={y} r="2" fill="#F8FAFC" />
        </g>
      ))}
      <circle cx="200" cy="200" r="54" fill="url(#cf-core)" />
      <circle cx="200" cy="200" r="72" fill="none" stroke="#3B82F6" strokeOpacity="0.6" strokeDasharray="3 7" />
    </svg>
  );
}

function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"pending" | "3d" | "fallback">("pending");
  const [lite, setLite] = useState(false);
  const [active, setActive] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return setMode("fallback");
    let ok = false;
    try {
      const c = document.createElement("canvas");
      ok = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      ok = false;
    }
    if (!ok) return setMode("fallback");
    setLite(window.matchMedia("(max-width: 1023px)").matches || (navigator.hardwareConcurrency || 8) <= 4);
    const id = window.setTimeout(() => setMode("3d"), 80);
    return () => window.clearTimeout(id);
  }, [reduce]);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.02 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || !active) return;
    const id = window.setInterval(() => setTick((t) => (t + 1) % WORKFLOW_STEPS.length), 1700);
    return () => window.clearInterval(id);
  }, [reduce, active]);

  const fallback = <CoreFallback />;

  return (
    <div ref={ref} className="relative h-[23rem] sm:h-[30rem] lg:-mr-20 lg:h-[min(42rem,74vh)] xl:-mr-28">
      {mode === "3d" ? (
        <Boundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <HeroScene active={active} lite={lite} />
          </Suspense>
        </Boundary>
      ) : (
        fallback
      )}

      {/* floating interface panels */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
        className="absolute right-[4%] top-[3%] lg:right-[16%] lg:top-[8%]"
      >
        <div className="glass beam-border animate-float flex items-center gap-3 rounded-2xl px-4 py-3">
          <span className="font-display text-4xl font-extrabold leading-none text-gradient">13</span>
          <span className="mono-label leading-[1.5] text-slate-100">
            Advanced
            <br />
            Learning Modules
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.35, duration: 0.8, ease: EASE }}
        className="absolute left-0 top-[14%] hidden sm:block lg:left-[2%]"
      >
        <div className="glass animate-float-slow flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4">
          <span className="relative grid h-2 w-2 place-items-center">
            <span className="absolute h-2 w-2 animate-ring rounded-full bg-neon" />
            <span className="h-2 w-2 rounded-full bg-neon" />
          </span>
          <span className="mono-label text-slate-100">Research Agent</span>
          <span className="mono-label text-slate-400">collecting</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.55, duration: 0.8, ease: EASE }}
        className="absolute bottom-[30%] right-0 hidden sm:block lg:right-[10%]"
      >
        <div className="glass animate-float flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4 [animation-delay:-3s]">
          <span className="h-2 w-2 animate-blink rounded-full bg-plasma" />
          <span className="mono-label text-slate-100">Support Agent</span>
          <span className="mono-label text-slate-400">drafting</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.25, duration: 0.8, ease: EASE }}
        className="absolute bottom-[2%] left-0 w-[min(100%,21rem)] lg:bottom-[9%] lg:left-[4%]"
      >
        <div className="glass animate-float-slow rounded-2xl p-3.5 [animation-delay:-5s]">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="mono-label text-slate-400">workflow.preview</span>
            <span className="mono-label flex items-center gap-1.5 text-blue-200" aria-live="off">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-neon" />
              {WORKFLOW_STEPS[tick].status}
            </span>
          </div>
          <MiniFlow steps={["Trigger", "Agent", "Sheets", "WhatsApp"]} active={!reduce} />
        </div>
      </motion.div>

      <p className="mono-label absolute bottom-0 right-2 hidden text-slate-400 lg:right-[14%] lg:block">Illustrative visualisation</p>
    </div>
  );
}

const HIGHLIGHTS = [
  ["4", "Weeks"],
  ["28", "Days"],
  ["n8n", "Centric Training"],
  ["No-Code", "First"],
  ["Practical", "Projects"],
];

export default function Hero() {
  const line1 = ["Don't", "just", "use", "AI."];
  const { scrollY } = useScroll();
  const glowA = useTransform(scrollY, [0, 900], [0, 190]);
  const glowB = useTransform(scrollY, [0, 900], [0, -120]);
  const gridY = useTransform(scrollY, [0, 900], [0, 70]);
  return (
    <section id="home" className="relative isolate overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <motion.div style={{ y: gridY }} className="grid-bg absolute inset-0" />
        <motion.div style={{ y: glowA }} className="absolute -left-48 -top-32 h-[40rem] w-[40rem] rounded-full bg-electric/25 blur-[150px]" />
        <motion.div style={{ y: glowB }} className="absolute -right-40 top-1/4 h-[42rem] w-[42rem] rounded-full bg-ai/25 blur-[160px]" />
        <div className="absolute left-1/3 top-0 h-[120%] w-px rotate-[24deg] bg-gradient-to-b from-transparent via-neon/40 to-transparent" />
        <div className="absolute left-2/3 top-0 h-[120%] w-px rotate-[24deg] bg-gradient-to-b from-transparent via-plasma/30 to-transparent" />
        <NeuralField className="absolute inset-0 h-full w-full opacity-45" density={0.00005} maxNodes={60} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-6 pb-10 pt-28 lg:min-h-[calc(100svh-6.75rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-4 lg:pb-5 lg:pt-[5.5rem]">
          <div className="relative z-10">
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="eyebrow text-blue-300">
              Alpha Auron Academy presents
            </motion.p>

            <h1 className="display mt-5 text-[clamp(2.1rem,5vw,4.2rem)] leading-[1]">
              <span className="block text-white">
                {line1.map((w, i) => (
                  <span key={w} className="mr-[0.24em] inline-block overflow-hidden pb-[0.06em] align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.85, delay: 0.15 + i * 0.09, ease: EASE }}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="text-gradient block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.55, ease: EASE }}
                >
                  Build your own AI agents.
                </motion.span>
              </span>
            </h1>

            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9, ease: EASE }}>
              <p className="mt-5 font-display text-lg font-semibold text-white sm:text-xl">No-Code AI Automation &amp; Agency Development</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Learn to build intelligent AI agents, automate complex workflows, connect business applications, and develop
                AI-powered solutions using n8n and leading AI technologies.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Magnetic className="w-full sm:w-auto">
                  <a href="#program" className="btn btn-primary w-full whitespace-nowrap sm:w-auto">
                    Explore the program <ArrowRight size={16} />
                  </a>
                </Magnetic>
                <a href="#packages" className="btn btn-ghost whitespace-nowrap">
                  <Layers size={16} /> View course packages
                </a>
              </div>

              <p className="mt-7 max-w-md border-l-2 border-plasma pl-4 font-display text-base font-semibold leading-snug text-white sm:text-lg">
                Students leave with real workflows, not just theory.
              </p>

              <p className="mono-label mt-5 flex flex-wrap gap-x-2 gap-y-1 text-slate-300">
                {["n8n", "OpenAI", "Gemini", "WhatsApp API", "Google Sheets"].map((t, i) => (
                  <span key={t} className="flex items-center gap-2">
                    {i > 0 && <span className="text-plasma">|</span>}
                    {t}
                  </span>
                ))}
              </p>
            </motion.div>
          </div>

          <HeroVisual />
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-ink/40 backdrop-blur-sm">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:grid-cols-5 sm:px-8">
          {HIGHLIGHTS.map(([v, l], i) => (
            <motion.div
              key={l}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + i * 0.08, duration: 0.6, ease: EASE }}
              className={
                "flex flex-col-reverse gap-1 border-white/10 py-5 sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0 " +
                (i === 4 ? "col-span-2 border-t sm:col-span-1 sm:border-t-0" : i > 1 ? "border-t sm:border-t-0" : "")
              }
            >
              <dt className="mono-label text-slate-400">{l}</dt>
              <dd className="font-display text-2xl font-bold tracking-tight text-white">{v}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
