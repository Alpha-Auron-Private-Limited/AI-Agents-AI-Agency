import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PATHWAY } from "../data/content";
import { cx, EASE, SectionHeading, Tilt } from "../lib/ui";

const D = "M0 440 C 190 440 230 262 400 240 S 620 140 800 126 S 1040 34 1200 22";

const SKIN = [
  "border-neon/35 bg-ink/70 shadow-[0_30px_80px_-40px_#3B82F6]",
  "border-indigo-400/45 bg-gradient-to-b from-abyss/80 to-ink/80 shadow-[0_30px_80px_-36px_#6366F1]",
  "border-plasma/55 bg-gradient-to-b from-deepviolet/70 to-ink/85 shadow-[0_30px_90px_-30px_#A855F7]",
];

export default function Pathway() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <section id="pathway" className="relative overflow-hidden bg-gradient-to-b from-ink via-navy to-ink py-24 sm:py-32">
      <div className="circuit pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          center
          label="Three-level learning pathway"
          title="One pathway. Three levels of capability."
          lead="Each level builds directly on the one before it. Start where you are, and go as far as you want to take it."
        />

        <div ref={ref} className="relative mt-14 lg:mt-10">
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1200 460" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="pw-grad" x1="0" x2="1" y1="0" y2="0">
                <stop stopColor="#3B82F6" />
                <stop offset="1" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <path d={D} stroke="rgba(147,197,253,0.3)" strokeWidth="2" strokeDasharray="3 9" />
            <motion.path d={D} stroke="url(#pw-grad)" strokeWidth="3" strokeLinecap="round" style={{ pathLength: draw }} />
          </svg>

          <div className="absolute bottom-6 left-[1.2rem] top-6 w-px bg-white/15 lg:hidden" aria-hidden="true">
            <motion.div className="h-full w-full origin-top bg-gradient-to-b from-neon to-plasma" style={{ scaleY: draw }} />
          </div>

          <ol className="relative grid gap-7 lg:grid-cols-3 lg:gap-8">
            {PATHWAY.map((p, i) => (
              <motion.li
                key={p.no}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{ duration: 0.8, delay: i * 0.14, ease: EASE }}
                className={cx("relative pl-12 lg:pl-0", i === 0 && "lg:mt-44", i === 1 && "lg:mt-24")}
              >
                <span
                  className="absolute left-[0.45rem] top-9 grid h-6 w-6 place-items-center rounded-full border border-white/30 bg-ink lg:hidden"
                  aria-hidden="true"
                >
                  <span className={cx("h-2 w-2 rounded-full", i === 0 ? "bg-neon" : i === 1 ? "bg-indigo-400" : "bg-plasma")} />
                </span>
                <Tilt className={cx("relative rounded-3xl border p-7 backdrop-blur-md sm:p-8", SKIN[i])}>
                  <div className="flex items-center justify-between">
                    <p className="mono-label text-slate-300">Level {p.no}</p>
                    <span className="flex gap-1" aria-hidden="true">
                      {[0, 1, 2].map((b) => (
                        <span key={b} className={cx("h-4 w-1.5 rounded-sm", b <= i ? "bg-gradient-to-t from-neon to-plasma" : "bg-white/15")} />
                      ))}
                    </span>
                  </div>
                  <h3 className="display mt-6 text-2xl text-white">{p.name}</h3>
                  <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white">{p.price}</p>
                  <p className="mono-label mt-6 text-blue-300">Focus</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-200">{p.focus}</p>
                  <a
                    href="#packages"
                    className="mt-7 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-plasma"
                  >
                    View package details <ArrowUpRight size={15} />
                  </a>
                </Tilt>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
