import { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, FolderOpen, Layers, Wrench } from 'lucide-react';
import { CURRICULUM, type Module } from '../data/content';
import { CTAButton, Reveal, SectionHeading } from './UI';

const PACKAGE_TABS = [
  { id: 'all', label: 'All 13 Modules' },
  { id: 'starter', label: 'Package 01 · Starter (1–4)' },
  { id: 'professional', label: 'Package 02 · Professional (5–8)' },
  { id: 'agency', label: 'Package 03 · Agency Mastery (9–13)' },
] as const;

const packageColor = {
  starter: 'border-purple-400/35 bg-purple-500/15 text-purple-200',
  professional: 'border-blue-400/35 bg-blue-500/15 text-blue-200',
  agency: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
};

function ModuleCard({ mod, open, onToggle, index }: { mod: Module; open: boolean; onToggle: () => void; index: number }) {
  return (
    <Reveal delay={(index % 4) * 60}>
      <article className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
        open ? 'border-purple-400/40 bg-[#111829] shadow-[0_0_40px_-20px_rgba(124,58,237,.8)]' : 'border-white/[0.08] bg-[#0D1320] hover:border-white/20'
      }`}>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`module-panel-${mod.id}`}
          className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
        >
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-mono text-[11px] font-bold ${packageColor[mod.packageId]}`}>
            {mod.number.replace('MODULE ', 'M')}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">{mod.number}</span>
            <span className="mt-0.5 block font-display text-sm font-bold leading-snug text-white sm:text-base">{mod.title}</span>
            {!open && mod.intro && <span className="mt-1 block truncate text-xs text-slate-400">{mod.intro}</span>}
          </span>
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 ${open ? 'rotate-180 border-cyan-400/40 bg-cyan-500/10 text-cyan-300' : 'border-white/10 bg-white/[0.03] text-slate-400'}`}>
            <ChevronDown className="h-4 w-4" />
          </span>
        </button>

        <div id={`module-panel-${mod.id}`} className="accordion-content" data-open={open}>
          <div className="accordion-inner">
            <div className="border-t border-white/[0.07] px-5 pb-6 pt-5 sm:px-6">
              {mod.intro && <p className="mb-4 text-sm leading-relaxed text-slate-300">{mod.intro}</p>}
              <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                <BookOpen className="h-3.5 w-3.5" /> Topics Covered
              </div>
              <ul className="space-y-2.5">
                {mod.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-3 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
              {mod.projects && (
                <div className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-500/[0.06] p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">
                    <Wrench className="h-3.5 w-3.5" /> Practical Projects
                  </div>
                  <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                    {mod.projects.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-xs text-slate-200"><span className="h-1 w-1 rounded-full bg-cyan-400" /> {p}</li>
                    ))}
                  </ul>
                </div>
              )}
              {mod.closing && (
                <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {mod.closing}
                </p>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Curriculum() {
  const [filter, setFilter] = useState<'all' | 'starter' | 'professional' | 'agency'>('all');
  const [openIds, setOpenIds] = useState<string[]>(['m1']);

  const visible = CURRICULUM.filter((m) => filter === 'all' || m.packageId === filter);
  const groups = [
    { id: 'starter', label: 'PACKAGE 01 – AI AUTOMATION STARTER', note: 'Modules 1–4 · Includes Modules 1–4' },
    { id: 'professional', label: 'PACKAGE 02 – AI AGENT PROFESSIONAL', note: 'Modules 5–8 · Includes all four Starter modules plus the following' },
    { id: 'agency', label: 'PACKAGE 03 – AI AGENCY MASTERY', note: 'Modules 9–13 · Includes all Starter and Professional modules plus the following' },
  ] as const;

  const toggle = (id: string) => setOpenIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const allVisibleOpen = visible.every((m) => openIds.includes(m.id));
  const toggleAll = () => setOpenIds(allVisibleOpen ? openIds.filter((id) => !visible.some((m) => m.id === id)) : [...new Set([...openIds, ...visible.map((m) => m.id)])]);

  return (
    <section id="curriculum" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-0 top-40 h-96 w-96 rounded-full bg-blue-700/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Complete Course Curriculum"
          title={<>13 modules. <span className="text-gradient">Every topic, end to end.</span></>}
          subtitle="Expand any module to see the complete list of topics and practical deliverables."
        />

        <div className="mt-10 flex flex-col items-center justify-between gap-4 lg:flex-row">
          <div className="flex flex-wrap justify-center gap-2">
            {PACKAGE_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`rounded-xl border px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider transition-all sm:text-[11px] ${
                  filter === t.id
                    ? 'border-purple-400/60 bg-purple-500/20 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[11px] font-semibold text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            <FolderOpen className="h-3.5 w-3.5" /> {allVisibleOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="mt-8 space-y-12">
          {groups.filter((g) => filter === 'all' || filter === g.id).map((g) => (
            <div key={g.id}>
              <Reveal className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-cyan-400" />
                  <h3 className="font-display text-base font-bold tracking-wide text-white sm:text-lg">{g.label}</h3>
                </div>
                <span className="font-mono text-[10px] text-slate-500">{g.note}</span>
              </Reveal>
              <div className="space-y-3">
                {visible.filter((m) => m.packageId === g.id).map((mod, i) => (
                  <ModuleCard key={mod.id} mod={mod} open={openIds.includes(mod.id)} onToggle={() => toggle(mod.id)} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-cyan-400/25 bg-cyan-500/[0.06] p-6 sm:flex-row">
          <div>
            <div className="font-display text-lg font-bold text-white">All 13 modules included in the January 2027 offer</div>
            <p className="mt-1 text-xs text-slate-400">Starter, Professional and Agency Mastery curriculums together for ₹7,999.</p>
          </div>
          <CTAButton href="#apply">APPLY FOR JANUARY BATCH <ArrowRight className="h-4 w-4" /></CTAButton>
        </Reveal>
      </div>
    </section>
  );
}
