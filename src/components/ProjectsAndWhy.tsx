import {
  Bot, Briefcase, Calendar, CheckCircle2, Database, FileText, Headset, Inbox, Mail,
  MessageSquareQuote, Mic, Network, Target, TrendingUp, Workflow,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, WHY_CHOOSE } from '../data/content';
import { MiniWorkflow } from './WorkflowVisual';
import { CTAButton, Reveal, SectionHeading } from './UI';

const iconMap: Record<string, React.ReactNode> = {
  sparkles: <FileText className="h-4 w-4" />,
  bot: <Bot className="h-4 w-4" />,
  mail: <Mail className="h-4 w-4" />,
  headset: <Headset className="h-4 w-4" />,
  target: <Target className="h-4 w-4" />,
  trending: <TrendingUp className="h-4 w-4" />,
  calendar: <Calendar className="h-4 w-4" />,
  database: <Database className="h-4 w-4" />,
  inbox: <Inbox className="h-4 w-4" />,
  book: <Network className="h-4 w-4" />,
  network: <Network className="h-4 w-4" />,
  mic: <Mic className="h-4 w-4" />,
  briefcase: <Briefcase className="h-4 w-4" />,
};

export function Projects() {
  return (
    <section id="projects" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-[720px] -translate-x-1/2 rounded-full bg-purple-700/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Practical Project Portfolio"
          title={<>Systems students <span className="text-gradient">actually build</span></>}
          subtitle="Project examples and learning deliverables from the curriculum — illustrative of what students practise, not existing client deployments."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 70}>
              <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0D1320] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/35 hover:shadow-[0_0_36px_-18px_rgba(6,182,212,.6)]">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-purple-500/25 to-cyan-500/15 text-cyan-300">
                    {iconMap[p.icon] ?? <Workflow className="h-4 w-4" />}
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                    {p.type}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-sm font-bold leading-snug text-white sm:text-base">{p.title}</h3>
                <div className="mt-4">
                  <MiniWorkflow nodes={p.nodes} accent={i % 3 === 0 ? 'purple' : i % 3 === 1 ? 'blue' : 'cyan'} />
                </div>
                <div className="mt-3 flex items-center gap-1.5 font-mono text-[9px] text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Project example / learning deliverable
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChoose() {
  return (
    <section id="why" className="relative border-y border-white/[0.06] bg-[#0B1019]/70 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why Choose Alpha Auron Academy" title={<>An academy built around <span className="text-gradient">working systems</span></>} />
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal className="gradient-border relative overflow-hidden rounded-3xl p-8 sm:p-10 glow-purple">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-purple-500/25 blur-3xl" />
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-200">
              <Workflow className="h-3.5 w-3.5" /> Our Core Principle
            </div>
            <blockquote className="mt-6 font-display text-2xl font-bold leading-tight text-white sm:text-4xl">
              Students leave with <span className="text-gradient">real workflows</span>, not just theory.
            </blockquote>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Backed by Alpha Auron Private Limited — a financial technology and AI company — the programme focuses on applied, no-code-first implementation with practical assessment and portfolio-oriented learning.
            </p>
            <div className="mt-7 flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 p-3">
              <img src="/images/logo-mark.png" alt="Alpha Auron official dragon mark" className="h-10 w-10 rounded-full object-contain" />
              <div>
                <div className="font-display text-xs font-bold tracking-wider text-white">ALPHA AURON PRIVATE LIMITED</div>
                <div className="text-[11px] italic text-slate-400">Intelligence in Every Innovation</div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {WHY_CHOOSE.map((reason, i) => (
              <Reveal key={reason} delay={(i % 4) * 60}>
                <div className="flex h-full items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0E1420] px-4 py-3.5 transition-colors hover:border-purple-400/35">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span className="text-xs leading-relaxed text-slate-200 sm:text-[13px]">{reason}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Honest testimonials slot — no fabricated reviews, counts or earnings claims. */
export function LearnerStories() {
  return (
    <section id="learner-stories" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learner Stories & Proof of Work"
          title={<>Real evidence, <span className="text-gradient">never invented</span></>}
          subtitle="We do not publish fabricated testimonials, student counts, placement records, guaranteed earnings or client results."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {[
            {
              icon: <Workflow className="h-5 w-5 text-cyan-300" />,
              title: 'Working workflows',
              body: 'Evaluation is grounded in practical projects and live demonstrations of systems students build during the programme.',
            },
            {
              icon: <Briefcase className="h-5 w-5 text-purple-300" />,
              title: 'Portfolio-oriented learning',
              body: 'Students assemble documented automation examples from starter agents through to capstone demonstrations.',
            },
            {
              icon: <MessageSquareQuote className="h-5 w-5 text-blue-300" />,
              title: 'Cohort feedback',
              body: 'Genuine learner testimonials and project showcases from the January 2027 batch will be published here after the programme, with consent.',
            },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-white/[0.08] bg-[#0D1320] p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">{card.icon}</span>
                <h3 className="mt-4 font-display text-base font-bold text-white">{card.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:flex-row">
          <p className="max-w-2xl text-xs leading-relaxed text-slate-400">
            Interested in joining the first cohort? Submit your enquiry to connect directly with our admissions team for full programme details.
          </p>
          <CTAButton href="#apply">APPLY FOR JANUARY 2027</CTAButton>
        </Reveal>
      </div>
    </section>
  );
}
