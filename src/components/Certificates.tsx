import {
  Award, BadgeCheck, Check, CheckCircle2, FileCheck2, Gift, Lock, QrCode,
  ShieldCheck, Sparkles, Star,
} from 'lucide-react';
import { FREE_CERTIFICATES, OFFER, PAID_CERTIFICATES, PACKAGE_CERTIFICATES } from '../data/content';
import { CTAButton, Reveal, SectionHeading } from './UI';

/** Dispatch an option preselection to the admission form and scroll to it. */
export function selectAdmissionOption(option: 'training' | 'combo') {
  window.dispatchEvent(new CustomEvent('aau:selectOption', { detail: option }));
  document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
}

/** Deterministic decorative QR-style verification illustration (not a scannable live URL). */
function QRIllustration({ seed }: { seed: string }) {
  const cells: boolean[] = [];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  for (let i = 0; i < 81; i++) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    cells.push((hash & 3) !== 0);
  }
  const finder = (r: number, c: number) =>
    (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
  return (
    <div className="rounded-lg border border-white/15 bg-white p-1.5 shadow-sm" aria-label="QR verification illustration">
      <svg viewBox="0 0 11 11" className="h-12 w-12" shapeRendering="crispEdges" role="img" aria-label="Certificate QR verification illustration">
        <rect width="11" height="11" fill="#ffffff" />
        {cells.map((on, idx) => {
          const r = Math.floor(idx / 9) + 1;
          const c = (idx % 9) + 1;
          if (!on || finder(r, c)) return null;
          return <rect key={idx} x={c} y={r} width="1" height="1" fill="#0f172a" />;
        })}
        {[[1, 1], [1, 8], [8, 1]].map(([y, x]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="2" height="2" fill="#0f172a" />
            <rect x={x + 0.35} y={y + 0.35} width="1.3" height="1.3" fill="#ffffff" />
            <rect x={x + 0.65} y={y + 0.65} width="0.7" height="0.7" fill="#0f172a" />
          </g>
        ))}
      </svg>
    </div>
  );
}

function CertificatePreview({ cert, index }: { cert: typeof PACKAGE_CERTIFICATES[number]; index: number }) {
  const accents = {
    purple: { ring: 'border-purple-400/50', bar: 'from-purple-500 to-blue-500', text: 'text-purple-300' },
    blue: { ring: 'border-blue-400/50', bar: 'from-blue-500 to-cyan-500', text: 'text-blue-300' },
    cyan: { ring: 'border-cyan-400/50', bar: 'from-cyan-500 to-purple-500', text: 'text-cyan-300' },
  };
  const a = accents[cert.accent];
  return (
    <Reveal delay={index * 110}>
      <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0E18] p-2.5 transition-transform duration-500 hover:-translate-y-1.5">
        <div className={`shine relative overflow-hidden rounded-xl border ${a.ring} bg-gradient-to-br from-[#121A2B] via-[#0B111D] to-[#0F1524] p-5 sm:p-6`}>
          <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${a.bar}`} />
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <img src="/images/logo-mark.png" alt="" className="h-9 w-9 rounded-full object-contain" />
              <div>
                <div className="font-display text-[11px] font-bold tracking-[0.16em] text-white">ALPHA AURON ACADEMY</div>
                <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500">A division of Alpha Auron Private Limited</div>
              </div>
            </div>
            <BadgeCheck className={`h-5 w-5 shrink-0 ${a.text}`} />
          </div>

          <div className="mt-6 text-center">
            <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-slate-500">Certificate of Course Achievement</div>
            <h4 className="mt-2 font-display text-lg font-bold leading-tight text-white sm:text-xl">{cert.title}</h4>
            <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <p className="mt-3 text-[10px] leading-relaxed text-slate-400">
              Award subject to relevant package completion and assessment requirements.
            </p>
          </div>

          <div className="mt-5 flex items-end justify-between gap-2 border-t border-white/10 pt-4">
            <div>
              <div className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">Verification ID</div>
              <div className={`mt-0.5 font-mono text-[10px] font-semibold ${a.text}`}>{cert.id}</div>
              <div className="mt-1 font-mono text-[8px] text-slate-600">{cert.scope}</div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <QRIllustration seed={cert.id} />
              <span className="font-mono text-[7px] uppercase tracking-wider text-slate-500">QR Verification</span>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/[0.04]" />
        </div>
        <div className="mt-2 flex items-center justify-between px-1 font-mono text-[9px] text-slate-500">
          <span>DIGITAL PREVIEW · NOT AN ISSUED CERTIFICATE</span>
          <span>{String(index + 1).padStart(2, '0')} / 03</span>
        </div>
      </div>
    </Reveal>
  );
}

export function Certificates() {
  return (
    <section id="certificates" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-32 h-96 w-96 rounded-full bg-cyan-600/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certificate Programme"
          title={<>Credentials with <span className="text-gradient">clear eligibility</span></>}
          subtitle="Free participation certificates, paid assessment-based credentials and package-specific certificates — clearly separated, never automatically guaranteed."
        />

        {/* A. Eight Free Certificates */}
        <div className="mt-14">
          <Reveal className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                <Gift className="h-3.5 w-3.5" /> A · 100% Free — No Additional Fee
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">Eight Free AAU Certificates</h3>
              <p className="mt-1.5 text-sm text-slate-400">All eight certificates are free and are issued when the relevant activity is completed.</p>
            </div>
            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.08] px-5 py-3 text-center">
              <div className="font-display text-2xl font-bold text-emerald-300">₹0</div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-emerald-200/70">Extra payment</div>
            </div>
          </Reveal>

          <Reveal delay={80} className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#0D1320]">
            <table className="w-full min-w-[650px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#111827] font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  <th className="px-4 py-3.5">No.</th>
                  <th className="px-4 py-3.5">Certificate</th>
                  <th className="px-4 py-3.5">Issued based on</th>
                  <th className="px-4 py-3.5">When students receive them</th>
                </tr>
              </thead>
              <tbody>
                {FREE_CERTIFICATES.map((c) => (
                  <tr key={c.no} className="border-b border-white/[0.06] last:border-0 hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-mono text-xs font-bold text-emerald-300">{c.no}</td>
                    <td className="px-4 py-3 font-medium text-white">{c.title}</td>
                    <td className="px-4 py-3 text-xs text-slate-400">{c.basedOn}</td>
                    <td className="px-4 py-3 text-xs text-slate-300">{c.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal delay={120} className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              'All eight certificates are free.',
              'Issued only when the relevant activity is completed.',
              'Digital certificates with unique IDs and QR verification.',
            ].map((t) => (
              <div key={t} className="flex items-start gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-xs text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> {t}
              </div>
            ))}
            <div className="flex items-start gap-2 rounded-xl border border-amber-400/20 bg-amber-400/[0.04] px-4 py-3 text-xs text-slate-400 sm:col-span-3">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" /> Participation certificates do not imply skill proficiency or professional competency. No extra payment is required for these eight certificates.
            </div>
          </Reveal>
        </div>

        {/* B. Seven Paid Assessment Certificates */}
        <div className="mt-20">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-purple-200">
              <Award className="h-3.5 w-3.5" /> B · Assessment-Based Credentials
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">Seven Paid AAU Assessment Certificates</h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-400">
              These credentials are issued after students register for the relevant assessment, satisfy the requirements and pass. They are <strong className="text-slate-200">not guaranteed</strong>.
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#0D1320]">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#111827] font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  <th className="px-4 py-3.5">Certificate</th>
                  <th className="px-4 py-3.5">Assessment requirement</th>
                  <th className="px-4 py-3.5 text-right">Retail fee</th>
                </tr>
              </thead>
              <tbody>
                {PAID_CERTIFICATES.map((c) => (
                  <tr key={c.title} className="border-b border-white/[0.06] last:border-0 hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-medium text-white">{c.title}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-400">{c.requirement}</td>
                    <td className="px-4 py-3.5 text-right font-mono font-bold text-cyan-300">{c.fee}</td>
                  </tr>
                ))}
                <tr className="bg-purple-500/[0.07]">
                  <td className="px-4 py-3.5 font-semibold text-white" colSpan={2}>Total individual assessment certificate fees (per package)</td>
                  <td className="px-4 py-3.5 text-right font-mono font-bold text-white">₹4,692</td>
                </tr>
              </tbody>
            </table>
          </Reveal>
          <p className="mt-3 text-xs text-slate-500">
            These are Alpha Auron Academy's proposed retail prices, not statutory or market-mandated rates. Across all three packages, the regular individual assessment fee total is {OFFER.certificateRegularAll}.
          </p>
        </div>

        {/* C. Three Package-Specific Certificate Previews */}
        <div className="mt-20">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-200">
              <FileCheck2 className="h-3.5 w-3.5" /> C · Package Credentials
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">Three Package-Specific Certificates</h3>
            <p className="mt-1.5 text-sm text-slate-400">Each certificate has its own title and unique verification ID. Award is subject to the relevant package completion and assessment requirements.</p>
          </Reveal>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {PACKAGE_CERTIFICATES.map((cert, i) => <CertificatePreview key={cert.id} cert={cert} index={i} />)}
          </div>
          <Reveal className="mt-4 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-xs text-slate-400">
            <QrCode className="h-4 w-4 shrink-0 text-cyan-400" />
            Digital certificates feature unique IDs and QR verification illustrations. Preview layouts shown above are representational; certificates are issued only after eligibility and assessment criteria are met.
          </Reveal>
        </div>

        {/* D. Combo Offer */}
        <div className="mt-20">
          <Reveal className="gradient-border shine relative overflow-hidden rounded-3xl p-6 sm:p-10 glow-purple">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                  <Sparkles className="h-3.5 w-3.5" /> D · All Certificates Combo Offer
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                  GET THE COMPLETE PAID CERTIFICATE COMBO FOR <span className="text-gradient">₹3,999</span>
                </h3>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    ['7', 'Assessment categories / package'],
                    ['3', 'Package levels'],
                    ['Up to 21', 'Paid assessment opportunities'],
                  ].map(([v, l]) => (
                    <div key={l} className="rounded-xl border border-white/10 bg-[#0A0F1A] px-3 py-3 text-center">
                      <div className="font-display text-lg font-bold text-white sm:text-xl">{v}</div>
                      <div className="mt-1 text-[10px] leading-tight text-slate-400">{l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span>Regular individual assessment fee total (all three packages)</span>
                    <span className="font-mono text-slate-400 line-through">₹14,076</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span>January certificate combo price (all three packages)</span>
                    <span className="font-mono font-bold text-emerald-300">₹3,999</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Saving</span>
                    <span className="font-mono font-bold text-emerald-300">₹10,077</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-[#0B111D] p-5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                  <ul className="space-y-2.5">
                    <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" /> The ₹3,999 combo covers the assessment certificate categories across all three packages. It is <strong className="text-white">not ₹3,999 per package</strong>.</li>
                    <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" /> The three separate package certificates are additional package credentials, subject to their completion and assessment requirements.</li>
                    <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> The eight participation certificates remain free.</li>
                    <li className="flex gap-2"><Star className="mt-0.5 h-4 w-4 shrink-0 text-purple-300" /> <span>Potential maximum certificate collection: <strong className="text-white">29 certificates</strong> (eight free categories + up to 21 paid assessment opportunities), subject to participation, completion, registration and passing all relevant assessments. Nothing is guaranteed automatically.</span></li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0B111D] p-5">
                  <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Training + Certificate Combo</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-slate-400">January training offer – all three packages</span><span className="font-mono text-white">₹7,999</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">Paid certificate combo – all three packages</span><span className="font-mono text-white">₹3,999</span></div>
                    <div className="flex justify-between border-t border-white/10 pt-2 font-bold"><span className="text-white">Training + certificate combo</span><span className="font-mono text-emerald-300">₹11,998</span></div>
                  </div>
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => selectAdmissionOption('training')}
                    className="btn-ghost inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    GET TRAINING ONLY – ₹7,999
                  </button>
                  <button
                    type="button"
                    onClick={() => selectAdmissionOption('combo')}
                    className="btn-primary inline-flex items-center justify-center rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    GET TRAINING + CERTIFICATES – ₹11,998
                  </button>
                </div>
                <CTAButton href="#apply" variant="ghost" className="w-full">
                  <ShieldCheck className="h-4 w-4 text-cyan-300" /> Review assessment eligibility on the application form
                </CTAButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
