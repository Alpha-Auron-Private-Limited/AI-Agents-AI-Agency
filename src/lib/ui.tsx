import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import markSrc from "../assets/logo-mark.png";
import type { Level } from "../data/curriculum";
import type { PackageId } from "../data/site";

export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- enrolment context: package choice travels to the admission form ---------- */
interface EnrolCtx {
  pkg: PackageId | "";
  setPkg: (p: PackageId | "") => void;
  choose: (p: PackageId) => void;
}
export const EnrolContext = createContext<EnrolCtx>({ pkg: "", setPkg: () => {}, choose: () => {} });
export const useEnrol = () => useContext(EnrolContext);

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/* ---------- hooks ---------- */
export function useMedia(query: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
}
export const useFinePointer = () => useMedia("(hover: hover) and (pointer: fine)");

export function useCountdown(iso: string) {
  const target = useMemo(() => new Date(iso).getTime(), [iso]);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    valid: Number.isFinite(target),
    expired: diff <= 0,
    d: Math.floor(diff / 864e5),
    h: Math.floor(diff / 36e5) % 24,
    m: Math.floor(diff / 6e4) % 60,
    s: Math.floor(diff / 1e3) % 60,
  };
}

/* ---------- motion primitives ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -70px 0px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
export const staggerChild = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const onMove = (e: PointerEvent) => {
    if (!fine || reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.2);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} className={cx("inline-flex", className)} style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.div>
  );
}

export function Tilt({ children, className, max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const onMove = (e: PointerEvent) => {
    if (!fine || reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
    ref.current.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
    ref.current.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

/* ---------- shared pieces ---------- */
export function SectionHeading({
  label,
  title,
  lead,
  tone = "dark",
  center = false,
  className,
}: {
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  center?: boolean;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cx("max-w-3xl", center && "mx-auto text-center", className)}>
      <Reveal>
        <p className={cx("eyebrow", dark ? "text-blue-300" : "text-electric")}>{label}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={cx("display mt-5 text-[clamp(1.7rem,4.1vw,3.2rem)]", dark ? "text-white" : "text-ink")}>{title}</h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.16}>
          <p className={cx("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-slate-300" : "text-slate-600")}>{lead}</p>
        </Reveal>
      )}
    </div>
  );
}

export const LEVEL_STYLE: Record<Level, { dot: string; chip: string; chipLight: string; glow: string }> = {
  starter: {
    dot: "bg-neon",
    chip: "border-neon/40 bg-neon/10 text-blue-200",
    chipLight: "border-electric/25 bg-electric/10 text-electric",
    glow: "rgba(59,130,246,0.55)",
  },
  professional: {
    dot: "bg-indigo-400",
    chip: "border-indigo-400/40 bg-indigo-400/10 text-indigo-200",
    chipLight: "border-indigo-600/25 bg-indigo-600/10 text-indigo-700",
    glow: "rgba(99,102,241,0.55)",
  },
  mastery: {
    dot: "bg-plasma",
    chip: "border-plasma/40 bg-plasma/10 text-purple-200",
    chipLight: "border-ai/25 bg-ai/10 text-ai",
    glow: "rgba(168,85,247,0.55)",
  },
};

export function LevelChip({ level, label, light }: { level: Level; label: string; light?: boolean }) {
  const s = LEVEL_STYLE[level];
  return (
    <span className={cx("mono-label inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1", light ? s.chipLight : s.chip)}>
      <span className={cx("h-1.5 w-1.5 rounded-full", s.dot)} />
      {label}
    </span>
  );
}

/** Official Alpha Auron mark (unaltered asset from alphaauron.com) with the academy name set in type. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("flex items-center gap-3", className)}>
      <img src={markSrc} alt="Alpha Auron official logo" width={40} height={40} className="h-9 w-9 flex-none sm:h-10 sm:w-10" />
      <span className="whitespace-nowrap leading-none">
        <span className="block font-display text-[0.82rem] font-bold tracking-[0.1em] text-white sm:text-[0.92rem]">ALPHA AURON</span>
        <span className="mt-1.5 block font-mono text-[0.58rem] tracking-[0.5em] text-blue-300">ACADEMY</span>
      </span>
    </span>
  );
}

/** Small animated workflow chain used in project and agent previews. */
export function MiniFlow({ steps, active = true, light }: { steps: string[]; active?: boolean; light?: boolean }) {
  return (
    <ol className="flex items-stretch" aria-label={`Example workflow: ${steps.join(", then ")}`}>
      {steps.map((s, i) => (
        <li key={s} className="flex min-w-0 flex-1 items-center">
          <span
            className={cx(
              "mono-label block w-full truncate rounded-md border px-1.5 py-2 text-center text-[0.6rem] tracking-[0.06em]",
              light ? "border-electric/20 bg-white text-abyss" : "border-white/15 bg-white/5 text-slate-100"
            )}
            style={active ? { animation: `flow-step 3.2s ease-in-out ${i * 0.45}s infinite` } : undefined}
          >
            {s}
          </span>
          {i < steps.length - 1 && (
            <span className={cx("relative h-px w-3 flex-none sm:w-4", light ? "bg-electric/30" : "bg-white/25")} aria-hidden>
              {active && (
                <span
                  className="absolute left-0 top-1/2 h-1 w-1 rounded-full bg-plasma shadow-[0_0_8px_#A855F7]"
                  style={{ animation: `travel-x 1.8s linear ${i * 0.45}s infinite` }}
                />
              )}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
