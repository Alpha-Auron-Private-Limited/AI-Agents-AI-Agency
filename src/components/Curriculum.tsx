import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, FolderKanban, Gift } from "lucide-react";
import { CURRICULUM, LEVEL_SHORT, type Level } from "../data/curriculum";
import { cx, EASE, LevelChip, Reveal, SectionHeading } from "../lib/ui";

const BAR: Record<Level, string> = {
  starter: "from-electric to-neon",
  professional: "from-electric to-ai",
  mastery: "from-ai to-plasma",
};
const ALL = CURRICULUM.flatMap((g) => g.modules.map((m) => m.no));

export default function Curriculum() {
  const [open, setOpen] = useState<Set<string>>(() => new Set(["01"]));
  const allOpen = open.size === ALL.length;
  const toggle = (no: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(no)) next.delete(no);
      else next.add(no);
      return next;
    });

  return (
    <section id="curriculum" className="relative bg-soft py-24 text-ink sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading tone="light" label="Full curriculum" title="All 13 modules, in full." />
          <Reveal delay={0.12}>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Every module, every topic, and which package includes it. Open any module to see what is covered.
            </p>
            <nav aria-label="Curriculum packages" className="mt-8 space-y-2">
              {CURRICULUM.map((g) => (
                <a
                  key={g.level}
                  href={`#modules-${g.level}`}
                  className="group flex items-center gap-4 rounded-2xl border border-abyss/10 bg-white p-4 transition-all hover:border-electric/40 hover:shadow-[0_14px_30px_-20px_rgba(37,99,235,0.7)]"
                >
                  <span className={cx("h-10 w-1.5 flex-none rounded-full bg-gradient-to-b", BAR[g.level])} />
                  <span className="min-w-0">
                    <span className="mono-label block text-slate-600">
                      Modules {g.modules[0].no}–{g.modules[g.modules.length - 1].no}
                    </span>
                    <span className="mt-1 block font-display text-[0.95rem] font-semibold text-ink">{g.name}</span>
                  </span>
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => setOpen(allOpen ? new Set() : new Set(ALL))}
              className="btn btn-light mt-6 w-full"
              aria-pressed={allOpen}
            >
              {allOpen ? "Collapse all modules" : "Expand all modules"}
            </button>
          </Reveal>
        </div>

        <div className="space-y-16">
          {CURRICULUM.map((g) => (
            <div key={g.level} id={`modules-${g.level}`} data-anchor className="scroll-mt-24">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-5">
                  <div>
                    <p className="mono-label text-electric">{g.packageNo}</p>
                    <h3 className="display mt-2 text-2xl text-ink sm:text-3xl">{g.name}</h3>
                    {g.note && <p className="mt-2 text-sm font-semibold text-slate-700">{g.note}</p>}
                  </div>
                  <p className="font-display text-2xl font-extrabold tracking-tight text-ink">{g.price}</p>
                </div>
              </Reveal>

              <ol className="mt-2">
                {g.modules.map((m, i) => {
                  const isOpen = open.has(m.no);
                  return (
                    <motion.li
                      key={m.no}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
                      transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                      className="border-b border-abyss/15"
                    >
                      <h4>
                        <button
                          type="button"
                          id={`mod-btn-${m.no}`}
                          aria-expanded={isOpen}
                          aria-controls={`mod-panel-${m.no}`}
                          onClick={() => toggle(m.no)}
                          className="group flex w-full items-start gap-4 py-6 text-left sm:gap-7"
                        >
                          <span
                            className={cx(
                              "w-12 flex-none font-display text-3xl font-extrabold leading-none tracking-tight transition-colors sm:w-16 sm:text-4xl",
                              isOpen ? "text-gradient-deep" : "text-slate-300 group-hover:text-electric"
                            )}
                          >
                            {m.no}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="mono-label block text-slate-600">Module {m.no}</span>
                            <span className="mt-1.5 block font-display text-lg font-bold uppercase leading-tight tracking-tight text-ink sm:text-xl">
                              {m.title}
                            </span>
                            <span className="mt-2 block text-[0.95rem] font-normal leading-relaxed text-slate-600">{m.description}</span>
                          </span>
                          <span
                            className={cx(
                              "mt-1 grid h-10 w-10 flex-none place-items-center rounded-full border transition-all duration-300",
                              isOpen ? "rotate-180 border-electric bg-electric text-white" : "border-abyss/20 text-ink group-hover:border-electric"
                            )}
                            aria-hidden="true"
                          >
                            <ChevronDown size={18} />
                          </span>
                        </button>
                      </h4>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`mod-panel-${m.no}`}
                            role="region"
                            aria-labelledby={`mod-btn-${m.no}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pb-8 sm:pl-[5.75rem]">
                              <p className="mono-label text-electric">{m.topicsLabel ?? "Topics"}</p>
                              <ul className="mt-4 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
                                {m.topics.map((t) => (
                                  <li key={t} className="flex items-start gap-3 text-[0.94rem] leading-relaxed text-slate-800">
                                    <span className={cx("mt-[0.55rem] h-1.5 w-1.5 flex-none rounded-full bg-gradient-to-br", BAR[g.level])} />
                                    {t}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-6 flex flex-wrap items-center gap-2">
                                <span className="mono-label mr-1 text-slate-600">Included in</span>
                                {g.eligibility.map((l) => (
                                  <LevelChip key={l} level={l} label={LEVEL_SHORT[l]} light />
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ol>

              <Reveal className="mt-8">
                <div className={cx("grid overflow-hidden rounded-3xl bg-ink text-white", g.projects && "md:grid-cols-2")}>
                  {g.projects && (
                    <div className="border-b border-white/10 p-7 md:border-b-0 md:border-r">
                      <p className="mono-label flex items-center gap-2 text-blue-300">
                        <FolderKanban size={14} /> {g.projectsLabel}
                      </p>
                      <ul className="mt-5 space-y-3">
                        {g.projects.map((p) => (
                          <li key={p} className="flex items-start gap-3 font-display text-[0.98rem] font-semibold">
                            <span className="mt-2 h-1.5 w-1.5 flex-none bg-neon" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="p-7">
                    <p className="mono-label flex items-center gap-2 text-purple-300">
                      <Gift size={14} /> {g.benefitsLabel}
                    </p>
                    <ul className={cx("mt-5 gap-x-8 gap-y-2.5 text-[0.93rem] text-slate-200", g.projects ? "space-y-2.5" : "grid sm:grid-cols-2")}>
                      {g.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-3 leading-relaxed">
                          <span className="mt-[0.55rem] h-1.5 w-1.5 flex-none rounded-full bg-plasma" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
