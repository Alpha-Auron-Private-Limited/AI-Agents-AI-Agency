import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CONTACT } from '../data/content';

/** Uses the official, unaltered Alpha Auron company logo asset. */
export function BrandLogo({ className = '', showAcademy = true }: { className?: string; showAcademy?: boolean }) {
  return (
    <a href="#home" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Alpha Auron Academy — Home">
      <span className="inline-flex items-center rounded-lg bg-black p-0.5 ring-1 ring-white/10 transition-all group-hover:ring-purple-500/50">
        <img
          src="/images/logo-full-dark.png"
          alt="Alpha Auron Private Limited official logo"
          className="h-8 w-auto object-contain sm:h-9"
          width={120}
          height={40}
        />
      </span>
      {showAcademy && (
        <span className="hidden flex-col leading-none sm:flex">
          <span className="font-display text-[10px] font-bold uppercase tracking-[0.28em] text-gradient">Academy</span>
          <span className="mt-0.5 text-[8px] font-medium uppercase tracking-[0.16em] text-slate-500">AI Division</span>
        </span>
      )}
    </a>
  );
}

/** Scroll-triggered reveal, respects prefers-reduced-motion. */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li';
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setVisible(true); return; }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}) {
  return (
    <Reveal className={`${align === 'center' ? 'mx-auto text-center' : 'text-left'} max-w-4xl ${className}`}>
      <div className={`mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 ${align === 'center' ? '' : ''}`}>
        <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-purple-200 sm:text-[11px]">{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}

function useCountdown(targetISO: string) {
  const target = new Date(targetISO).getTime();
  const get = () => {
    const diff = target - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
      expired: false,
    };
  };
  const [time, setTime] = useState(get);
  useEffect(() => {
    const id = window.setInterval(() => setTime(get()), 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return time;
}

export function Countdown({ compact = false }: { compact?: boolean }) {
  const t = useCountdown(CONTACT.deadlineISO);
  if (t.expired) {
    return (
      <div className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-medium text-amber-200">
        Pre-booking deadline (30 December 2026, 11:59 PM) has passed. Please contact admissions for current availability.
      </div>
    );
  }
  const units = [
    { v: t.days, l: 'DAYS' },
    { v: t.hours, l: 'HRS' },
    { v: t.minutes, l: 'MIN' },
    { v: t.seconds, l: 'SEC' },
  ];
  return (
    <div className="w-full">
      <div className="mb-2.5 flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300/90">
        <span>Pre-booking closes in</span>
        <span className="text-slate-400">30 Dec 2026 · 11:59 PM</span>
      </div>
      <div className={`grid grid-cols-4 ${compact ? 'gap-1.5' : 'gap-2 sm:gap-3'}`}>
        {units.map((u) => (
          <div key={u.l} className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1320] px-1 py-2.5 text-center sm:py-3.5">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
            <div className={`font-mono font-bold tabular-nums text-white ${compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'}`}>
              {String(u.v).padStart(2, '0')}
            </div>
            <div className="mt-0.5 font-mono text-[9px] font-medium tracking-[0.2em] text-slate-500">{u.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function waLink(message: string) {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  'Hello Alpha Auron Academy,\nI am interested in joining your January 2027 AI Agents & AI Agency programme. Please share the admission details, batch schedule and registration process.\nThank you.';

export function CTAButton({
  href,
  children,
  variant = 'primary',
  className = '',
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'whatsapp' | 'call';
  className?: string;
  external?: boolean;
}) {
  const styles = {
    primary: 'btn-primary text-white font-semibold',
    ghost: 'btn-ghost border border-white/15 bg-white/[0.03] text-white font-semibold',
    whatsapp: 'border border-emerald-400/30 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25 font-semibold',
    call: 'border border-cyan-400/30 bg-cyan-500/15 text-cyan-100 hover:bg-cyan-500/25 font-semibold',
  };
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm transition-all sm:px-6 sm:py-3.5 ${styles[variant]} ${className}`}
    >
      {children}
      {(external || href.startsWith('tel:')) && <ArrowUpRight className="h-4 w-4 shrink-0" />}
    </a>
  );
}
