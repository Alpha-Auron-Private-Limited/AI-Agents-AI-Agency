import { ArrowDown, CalendarDays, CheckCircle2, Clock, MessageCircle, Play, Sparkles, TrendingDown } from 'lucide-react';
import { CONTACT, HIGHLIGHTS, TECH_STACK } from '../data/content';
import { Countdown, CTAButton, DEFAULT_WA_MESSAGE, waLink } from './UI';
import { HeroWorkflow } from './WorkflowVisual';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16 lg:pt-[72px]">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 top-16 h-[420px] w-[420px] rounded-full bg-purple-700/25 blur-[130px] animate-orb" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-40 h-[380px] w-[380px] rounded-full bg-blue-700/20 blur-[130px] animate-orb" style={{ animationDelay: '-5s' }} aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 h-[280px] w-[280px] rounded-full bg-cyan-500/15 blur-[110px] animate-orb" style={{ animationDelay: '-10s' }} aria-hidden="true" />

      {/* Animated AI network lines */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-35" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g stroke="url(#netGrad)" strokeWidth="0.8" fill="none">
          <path d="M0 180 C 260 110, 380 320, 720 220 S 1180 80, 1440 190" className="flow-line" />
          <path d="M0 620 C 300 520, 460 760, 820 640 S 1200 480, 1440 600" className="flow-line" />
          <path d="M120 0 C 240 260, 160 560, 340 900" className="flow-line" opacity="0.6" />
          <path d="M1280 0 C 1160 280, 1320 620, 1120 900" className="flow-line" opacity="0.6" />
        </g>
        <defs>
          <linearGradient id="netGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
            <stop offset="45%" stopColor="#7C3AED" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[[190, 190], [420, 290], [720, 220], [1040, 170], [1280, 250], [300, 560], [820, 640], [1160, 540]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3" fill={i % 2 ? '#22D3EE' : '#A78BFA'} opacity="0.65" />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left column */}
          <div>
            <div className="hero-reveal mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-2 backdrop-blur" style={{ animationDelay: '0ms' }}>
              <img src="/images/logo-mark.png" alt="" className="h-6 w-6 rounded-full object-contain" />
              <span className="font-display text-xs font-bold tracking-[0.18em] text-white sm:text-[13px]">ALPHA AURON ACADEMY</span>
              <span className="hidden h-3.5 w-px bg-white/20 sm:block" />
              <span className="hidden text-[11px] italic text-slate-400 sm:block">{CONTACT.tagline}</span>
            </div>

            <h1 className="font-display text-[2.35rem] font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.55rem] xl:text-[4rem]">
              <span className="hero-reveal block text-gradient-bright" style={{ animationDelay: '80ms' }}>BUILD AI AGENTS.</span>
              <span className="hero-reveal block text-gradient" style={{ animationDelay: '200ms' }}>AUTOMATE WORKFLOWS.</span>
              <span className="hero-reveal block text-gradient-bright" style={{ animationDelay: '320ms' }}>LAUNCH AN AGENCY.</span>
            </h1>

            <p className="hero-reveal mt-5 font-display text-sm font-semibold tracking-wide text-cyan-300 sm:text-base" style={{ animationDelay: '420ms' }}>
              No-Code AI Automation &amp; Agency Development
            </p>
            <p className="hero-reveal mt-2 text-sm font-medium text-slate-200 sm:text-base" style={{ animationDelay: '480ms' }}>
              Build AI Agents <span className="text-purple-400">•</span> Automate Workflows <span className="text-blue-400">•</span> Create Business Solutions
            </p>
            <p className="hero-reveal mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base" style={{ animationDelay: '540ms' }}>
              A practical, no-code-first learning programme designed to help students build working AI agents, automate business processes, integrate applications and develop their own AI automation agency.
            </p>

            {/* Highlights */}
            <div className="hero-reveal mt-6 flex flex-wrap gap-2" style={{ animationDelay: '600ms' }}>
              {HIGHLIGHTS.map((h) => (
                <span key={h} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-slate-300">
                  <CheckCircle2 className="h-3 w-3 text-cyan-400" /> {h}
                </span>
              ))}
            </div>

            {/* January offer card */}
            <div className="hero-reveal gradient-border animate-pulse-border relative mt-8 overflow-hidden rounded-2xl p-5 sm:p-6" style={{ animationDelay: '680ms' }}>
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-500/20 blur-3xl" />
              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                  <Sparkles className="h-3 w-3" /> January 2027 Offer
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                  <TrendingDown className="h-3.5 w-3.5" /> Save ₹34,998
                </span>
              </div>
              <h2 className="relative mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                ALL THREE PACKAGES FOR JUST <span className="text-gradient">₹7,999</span>
              </h2>
              <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
                Regular combined value: <span className="line-through text-slate-500">₹42,997</span> · January Launch Offer:{' '}
                <strong className="text-white">₹7,999</strong> · Save <strong className="text-emerald-300">₹34,998</strong>
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] text-slate-300 sm:text-[11px]">
                <span>✓ AI Automation Starter</span>
                <span>✓ AI Agent Professional</span>
                <span>✓ AI Agency Mastery</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3 text-cyan-400" /> Batch: {CONTACT.batch}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3 text-purple-400" /> Deadline: 30 December 2026, 11:59 PM</span>
              </div>
              <div className="mt-4">
                <Countdown compact />
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="hero-reveal mt-7 flex flex-wrap gap-3" style={{ animationDelay: '760ms' }}>
              <CTAButton href="#apply" className="flex-1 sm:flex-none">
                <Play className="h-4 w-4 fill-current" /> PRE-BOOK YOUR SEAT
              </CTAButton>
              <CTAButton href="#curriculum" variant="ghost">
                VIEW COURSE CURRICULUM
              </CTAButton>
              <CTAButton href={waLink(DEFAULT_WA_MESSAGE)} variant="whatsapp" external>
                <MessageCircle className="h-4 w-4" /> TALK TO ADMISSIONS
              </CTAButton>
            </div>
          </div>

          {/* Right column: n8n workflow visual */}
          <div className="hero-reveal" style={{ animationDelay: '300ms' }}>
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">AI Agent · Automation Architecture</span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-300"><span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" /> n8n-powered</span>
            </div>
            <HeroWorkflow />
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { v: '4 Weeks', l: '28-Day Programme' },
                { v: '13 Modules', l: 'Complete Curriculum' },
                { v: 'No-Code', l: 'n8n-Centric First' },
              ].map((s) => (
                <div key={s.v} className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-center">
                  <div className="font-display text-sm font-bold text-white sm:text-base">{s.v}</div>
                  <div className="mt-0.5 text-[10px] text-slate-500">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technology stack marquee */}
        <div className="hero-reveal mt-14 border-t border-white/[0.07] pt-8" style={{ animationDelay: '820ms' }}>
          <div className="mb-4 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-500">
            Technology Stack &amp; Integrations
          </div>
          <div className="pause-on-hover relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            <div className="animate-marquee flex w-max gap-3">
              {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
                <span
                  key={`${tech}-${i}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 flex justify-center">
            <a href="#programme" className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition-colors hover:text-cyan-300">
              Explore the programme <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
