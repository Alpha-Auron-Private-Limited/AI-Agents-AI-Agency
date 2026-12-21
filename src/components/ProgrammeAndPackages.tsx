import { useState } from 'react';
import {
  ArrowRight, Award, BadgeCheck, BookOpen, Bot, CalendarRange, Check, CheckCircle2,
  CircleAlert, Clock, GraduationCap, Layers, MessageCircle, Monitor, Sparkles,
  Workflow, Zap,
} from 'lucide-react';
import {
  COMPARISON_ROWS, CONTACT, HIGHLIGHTS, JOURNEY, OFFER, PACKAGES, WHY_STANDS_OUT,
} from '../data/content';
import { Countdown, CTAButton, DEFAULT_WA_MESSAGE, Reveal, SectionHeading, waLink } from './UI';

const accentMap = {
  purple: {
    border: 'hover:border-purple-400/50',
    bar: 'from-purple-500 via-violet-500 to-blue-500',
    badge: 'border-purple-400/35 bg-purple-500/15 text-purple-200',
    check: 'text-purple-300',
    glow: 'shadow-[0_0_50px_-20px_rgba(124,58,237,.6)]',
  },
  blue: {
    border: 'hover:border-blue-400/50',
    bar: 'from-blue-500 via-indigo-500 to-cyan-500',
    badge: 'border-blue-400/35 bg-blue-500/15 text-blue-200',
    check: 'text-blue-300',
    glow: 'shadow-[0_0_50px_-20px_rgba(37,99,235,.6)]',
  },
  cyan: {
    border: 'hover:border-cyan-400/50',
    bar: 'from-cyan-500 via-blue-500 to-purple-500',
    badge: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
    check: 'text-cyan-300',
    glow: 'glow-purple',
  },
};

export function ProgrammeOverview() {
  return (
    <section id="programme" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Programme Overview"
          title={<>BUILD AI AGENTS. AUTOMATE WORKFLOWS.<br className="hidden sm:block" /> <span className="text-gradient">LAUNCH AN AGENCY.</span></>}
          subtitle="Alpha Auron Academy's AI Agents & AI Agency programme is a practical, no-code-first pathway."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal className="glass relative overflow-hidden rounded-3xl p-7 sm:p-9">
            <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-cyan-500/15 blur-3xl" />
            <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200">
              <Workflow className="h-3.5 w-3.5" /> n8n-Centric Learning Pathway
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
              From your first workflow to a complete AI automation agency.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              Students learn to design, connect, automate and deploy AI agents using <strong className="text-white">n8n</strong> as the central platform — without needing Python or JavaScript for the core projects.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              The three packages form a progressive learning journey from AI fundamentals to advanced multi-agent systems and complete AI agency development.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {HIGHLIGHTS.slice(0, 6).map((h) => (
                <span key={h} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-300">{h}</span>
              ))}
            </div>
          </Reveal>

          {/* Progressive visual */}
          <Reveal delay={120} className="space-y-3">
            {[
              { step: '01', name: 'AI AUTOMATION STARTER', desc: 'AI fundamentals, prompts, n8n basics & first working agents', tone: 'from-purple-600/20 to-purple-500/5 border-purple-500/30', icon: <BookOpen className="h-5 w-5 text-purple-300" /> },
              { step: '02', name: 'AI AGENT PROFESSIONAL', desc: 'Advanced n8n agents, integrations & business process automation', tone: 'from-blue-600/20 to-blue-500/5 border-blue-500/30', icon: <Bot className="h-5 w-5 text-blue-300" /> },
              { step: '03', name: 'AI AGENCY MASTERY', desc: 'Multi-agent systems, knowledge AI & agency business development', tone: 'from-cyan-600/20 to-cyan-500/5 border-cyan-500/30', icon: <Layers className="h-5 w-5 text-cyan-300" /> },
            ].map((s, i) => (
              <div key={s.step} className={`relative rounded-2xl border bg-gradient-to-r p-5 ${s.tone}`}>
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40">{s.icon}</div>
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-slate-500">STAGE {s.step}</div>
                    <div className="mt-0.5 font-display text-base font-bold text-white sm:text-lg">{s.name}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">{s.desc}</p>
                  </div>
                </div>
                {i < 2 && <ArrowRight className="absolute -bottom-3 left-1/2 hidden h-4 w-4 -translate-x-1/2 rotate-90 text-slate-600 lg:block" />}
              </div>
            ))}
          </Reveal>
        </div>

        {/* Why stands out */}
        <div className="mt-16">
          <Reveal>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Why this programme stands out</h3>
            <p className="mt-2 text-sm text-slate-400">Built around real implementation, visual automation and business-ready projects.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_STANDS_OUT.map((item, i) => (
              <Reveal key={item.n} delay={i * 60}>
                <div className="group h-full rounded-2xl border border-white/[0.08] bg-[#0E1420]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-[#121A2B]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-gradient">{item.n}</span>
                    <Zap className="h-4 w-4 text-slate-600 transition-colors group-hover:text-cyan-400" />
                  </div>
                  <h4 className="mt-4 font-display text-base font-bold text-white">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Packages() {
  return (
    <section id="packages" className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[700px] -translate-x-1/2 rounded-full bg-blue-700/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Three Course Packages"
          title={<>Choose your <span className="text-gradient">learning track</span></>}
          subtitle="A progressive three-tier curriculum. During the January 2027 launch offer, all three package curriculums are included together for ₹7,999."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((pkg, idx) => {
            const a = accentMap[pkg.accent];
            return (
              <Reveal key={pkg.id} delay={idx * 100} className="h-full">
                <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0D1320] transition-all duration-300 hover:-translate-y-1.5 ${a.border} ${pkg.featured ? `gradient-border ${a.glow}` : ''}`}>
                  <div className={`h-1 w-full bg-gradient-to-r ${a.bar}`} />
                  {pkg.featured && (
                    <span className="absolute right-4 top-5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cyan-200">
                      Most Advanced
                    </span>
                  )}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-2">
                      <span className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.16em] ${a.badge}`}>{pkg.number}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold leading-tight text-white sm:text-2xl">{pkg.name}</h3>
                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="font-display text-3xl font-bold text-white sm:text-4xl">{pkg.regularPrice}</span>
                      <span className="font-mono text-[11px] text-slate-500">regular price</span>
                    </div>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-slate-200">{pkg.headline}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{pkg.audience}</p>
                    <div className={`mt-4 inline-flex w-fit rounded-lg border px-3 py-1.5 font-mono text-[10px] font-semibold ${a.badge}`}>{pkg.modules}</div>

                    <div className="my-5 h-px bg-white/[0.08]" />
                    <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Package Benefits</h4>
                    <ul className="mt-3 space-y-2.5">
                      {pkg.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                          <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${a.check}`} /> <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#090E18] p-4">
                      <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">Practical Projects</h4>
                      <ul className="mt-2.5 space-y-1.5">
                        {pkg.projects.map((p) => (
                          <li key={p} className="flex items-start gap-2 text-xs text-slate-300">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" /> {p}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-6">
                      <CTAButton href="#apply" variant={pkg.featured ? 'primary' : 'ghost'} className="w-full">
                        Apply for this programme <ArrowRight className="h-4 w-4" />
                      </CTAButton>
                      <p className="mt-2 text-center font-mono text-[10px] text-slate-500">
                        January offer: all 3 packages together at ₹7,999
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-purple-500/25 bg-purple-500/[0.07] p-5 sm:flex-row sm:px-7">
          <div>
            <div className="font-display text-base font-bold text-white">Ready to begin with all three packages?</div>
            <p className="mt-1 text-xs text-slate-400">Qualifying January 2027 students pay ₹7,999 total — not the individual regular fees above.</p>
          </div>
          <CTAButton href="#apply">PRE-BOOK YOUR SEAT</CTAButton>
        </Reveal>
      </div>
    </section>
  );
}

export function JanuaryOffer() {
  return (
    <section id="offer" className="relative overflow-hidden border-y border-purple-500/20 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-950/40 via-[#080B10] to-blue-950/30" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 dot-bg opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[130px] animate-orb" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="January 2027 Mega Offer"
          title={<>ONE PROGRAMME. THREE PACKAGES.<br className="hidden sm:block" /> <span className="text-gradient">ONE SPECIAL PRICE.</span></>}
          subtitle="₹7,999 is the special training price for all three packages together during the January offer period."
        />

        <Reveal delay={100} className="gradient-border shine relative mt-10 overflow-hidden rounded-3xl p-6 sm:p-10 glow-purple">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" /> Limited January 2027 Launch
              </div>

              {/* Regular value table */}
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0F1A]">
                <div className="grid grid-cols-[1fr_auto] border-b border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  <span>Package</span><span>Regular price</span>
                </div>
                {[
                  ['AI Automation Starter', '₹7,999'],
                  ['AI Agent Professional', '₹14,999'],
                  ['AI Agency Mastery', '₹19,999'],
                ].map(([name, price]) => (
                  <div key={name} className="grid grid-cols-[1fr_auto] border-b border-white/[0.05] px-4 py-2.5 text-sm">
                    <span className="text-slate-300">{name}</span>
                    <span className="font-mono text-slate-400">{price}</span>
                  </div>
                ))}
                <div className="grid grid-cols-[1fr_auto] bg-purple-500/[0.08] px-4 py-3 text-sm font-semibold">
                  <span className="text-white">Total regular value</span>
                  <span className="font-mono text-slate-300 line-through decoration-red-400/70">₹42,997</span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.08] p-5">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">All three packages</div>
                <div className="mt-1 flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-4xl font-bold text-white sm:text-5xl">₹7,999</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">ONLY</span>
                </div>
                <div className="mt-2 text-sm text-emerald-200">
                  Save <strong>₹34,998</strong> compared with the combined regular package prices.
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                The January offer includes all three package curriculums, from AI fundamentals to professional AI agency development. Students who qualify for the January offer are <strong className="text-slate-200">not</strong> charged the three regular package fees separately.
              </p>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-white/10 bg-[#0B111D] p-5">
                <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Important Dates</div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <CalendarRange className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <div><div className="font-semibold text-white">Batch Dates</div><div className="text-slate-400">{CONTACT.batch}</div></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                    <div><div className="font-semibold text-white">Pre-booking Deadline</div><div className="text-slate-400">30 December 2026, 11:59 PM</div></div>
                  </div>
                </div>
                <div className="mt-5"><Countdown /></div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0B111D] p-5">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Optional Add-on · Separate</div>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-base font-bold text-white">Paid Certificate Combo</span>
                  <span className="font-display text-2xl font-bold text-gradient">{OFFER.certificateCombo}</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">Covers assessment certificate categories across all three packages. Optional — training only remains ₹7,999.</p>
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="text-sm font-semibold text-white">Training + Certificate Combo</span>
                  <span className="font-display text-xl font-bold text-emerald-300">{OFFER.combined}</span>
                </div>
              </div>

              <CTAButton href="#apply" className="w-full py-4 text-base">
                <Sparkles className="h-4 w-4" /> CLAIM JANUARY OFFER
              </CTAButton>
              <CTAButton href={waLink(DEFAULT_WA_MESSAGE)} variant="whatsapp" external className="w-full">
                <MessageCircle className="h-4 w-4" /> Confirm on WhatsApp
              </CTAButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LearningJourney() {
  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Four-Week Learning Journey"
          title={<>A structured <span className="text-gradient">28-day build path</span></>}
          subtitle="1 January – 28 January 2027 · From first concepts to capstone demonstration."
        />

        <div className="relative mt-14">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-400 lg:block" />
          <div className="grid gap-5 lg:grid-cols-4">
            {JOURNEY.map((w, i) => (
              <Reveal key={w.week} delay={i * 90}>
                <div className="relative h-full rounded-2xl border border-white/10 bg-[#0D1320] p-6 transition-all hover:-translate-y-1 hover:border-cyan-400/40">
                  <div className="hidden lg:absolute lg:-left-[31px] lg:top-8 lg:flex lg:h-3 lg:w-3 lg:items-center lg:justify-center lg:rounded-full lg:bg-cyan-400 lg:shadow-[0_0_16px_#22d3ee]">
                    <span className="h-1 w-1 rounded-full bg-[#080B10]" />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-[0.18em] text-gradient">{w.week}</span>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-slate-400">{w.tag}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{w.focus}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">Key outcomes: {w.outcomes}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={150} className="mt-8 grid gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:grid-cols-3">
          {[
            ['Starter learners', 'focus on AI fundamentals, prompts and their first working agents.'],
            ['Professional learners', 'develop advanced workflows, integrations and business agents.'],
            ['Agency Mastery learners', 'develop multi-agent systems, knowledge assistants, advanced business automation and agency deliverables.'],
          ].map(([title, body]) => (
            <div key={title}>
              <div className="font-display text-sm font-bold text-cyan-300">{title}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function CourseDelivery() {
  const facts = [
    { icon: <Clock className="h-4 w-4" />, label: 'Duration', value: '4 weeks / 28 days' },
    { icon: <Monitor className="h-4 w-4" />, label: 'Mode', value: 'Online and Offline options' },
    { icon: <Workflow className="h-4 w-4" />, label: 'Training style', value: 'Practical, no-code-first and project-driven' },
    { icon: <Zap className="h-4 w-4" />, label: 'Core platform', value: 'n8n' },
    { icon: <BadgeCheck className="h-4 w-4" />, label: 'Assessment', value: 'Practical projects and live demonstrations' },
    { icon: <Award className="h-4 w-4" />, label: 'Certificate', value: 'Course completion certificate, subject to applicable completion and assessment requirements' },
  ];
  const learns = [
    'Visual API configuration.', 'Credentials management.', 'JSON data mapping.', 'Webhook concepts.',
    'Visual workflow building.', 'AI model integrations.', 'Application connections.', 'Third-party API usage.',
  ];
  return (
    <section id="delivery" className="relative border-y border-white/[0.06] bg-[#0B1019]/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Course Identity & Delivery" title={<>Built for <span className="text-gradient">practical execution</span></>} />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="grid gap-3 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-white/[0.08] bg-[#0E1420] p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                  {f.icon} {f.label}
                </div>
                <div className="mt-2.5 text-sm font-medium leading-relaxed text-white">{f.value}</div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={100} className="space-y-4">
            <div className="rounded-2xl border border-purple-500/25 bg-purple-500/[0.07] p-6">
              <div className="flex items-center gap-2 font-display text-base font-bold text-white"><GraduationCap className="h-5 w-5 text-purple-300" /> Important learning information</div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                This is a no-code-first curriculum. Students do not need to learn Python or JavaScript to complete the core projects.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {learns.map((l) => (
                  <div key={l} className="flex items-center gap-2 text-xs text-slate-300"><CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-400" /> {l}</div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.05] p-5">
              <div className="flex items-start gap-2.5">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <div className="space-y-2 text-xs leading-relaxed text-slate-400">
                  <p>Third-party API usage, cloud hosting, infrastructure and tool subscriptions may involve separate charges outside the course fee. We do not promise that every third-party tool or API is free.</p>
                  <p>Exact class weekdays, timings, online meeting links and batch capacity are not published here — the confirmed schedule and mode details will be communicated by the admissions team.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function PackageComparison() {
  const [focus, setFocus] = useState<'all' | 'starter' | 'professional' | 'agency'>('all');
  const cols = [
    { key: 'starter', label: 'Starter', price: '₹7,999' },
    { key: 'professional', label: 'Professional', price: '₹14,999' },
    { key: 'agency', label: 'Agency Mastery', price: '₹19,999' },
  ] as const;

  return (
    <section id="comparison" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Package Comparison"
          title={<>Compare every <span className="text-gradient">curriculum depth</span></>}
          subtitle="Select a column to highlight a package, or view all three side by side."
        />

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {[
            ['all', 'Compare all'],
            ['starter', 'Highlight Starter'],
            ['professional', 'Highlight Professional'],
            ['agency', 'Highlight Agency Mastery'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFocus(key as typeof focus)}
              className={`rounded-xl border px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                focus === key
                  ? 'border-purple-400/60 bg-purple-500/20 text-white shadow-[0_0_20px_-6px_rgba(124,58,237,.7)]'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </Reveal>

        <Reveal delay={80} className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#0D1320]">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-[#111827]">
                <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Feature</th>
                {cols.map((c) => (
                  <th
                    key={c.key}
                    className={`px-5 py-4 transition-colors ${focus === c.key ? 'bg-purple-500/15 text-white' : 'text-slate-200'}`}
                  >
                    <div className="font-display text-sm font-bold">{c.label}</div>
                    <div className="mt-0.5 font-mono text-[11px] font-medium text-cyan-300">{c.price}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, i) => (
                <tr key={row.feature} className={`border-b border-white/[0.06] ${i === COMPARISON_ROWS.length - 1 ? 'border-b-0 bg-purple-500/[0.06]' : 'hover:bg-white/[0.02]'}`}>
                  <td className={`px-5 py-3.5 ${i === COMPARISON_ROWS.length - 1 ? 'font-bold text-white' : 'text-slate-300'}`}>{row.feature}</td>
                  {cols.map((c) => {
                    const v = row[c.key];
                    const highlight = focus === c.key;
                    const isCheck = v === '✓';
                    const isDash = v === '—';
                    return (
                      <td key={c.key} className={`px-5 py-3.5 transition-colors ${highlight ? 'bg-purple-500/[0.12] font-semibold text-white' : 'text-slate-300'}`}>
                        {isCheck ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : isDash ? <span className="text-slate-600">—</span> : <span className={i === COMPARISON_ROWS.length - 1 ? 'font-mono font-bold text-white' : ''}>{v}</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal delay={120} className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl gradient-border p-6 sm:flex-row">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">January 2027 Special Offer — Highlighted Separately</div>
            <div className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">All three packages together: <span className="text-gradient">₹7,999</span></div>
            <p className="mt-1 text-xs text-slate-400">Regular combined value ₹42,997 · Save ₹34,998 · Certificate combo optional at ₹3,999</p>
          </div>
          <CTAButton href="#apply">CLAIM OFFER</CTAButton>
        </Reveal>
      </div>
    </section>
  );
}
