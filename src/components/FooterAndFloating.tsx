import { useEffect, useState } from 'react';
import {
  ArrowUpRight, Building2, CalendarDays, Clock, ExternalLink, Mail, MapPin,
  MessageCircle, Phone, ShieldAlert, X,
} from 'lucide-react';
import { CONTACT, DISCLOSURE, NAV_LINKS } from '../data/content';
import { BrandLogo, Countdown, CTAButton, DEFAULT_WA_MESSAGE, Reveal, SectionHeading, waLink } from './UI';

type LegalKey = 'privacy' | 'terms' | 'disclosure' | null;

export function FinalCTA() {
  return (
    <section id="final-cta" className="relative overflow-hidden border-t border-purple-500/25 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-700/25 via-blue-700/20 to-cyan-600/20 blur-[120px] animate-orb" />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Final Call to Action"
          title={<>YOUR AI JOURNEY <span className="text-gradient">STARTS HERE.</span></>}
          subtitle="From Your First AI Agent to Building a Complete AI Automation Agency."
        />
        <Reveal delay={80} className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Learn to build intelligent systems. Automate business operations. Develop practical solutions.
        </Reveal>

        <Reveal delay={120} className="gradient-border shine relative mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl p-6 text-left sm:p-10 glow-purple">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white">
              <CalendarDays className="h-3.5 w-3.5" /> January 2027 Special Offer
            </div>
            <div className="mt-5 space-y-1.5 text-xs text-slate-400 sm:text-sm">
              <div>AI Automation Starter – <span className="font-mono text-slate-300">₹7,999 regular</span></div>
              <div>AI Agent Professional – <span className="font-mono text-slate-300">₹14,999 regular</span></div>
              <div>AI Agency Mastery – <span className="font-mono text-slate-300">₹19,999 regular</span></div>
            </div>
            <div className="mt-5 font-display text-2xl font-bold text-white sm:text-4xl">
              ALL THREE PACKAGES – <span className="text-gradient">₹7,999 ONLY</span>
            </div>
            <p className="mt-2 text-xs text-slate-400">Regular combined value ₹42,997 · Save ₹34,998</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-slate-300">
              <span>Optional paid certificate combo: <strong className="text-white">₹3,999</strong></span>
              <span>Training + certificate combo: <strong className="text-emerald-300">₹11,998</strong></span>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-slate-400">
              <span>Batch: <strong className="text-white">1–28 January 2027</strong></span>
              <span>Pre-booking deadline: <strong className="text-white">30 December 2026, 11:59 PM</strong></span>
            </div>
          </div>
          <div className="mx-auto mt-6 max-w-lg"><Countdown compact /></div>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <CTAButton href="#apply" className="w-full">PRE-BOOK YOUR SEAT</CTAButton>
            <CTAButton href={waLink(DEFAULT_WA_MESSAGE)} variant="whatsapp" external className="w-full">
              <MessageCircle className="h-4 w-4" /> GET DETAILS ON WHATSAPP
            </CTAButton>
            <CTAButton href={CONTACT.tel} variant="call" className="w-full">
              <Phone className="h-4 w-4" /> CALL ADMISSIONS NOW
            </CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="relative border-t border-white/[0.06] bg-[#0B1019]/70 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Official Contact & Training Centre"
          title={<>Connect with <span className="text-gradient">Alpha Auron Academy</span></>}
          subtitle="A division of Alpha Auron Private Limited · Punganur, Andhra Pradesh."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="glass rounded-3xl p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300"><Building2 className="h-5 w-5" /></span>
              <div>
                <div className="font-display text-lg font-bold text-white">{CONTACT.brand}</div>
                <div className="text-xs text-slate-400">A division of {CONTACT.parent}</div>
              </div>
            </div>

            <h3 className="mt-7 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">Official Training Centre Address</h3>
            <address className="mt-2.5 not-italic text-sm leading-relaxed text-slate-200">
              {CONTACT.address.map((line) => <div key={line}>{line}</div>)}
            </address>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
              <a href={CONTACT.tel} className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-colors hover:border-cyan-400/40">
                <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                <span className="flex-1 text-sm font-medium text-white">{CONTACT.phoneDisplay}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-cyan-300" />
              </a>
              <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-colors hover:border-purple-400/40">
                <Mail className="h-4 w-4 shrink-0 text-purple-400" />
                <span className="flex-1 break-all text-sm font-medium text-white">{CONTACT.email}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-purple-300" />
              </a>
              <a href={waLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] px-4 py-3 transition-colors hover:border-emerald-400/50">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="flex-1 text-sm font-medium text-emerald-100">WhatsApp Admissions</span>
                <ArrowUpRight className="h-4 w-4 text-emerald-400" />
              </a>
              <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-colors hover:border-cyan-400/40">
                <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
                <span className="flex-1 text-sm font-medium text-white">Google Maps Directions</span>
                <ExternalLink className="h-4 w-4 text-slate-500 group-hover:text-cyan-300" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col justify-between gap-5">
            {/* Address card without invented verified pin */}
            <div className="dot-bg relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1320] p-7 sm:p-9">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl" />
              <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-200">
                <MapPin className="h-3.5 w-3.5" /> Location Enquiry
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">Visit or connect from anywhere</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Training is offered with both <strong className="text-white">online and offline</strong> options. Confirmed batch schedule, mode details and classroom instructions are communicated by the admissions team.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Directions link opens a Google Maps address search for the official training centre address above. No verified map pin is claimed.
              </p>
              <a
                href={CONTACT.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold uppercase tracking-wider text-white"
              >
                <MapPin className="h-4 w-4" /> Open Directions <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0D1320] p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-purple-300">
                <Clock className="h-3.5 w-3.5" /> Admission Hours &amp; Response
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Reach out on WhatsApp or phone for course details, batch schedule, registration process and mode availability. The official contact number is <a href={CONTACT.tel} className="font-semibold text-cyan-300 hover:underline">+91 6303059843</a>.
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <CTAButton href={waLink(DEFAULT_WA_MESSAGE)} variant="whatsapp" external className="w-full">WhatsApp Now</CTAButton>
                <CTAButton href={CONTACT.tel} variant="call" className="w-full">Call Now</CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function DisclosureSection() {
  return (
    <section id="disclosure" className="border-t border-white/[0.06] bg-[#0A0D14] py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.04] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
            <ShieldAlert className="h-4 w-4" /> Important Course Disclosures
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-300 sm:text-sm">{DISCLOSURE}</p>
        </Reveal>
      </div>
    </section>
  );
}

function LegalModal({ active, onClose }: { active: LegalKey; onClose: () => void }) {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [active, onClose]);

  if (!active) return null;
  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms and Conditions',
    disclosure: 'Course & Third-Party Service Disclosure',
  };
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="legal-title" onClick={onClose}>
      <div className="glass relative max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close dialog" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white">
          <X className="h-4 w-4" />
        </button>
        <h3 id="legal-title" className="font-display text-xl font-bold text-white">{titles[active]}</h3>
        <div className="mt-5 space-y-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
          {active === 'privacy' && (
            <>
              <p>Alpha Auron Academy (a division of Alpha Auron Private Limited) collects only the information you choose to submit through the admission enquiry form — such as your name, mobile number, email address, city, qualification, AI experience and preferred admission/mode — in order to respond to your course enquiry and share admission details.</p>
              <p>Submitting the form prepares a prefilled message that you choose to send through WhatsApp to our official admissions number (+91 6303059843). We do not sell your personal information. For questions about your enquiry data, contact <a href={`mailto:${CONTACT.email}`} className="text-cyan-300 hover:underline">{CONTACT.email}</a>.</p>
              <p>Third-party platforms used in training (such as n8n, OpenAI, Google services, WhatsApp Business API and Telegram) have their own privacy terms; students are responsible for complying with those terms and applicable data protection laws.</p>
            </>
          )}
          {active === 'terms' && (
            <>
              <p>The Alpha Auron Academy AI Agents &amp; AI Agency programme is an educational skill-development offering. January 2027 special offer pricing (₹7,999 for all three package curriculums; optional ₹3,999 paid certificate combo; ₹11,998 training + certificate combo) applies to qualifying enrolments during the offer period ending 30 December 2026, 11:59 PM.</p>
              <p>Confirmed class schedule, timings, mode and batch details are communicated by the admissions team. Third-party tools, API usage, cloud hosting, infrastructure and software subscriptions may require separate payments and are not included in the course fee.</p>
              <p>Certificates are privately issued educational credentials. The eight participation certificates are free upon completion of the relevant activity. Paid assessment certificates require registration, eligibility and successful completion of the relevant assessment; they are not guaranteed.</p>
              <p>{DISCLOSURE}</p>
            </>
          )}
          {active === 'disclosure' && <p>{DISCLOSURE}</p>}
        </div>
        <div className="mt-6 flex justify-end">
          <button type="button" onClick={onClose} className="btn-primary rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white">Close</button>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const [legal, setLegal] = useState<LegalKey>(null);
  const footerLinks = [
    ...NAV_LINKS,
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms and Conditions', href: '#terms' },
    { label: 'Course Disclosure', href: '#disclosure-link' },
  ];
  const handleLink = (e: React.MouseEvent, href: string) => {
    if (href === '#privacy') { e.preventDefault(); setLegal('privacy'); }
    else if (href === '#terms') { e.preventDefault(); setLegal('terms'); }
    else if (href === '#disclosure-link') { e.preventDefault(); setLegal('disclosure'); }
  };

  return (
    <>
      <footer className="border-t border-white/10 bg-[#06080D] pb-24 pt-14 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr_1fr]">
            <div>
              <BrandLogo />
              <p className="mt-5 font-display text-sm font-semibold tracking-wide text-white">{CONTACT.brand}</p>
              <p className="mt-1 text-xs text-slate-400">A division of {CONTACT.parent}.</p>
              <p className="mt-3 text-xs italic text-cyan-300">{CONTACT.tagline}</p>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Professional AI Education • No-Code Automation • AI Agent Development • AI Agency Skills.
              </p>
            </div>

            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Quick Links</div>
              <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2">
                {footerLinks.map((l) => (
                  <a key={l.label} href={l.href} onClick={(e) => handleLink(e, l.href)} className="text-xs text-slate-400 transition-colors hover:text-cyan-300">
                    {l.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Official Contact</div>
              <address className="mt-4 not-italic space-y-2 text-xs leading-relaxed text-slate-400">
                <div className="font-semibold text-slate-200">Official Training Centre:</div>
                <div>28-39/6, First Floor, Punganur, 28th Block, Kothaindlu, Madanapalli Road, Chittoor District, Andhra Pradesh – 517247, India.</div>
                <div className="pt-1">
                  Phone: <a href={CONTACT.tel} className="text-cyan-300 hover:underline">{CONTACT.phoneDisplay}</a>
                </div>
                <div>Email: <a href={`mailto:${CONTACT.email}`} className="text-cyan-300 hover:underline">{CONTACT.email}</a></div>
                <div>Website: <a href={CONTACT.website} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">{CONTACT.website}</a></div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="text-emerald-300 hover:underline">WhatsApp</a>
                  <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:underline">Google Maps Directions</a>
                </div>
              </address>
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            <p className="text-[11px] leading-relaxed text-slate-500">{DISCLOSURE}</p>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/[0.07] pt-6 text-center text-[11px] text-slate-500 sm:flex-row sm:text-left">
            <div>© 2026–2027 Alpha Auron Private Limited. All Rights Reserved.</div>
            <div className="font-mono text-[10px] tracking-wider">{CONTACT.tagline.toUpperCase()}</div>
          </div>
        </div>
      </footer>

      {/* Floating desktop actions */}
      <div className="fixed bottom-6 right-5 z-40 hidden flex-col gap-3 sm:flex">
        <a
          href={waLink(DEFAULT_WA_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with admissions on WhatsApp"
          title="WhatsApp Admissions"
          className="group flex h-12 items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-4 text-emerald-100 shadow-[0_8px_30px_-8px_rgba(16,185,129,.65)] backdrop-blur-md transition-all hover:scale-105 hover:bg-emerald-500/30"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold transition-all duration-300 group-hover:max-w-[140px]">WhatsApp</span>
        </a>
        <a
          href={CONTACT.tel}
          aria-label="Call admissions now"
          title="Call Admissions"
          className="group flex h-12 items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-4 text-cyan-100 shadow-[0_8px_30px_-8px_rgba(6,182,212,.6)] backdrop-blur-md transition-all hover:scale-105 hover:bg-cyan-500/30"
        >
          <Phone className="h-5 w-5" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold transition-all duration-300 group-hover:max-w-[120px]">Call Now</span>
        </a>
      </div>

      {/* Sticky mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#080B10]/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a href="#apply" className="btn-primary flex items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-xs font-bold uppercase tracking-wider text-white">
            Apply Now
          </a>
          <a href={CONTACT.tel} className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-3 py-3 text-xs font-bold uppercase tracking-wider text-cyan-100">
            <Phone className="h-3.5 w-3.5" /> Call Now
          </a>
        </div>
      </div>

      <LegalModal active={legal} onClose={() => setLegal(null)} />
    </>
  );
}
