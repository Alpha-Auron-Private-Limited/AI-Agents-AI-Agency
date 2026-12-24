import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Info } from "lucide-react";
import { PROJECTS, type Project } from "../data/content";
import { LEVEL_NAME, LEVEL_SHORT, type Level } from "../data/curriculum";
import { cx, EASE, LevelChip, MiniFlow, Reveal, SectionHeading, useFinePointer } from "../lib/ui";

const FILTERS: { id: "all" | Level; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "starter", label: "Starter" },
  { id: "professional", label: "Professional" },
  { id: "mastery", label: "Agency Mastery" },
];

function ProjectCard({ p, index, hideOnMobile }: { p: Project; index: number; hideOnMobile?: boolean }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const fine = useFinePointer();
  const id = `proj-${p.name.replace(/[^a-z]+/gi, "-").toLowerCase()}`;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: EASE }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      className={cx("group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] transition-colors duration-300 hover:border-neon/50", hideOnMobile && "max-sm:hidden")}
    >
      <div className="circuit relative border-b border-white/10 bg-ink/80 px-4 pb-5 pt-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="mono-label text-slate-400">Example workflow</span>
          <span className="mono-label text-slate-400">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <MiniFlow steps={p.flow} active={hover || open || !fine} />
      </div>
      <div className="p-6">
        <LevelChip level={p.level} label={LEVEL_SHORT[p.level]} />
        <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-tight text-white">{p.name}</h3>
        <p className="mt-2 text-[0.93rem] leading-relaxed text-slate-300">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {p.tech.map((t) => (
            <li key={t} className="rounded-md bg-white/[0.07] px-2 py-1 text-xs font-medium text-slate-200">
              {t}
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="mt-5 flex min-h-11 w-full items-center justify-between border-t border-white/10 pt-3 text-sm font-semibold text-white"
        >
          {open ? "Hide project details" : "Project details"}
          <ChevronDown size={16} className={cx("transition-transform duration-300", open && "rotate-180")} />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden"
            >
              <p className="mono-label pt-3 text-blue-300">What you practise</p>
              <ul className="mt-3 space-y-2">
                {p.details.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
                    <span className="mt-2 h-1 w-1 flex-none rounded-full bg-plasma" />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-400">Part of {LEVEL_NAME[p.level]}.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<"all" | Level>("all");
  const [showAll, setShowAll] = useState(false);
  const list = PROJECTS.filter((p) => filter === "all" || p.level === filter);

  return (
    <section id="projects" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[70rem] -translate-x-1/2 rounded-full bg-electric/15 blur-[150px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label="Practical projects"
            title="Fifteen projects you build with your own hands."
            lead="Each one is a working automation assembled in n8n. Your package decides how far down the list you go."
          />
          <Reveal delay={0.1}>
            <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              <div role="group" aria-label="Filter projects by package" className="inline-flex gap-1 rounded-full border border-white/15 bg-white/5 p-1">
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                    className={cx(
                      "relative min-h-11 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors",
                      filter === f.id ? "text-white" : "text-slate-300 hover:text-white"
                    )}
                  >
                    {filter === f.id && (
                      <motion.span
                        layoutId="proj-pill"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-electric to-ai"
                        transition={{ type: "spring", stiffness: 340, damping: 30 }}
                      />
                    )}
                    <span className="relative">{f.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="mt-12 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, k) => (
              <ProjectCard key={p.name} p={p} index={PROJECTS.indexOf(p)} hideOnMobile={k > 5 && !showAll} />
            ))}
          </AnimatePresence>
        </ul>
        {list.length > 6 && !showAll && (
          <button type="button" onClick={() => setShowAll(true)} className="btn btn-ghost mt-6 w-full sm:hidden">
            Show all {list.length} projects
          </button>
        )}

        <Reveal className="mt-10">
          <p className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-slate-300">
            <Info size={16} className="mt-0.5 flex-none text-blue-300" />
            These previews are illustrative examples of the projects covered in the programme. They are demonstrations, not
            screenshots of completed student work.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
