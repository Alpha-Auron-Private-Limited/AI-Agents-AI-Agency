import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight, Check, ChevronDown, ClipboardCopy, HelpCircle, Loader2,
  MessageCircle, Phone, Send, ShieldCheck, UserCheck,
} from 'lucide-react';
import { CONTACT, FAQS } from '../data/content';
import { CTAButton, Reveal, SectionHeading, waLink } from './UI';

const ADMISSION_OPTIONS = [
  'January 2027 – All Three Packages – ₹7,999',
  'January 2027 – Training + Certificate Combo – ₹11,998',
] as const;

const EXPERIENCE = ['Complete Beginner', 'Basic Knowledge', 'Intermediate', 'Experienced'] as const;

type FormState = {
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  qualification: string;
  aiExperience: string;
  admissionOption: string;
  trainingMode: string;
  preferredContact: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = {
  fullName: '', mobile: '', email: '', city: '', qualification: '',
  aiExperience: '', admissionOption: ADMISSION_OPTIONS[0],
  trainingMode: '', preferredContact: 'WhatsApp', consent: false,
};

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title={<>Clear answers, <span className="text-gradient">before you apply</span></>}
          subtitle="Everything about the curriculum, January offer, online/offline delivery, third-party costs and certificates."
        />

        <div className="mt-10 space-y-2.5">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={(i % 5) * 40}>
                <div className={`overflow-hidden rounded-2xl border transition-colors ${isOpen ? 'border-purple-400/40 bg-[#111829]' : 'border-white/[0.08] bg-[#0D1320] hover:border-white/20'}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-start gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className="mt-0.5 font-mono text-[10px] font-bold text-cyan-400">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex-1 font-display text-sm font-semibold text-white sm:text-[15px]">{item.q}</span>
                    <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 ${isOpen ? 'rotate-180 border-cyan-400/40 bg-cyan-500/10 text-cyan-300' : 'border-white/10 text-slate-400'}`}>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </span>
                  </button>
                  <div id={`faq-panel-${i}`} className="accordion-content" data-open={isOpen}>
                    <div className="accordion-inner">
                      <p className="border-t border-white/[0.07] px-5 pb-5 pt-4 pl-11 text-xs leading-relaxed text-slate-400 sm:px-6 sm:pl-14 sm:text-sm">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500">
          <HelpCircle className="h-4 w-4 text-purple-400" /> Still have a question? Reach admissions directly on WhatsApp or phone.
        </Reveal>
      </div>
    </section>
  );
}

function validate(form: FormState): Errors {
  const e: Errors = {};
  if (!form.fullName.trim()) e.fullName = 'Full Name is required.';
  const cleaned = form.mobile.trim().replace(/[\s\-()]/g, '').replace(/^\+?91/, '');
  if (!form.mobile.trim()) {
    e.mobile = 'Mobile Number is required.';
  } else if (!/^[6-9]\d{9}$/.test(cleaned)) {
    e.mobile = 'Enter a valid 10-digit Indian mobile number (starting 6–9).';
  }
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    e.email = 'Enter a valid email address or leave it blank.';
  }
  if (!form.aiExperience) e.aiExperience = 'Please select your AI Experience.';
  if (!form.trainingMode) e.trainingMode = 'Please select a Preferred Training Mode.';
  if (!form.consent) e.consent = 'Consent is required to submit your enquiry.';
  return e;
}

function buildWhatsAppMessage(form: FormState) {
  return [
    'Hello Alpha Auron Academy,',
    'I am interested in joining your January 2027 AI Agents & AI Agency programme.',
    '',
    'My Details:',
    `Name: ${form.fullName.trim()}`,
    `Mobile: ${form.mobile.trim()}`,
    `Email: ${form.email.trim() || 'Not provided'}`,
    `City: ${form.city.trim() || 'Not provided'}`,
    `Qualification: ${form.qualification.trim() || 'Not provided'}`,
    `AI Experience: ${form.aiExperience}`,
    `Preferred Mode: ${form.trainingMode}`,
    `Selected Admission: ${form.admissionOption}`,
    '',
    'Please share the admission details, batch schedule and registration process.',
    'Thank you.',
  ].join('\n');
}

const fieldClass = 'w-full rounded-xl border bg-[#0A0F1A] px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-all focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-500/15';

export function AdmissionForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const onSelect = (e: Event) => {
      const detail = (e as CustomEvent<'training' | 'combo'>).detail;
      setForm((f) => ({
        ...f,
        admissionOption: detail === 'combo' ? ADMISSION_OPTIONS[1] : ADMISSION_OPTIONS[0],
      }));
    };
    window.addEventListener('aau:selectOption', onSelect);
    return () => {
      window.removeEventListener('aau:selectOption', onSelect);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const firstKey = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }
    setStatus('loading');
    const msg = buildWhatsAppMessage(form);
    timerRef.current = window.setTimeout(() => {
      setMessage(msg);
      setStatus('success');
    }, 950);
  };

  const fieldError = (key: keyof FormState) =>
    errors[key] ? <p className="mt-1.5 text-[11px] font-medium text-rose-400" role="alert">{errors[key]}</p> : null;

  return (
    <section id="apply" className="relative overflow-hidden border-y border-purple-500/20 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-purple-950/20 via-[#080B10] to-blue-950/20" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-purple-600/15 blur-[130px] animate-orb" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Admission Application"
          title={<>Pre-book your <span className="text-gradient">January 2027 seat</span></>}
          subtitle="Submit your details to prepare your enquiry and continue directly to Alpha Auron Academy's official admissions WhatsApp."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          {/* Left info rail */}
          <Reveal className="space-y-4">
            <div className="gradient-border rounded-2xl p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-purple-200">
                <UserCheck className="h-3.5 w-3.5" /> January 2027 Intake
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">All Three Packages — ₹7,999</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Regular combined value ₹42,997 · Save ₹34,998. Optional paid certificate combo ₹3,999 (Training + Certificates ₹11,998).
              </p>
              <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs text-slate-300">
                <div>Batch: <strong className="text-white">{CONTACT.batch}</strong></div>
                <div>Deadline: <strong className="text-white">30 December 2026, 11:59 PM</strong></div>
                <div>Mode: <strong className="text-white">Online &amp; Offline options</strong></div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0D1320] p-6">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">Prefer direct contact?</div>
              <div className="mt-4 space-y-2.5">
                <CTAButton href={waLink('Hello Alpha Auron Academy, I would like admission details for the January 2027 AI Agents & AI Agency programme. Thank you.')} variant="whatsapp" external className="w-full">
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </CTAButton>
                <CTAButton href={CONTACT.tel} variant="call" className="w-full">
                  <Phone className="h-4 w-4" /> Call {CONTACT.phoneDisplay}
                </CTAButton>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
                Confirmed class schedule, timing, online meeting links and batch details are shared by the admissions team.
              </p>
            </div>
          </Reveal>

          {/* Right form / success */}
          <Reveal delay={100}>
            <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              {status === 'success' ? (
                <div className="animate-pop py-4 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 shadow-[0_0_50px_-10px_rgba(16,185,129,.6)]">
                    <svg viewBox="0 0 52 52" className="h-11 w-11" fill="none" aria-hidden="true">
                      <path className="check-path" d="M14 27l8 8 16-18" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">Enquiry ready!</h3>
                  <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
                    Thank you for your interest in Alpha Auron Academy! Your enquiry is ready. Continue to WhatsApp to connect with our admissions team.
                  </p>

                  <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-white/10 bg-[#090E18] p-4 text-left">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-300">Prefilled WhatsApp Message</span>
                      <button
                        type="button"
                        onClick={async () => {
                          try { await navigator.clipboard.writeText(message); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1 font-mono text-[10px] text-slate-300 hover:border-cyan-400/40"
                      >
                        {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <ClipboardCopy className="h-3 w-3" />} {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <pre className="max-h-52 overflow-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-400">{message}</pre>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <a
                      href={waLink(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-5 py-3.5 text-sm font-bold text-emerald-100 transition-all hover:bg-emerald-500/30"
                    >
                      <MessageCircle className="h-4 w-4" /> Continue to WhatsApp <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href={CONTACT.tel}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/15 px-5 py-3.5 text-sm font-bold text-cyan-100 transition-all hover:bg-cyan-500/25"
                    >
                      <Phone className="h-4 w-4" /> Call Now · {CONTACT.phoneDisplay}
                    </a>
                  </div>
                  <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
                    If WhatsApp cannot be opened on your device, call our official admissions number <strong className="text-slate-300">+91 6303059843</strong> — your details are shown above so nothing is lost.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setStatus('idle'); setCopied(false); }}
                    className="mt-5 font-mono text-[11px] text-slate-400 underline-offset-4 hover:text-cyan-300 hover:underline"
                  >
                    Edit / submit another enquiry
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={onSubmit} noValidate>
                  <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">Student Admission Enquiry</h3>
                      <p className="mt-1 text-xs text-slate-400">Fields marked * are required.</p>
                    </div>
                    <span className="hidden rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300 sm:block">Official Form</span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold text-slate-300">Full Name *</label>
                      <input id="fullName" name="fullName" type="text" autoComplete="name" placeholder="Enter your full name" value={form.fullName} onChange={(e) => setField('fullName', e.target.value)} className={`${fieldClass} ${errors.fullName ? 'border-rose-500/70' : 'border-white/10'}`} aria-invalid={!!errors.fullName} />
                      {fieldError('fullName')}
                    </div>
                    <div>
                      <label htmlFor="mobile" className="mb-1.5 block text-xs font-semibold text-slate-300">Mobile Number *</label>
                      <input id="mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit Indian mobile number" value={form.mobile} onChange={(e) => setField('mobile', e.target.value)} className={`${fieldClass} ${errors.mobile ? 'border-rose-500/70' : 'border-white/10'}`} aria-invalid={!!errors.mobile} />
                      {fieldError('mobile')}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-300">Email Address <span className="font-normal text-slate-500">(optional)</span></label>
                      <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={(e) => setField('email', e.target.value)} className={`${fieldClass} ${errors.email ? 'border-rose-500/70' : 'border-white/10'}`} aria-invalid={!!errors.email} />
                      {fieldError('email')}
                    </div>
                    <div>
                      <label htmlFor="city" className="mb-1.5 block text-xs font-semibold text-slate-300">City / Location</label>
                      <input id="city" name="city" type="text" autoComplete="address-level2" placeholder="e.g. Punganur, Chittoor" value={form.city} onChange={(e) => setField('city', e.target.value)} className={`${fieldClass} border-white/10`} />
                    </div>
                    <div>
                      <label htmlFor="qualification" className="mb-1.5 block text-xs font-semibold text-slate-300">Educational Qualification <span className="font-normal text-slate-500">(optional)</span></label>
                      <input id="qualification" name="qualification" type="text" placeholder="e.g. Graduate / Student / Professional" value={form.qualification} onChange={(e) => setField('qualification', e.target.value)} className={`${fieldClass} border-white/10`} />
                    </div>
                    <div>
                      <label htmlFor="aiExperience" className="mb-1.5 block text-xs font-semibold text-slate-300">AI Experience *</label>
                      <select id="aiExperience" name="aiExperience" value={form.aiExperience} onChange={(e) => setField('aiExperience', e.target.value)} className={`${fieldClass} ${errors.aiExperience ? 'border-rose-500/70' : 'border-white/10'}`} aria-invalid={!!errors.aiExperience}>
                        <option value="">Select your experience</option>
                        {EXPERIENCE.map((v) => <option key={v} value={v}>{v}</option>)}
                      </select>
                      {fieldError('aiExperience')}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="admissionOption" className="mb-1.5 block text-xs font-semibold text-slate-300">Preferred Admission Option *</label>
                      <select id="admissionOption" name="admissionOption" value={form.admissionOption} onChange={(e) => setField('admissionOption', e.target.value)} className={`${fieldClass} border-white/10`}>
                        {ADMISSION_OPTIONS.map((v) => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="trainingMode" className="mb-1.5 block text-xs font-semibold text-slate-300">Preferred Training Mode *</label>
                      <select id="trainingMode" name="trainingMode" value={form.trainingMode} onChange={(e) => setField('trainingMode', e.target.value)} className={`${fieldClass} ${errors.trainingMode ? 'border-rose-500/70' : 'border-white/10'}`} aria-invalid={!!errors.trainingMode}>
                        <option value="">Select mode</option>
                        <option value="Online">Online</option>
                        <option value="Offline">Offline</option>
                      </select>
                      {fieldError('trainingMode')}
                    </div>
                    <div>
                      <label htmlFor="preferredContact" className="mb-1.5 block text-xs font-semibold text-slate-300">Preferred Contact</label>
                      <select id="preferredContact" name="preferredContact" value={form.preferredContact} onChange={(e) => setField('preferredContact', e.target.value)} className={`${fieldClass} border-white/10`}>
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Phone Call">Phone Call</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={form.consent}
                        onChange={(e) => setField('consent', e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-[#0A0F1A] accent-purple-500"
                        aria-invalid={!!errors.consent}
                      />
                      <span className="text-xs leading-relaxed text-slate-300">
                        I agree to be contacted by Alpha Auron Academy regarding my course enquiry and admission.
                        {errors.consent && <span className="mt-1 block font-medium text-rose-400" role="alert">{errors.consent}</span>}
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold uppercase tracking-wider text-white disabled:cursor-wait disabled:opacity-80"
                  >
                    {status === 'loading' ? (
                      <><Loader2 className="h-4 w-4 animate-spin-fast" /> Preparing your enquiry…</>
                    ) : (
                      <><Send className="h-4 w-4" /> Submit &amp; Continue to WhatsApp <ArrowRight className="h-4 w-4" /></>
                    )}
                  </button>
                  <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Your details are used only to respond to this course enquiry.
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
