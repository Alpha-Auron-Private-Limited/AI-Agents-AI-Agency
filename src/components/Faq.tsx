import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Plus } from "lucide-react";
import { FAQ } from "../data/content";
import { WA_ADMISSIONS } from "../data/site";
import { cx, EASE, Reveal, SectionHeading } from "../lib/ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-navy py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-electric/15 blur-[140px]" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading label="Frequently asked questions" title="Straight answers before you enrol." />
          <Reveal delay={0.15}>
            <div className="glass mt-9 rounded-3xl p-6">
              <p className="font-display text-lg font-semibold text-white">Something else on your mind?</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-300">Ask the admissions team directly on WhatsApp.</p>
              <a href={WA_ADMISSIONS} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-5">
                <MessageCircle size={16} /> Ask admissions
              </a>
            </div>
          </Reveal>
        </div>

        <ol>
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <motion.li
                key={f.q}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -30px 0px" }}
                transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.04, ease: EASE }}
                className={cx("border-b border-white/15 transition-colors", on && "border-neon/60")}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group flex w-full items-start gap-4 py-5 text-left"
                  >
                    <span className={cx("mono-label w-8 flex-none pt-1.5 transition-colors", on ? "text-blue-300" : "text-slate-400")}>Q{i + 1}</span>
                    <span className="flex-1 font-display text-[1.02rem] font-semibold leading-snug text-white sm:text-lg">{f.q}</span>
                    <span
                      className={cx(
                        "grid h-9 w-9 flex-none place-items-center rounded-full border transition-all duration-300",
                        on ? "rotate-45 border-neon bg-neon text-white" : "border-white/25 text-white group-hover:border-neon"
                      )}
                      aria-hidden="true"
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-12 pr-4 text-[0.97rem] leading-relaxed text-slate-300 sm:pr-14">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
