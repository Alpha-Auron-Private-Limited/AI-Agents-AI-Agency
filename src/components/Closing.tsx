import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Globe, Mail, MapPin, MessageCircle, Phone, X } from "lucide-react";
import NeuralField from "./NeuralField";
import fullLogo from "../assets/logo-full.png";
import { SITE, WA_ADMISSIONS } from "../data/site";
import { EASE, Logo, Magnetic, Reveal, useEnrol } from "../lib/ui";

const STATS = [
  ["4", "Weeks"],
  ["28", "Days"],
  ["13", "Modules"],
  ["3", "Learning Levels"],
  ["Practical", "AI Projects"],
];

export function FinalCta() {
  const { choose } = useEnrol();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const glow = useTransform(scrollYProgress, [0, 1], [0.2, 1]);

  return (
    <section ref={ref} id="start" className="relative isolate overflow-hidden bg-ink py-28 sm:py-40">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <NeuralField className="absolute inset-0 h-full w-full opacity-80" density={0.00009} maxNodes={90} />
        <motion.div style={{ opacity: glow }} className="absolute left-1/2 top-1/2 h-[40rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.45),rgba(37,99,235,0.18)_55%,transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#080B18_85%)]" />
      </div>

      <motion.div style={{ scale }} className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-blue-300">January 2027 batch · Punganur</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display mt-7 text-[clamp(2rem,6vw,4.75rem)] leading-[1] text-white">
            The future will not wait for you to <span className="text-gradient">learn AI.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-xl">
            Start building the skills to create intelligent agents, automate business operations, and develop AI-powered solutions.
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-5">
            {STATS.map(([v, l], i) => (
              <div key={l} className={"flex flex-col-reverse gap-1 bg-ink/85 px-3 py-6 backdrop-blur-md " + (i === 4 ? "col-span-2 sm:col-span-1" : "")}>
                <dt className="mono-label text-[0.62rem] text-slate-400">{l}</dt>
                <dd className={"font-display font-extrabold tracking-tight text-white " + (i === 4 ? "text-2xl leading-10" : "text-4xl")}>{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.28}>
          <p className="mt-10 font-display text-lg font-bold uppercase tracking-[0.06em] text-white sm:text-2xl">
            All 3 training packages — <span className="text-gradient">₹4,999</span>
          </p>
          <p className="mono-label mt-2 text-slate-400">Pre-booking deadline: {SITE.deadlineLabel} IST</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
              <button type="button" onClick={() => choose("january")} className="btn btn-primary w-full !px-8 !py-4 !text-[0.85rem] sm:w-auto">
                Reserve your January 2027 seat <ArrowRight size={17} />
              </button>
            </Magnetic>
            <a href={WA_ADMISSIONS} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full !py-4 sm:w-auto">
              <MessageCircle size={17} /> Contact Alpha Auron Academy
            </a>
          </div>
        </Reveal>
      </motion.div>
    </section>
  );
}

/* ---------- legal summaries ---------- */
type LegalKey = "privacy" | "terms" | "refund";
const LEGAL: Record<LegalKey, { title: string; points: string[] }> = {
  privacy: {
    title: "Privacy Policy",
    points: [
      "This website does not store your admission enquiry on a server. When you submit the form, your details are placed into a WhatsApp message that you choose to send.",
      "Once you send that message, it is received by Alpha Auron Academy and used to contact you about admission. WhatsApp handles the message under its own terms and privacy policy.",
      "This page loads typefaces from Google Fonts, which involves a request to Google's servers.",
      "To ask how your information is used, or to request correction or deletion, write to contact@alphaauron.com.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    points: [
      "Package prices are the standard prices shown on this page. The January offer applies only under its stated conditions and pre-booking deadline.",
      "Submitting an enquiry does not confirm admission, reserve a seat, or record any payment.",
      "Third-party API usage, cloud hosting, subscriptions, and other external services may involve separate charges outside the course fee.",
      "Participation certificates are issued when the relevant activity is completed. Paid assessment certificates are optional and require the applicable assessment to be passed.",
      "The programme teaches technical and business development skills. Business success, clients, income, and employment are not guaranteed.",
      "Exact class weekdays and daily timings are communicated by the admissions team.",
    ],
  },
  refund: {
    title: "Refund and Cancellation Policy",
    points: [
      "This website does not take payments, so no payment can be made or refunded here.",
      "Refund and cancellation terms for course fees and assessment certificate fees are provided by the admissions team. Ask for them in writing before you make any payment.",
      "For questions about a payment you have already made, contact admissions on +91 6303059843 or contact@alphaauron.com.",
    ],
  },
};

function LegalDialog({ k, onClose }: { k: LegalKey; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    close.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [onClose]);
  const d = LEGAL[k];
  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-end bg-ink/80 backdrop-blur-sm sm:place-items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-title"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/15 bg-navy p-7 text-white sm:rounded-3xl sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mono-label text-blue-300">Alpha Auron Academy · summary</p>
            <h2 id="legal-title" className="display mt-2 text-2xl">
              {d.title}
            </h2>
          </div>
          <button ref={close} type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 flex-none place-items-center rounded-full border border-white/20 hover:border-plasma">
            <X size={18} />
          </button>
        </div>
        <ul className="mt-6 space-y-4">
          {d.points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-[0.96rem] leading-relaxed text-slate-200">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-plasma" />
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-7 border-t border-white/10 pt-5 text-sm leading-relaxed text-slate-400">
          This is a plain-language summary for this page. The complete policy is available from Alpha Auron Private Limited on request.
        </p>
      </motion.div>
    </motion.div>
  );
}

const QUICK = [
  ["Home", "home"],
  ["Program Overview", "program"],
  ["Curriculum", "curriculum"],
  ["Packages", "packages"],
  ["Projects", "projects"],
  ["Certificates", "certificates"],
  ["Admissions", "admissions"],
  ["Contact", "contact"],
];

export function Footer() {
  const [legal, setLegal] = useState<LegalKey | null>(null);
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-[#060814] pt-20 text-slate-300">
      <div className="circuit pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(#000,transparent_70%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr_1.2fr]">
          <div>
            <a href="#home" aria-label="Alpha Auron Academy — back to top">
              <Logo />
            </a>
            <p className="display mt-7 text-xl text-white">Alpha Auron Academy</p>
            <p className="mt-2 text-[0.95rem]">A training initiative of Alpha Auron Private Limited.</p>
            <img src={fullLogo} alt="Alpha Auron Private Limited — official logo" width={720} height={240} loading="lazy" className="-ml-2 mt-4 h-auto w-56" />
            <p className="mono-label mt-6 text-blue-300">Course</p>
            <p className="mt-2 font-display text-base font-semibold text-white">{SITE.course}.</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">{SITE.tagline}</p>
          </div>

          <nav aria-label="Quick links">
            <h2 className="mono-label text-blue-300">Quick links</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {QUICK.map(([l, id]) => (
                <li key={l}>
                  <a href={`#${id}`} className="group flex min-h-10 items-center gap-2 text-[0.95rem] text-slate-300 transition-colors hover:text-white">
                    <span className="h-px w-3 bg-white/30 transition-all group-hover:w-5 group-hover:bg-plasma" />
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mono-label text-blue-300">Contact information</h2>
            <ul className="mt-5 space-y-1 text-[0.95rem]">
              <li>
                <a href={`mailto:${SITE.email}`} className="flex min-h-11 items-center gap-3 hover:text-white">
                  <Mail size={16} className="flex-none text-blue-300" /> {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className="flex min-h-11 items-center gap-3 hover:text-white">
                  <Phone size={16} className="flex-none text-blue-300" /> {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-white">
                  <MessageCircle size={16} className="flex-none text-blue-300" /> WhatsApp admissions
                </a>
              </li>
              <li>
                <a href={SITE.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-white">
                  <Globe size={16} className="flex-none text-blue-300" /> alphaauron.com
                </a>
              </li>
              <li className="flex gap-3 pt-2">
                <MapPin size={16} className="mt-1 flex-none text-blue-300" />
                <address className="not-italic leading-relaxed">
                  28-39/6, First Floor, Punganur, 28th Block, Kothaindlu, Madanapalli Road, Chittoor District, Andhra Pradesh – 517247,
                  India.
                  <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="mt-2 flex min-h-11 items-center gap-1.5 font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-plasma">
                    Open in Google Maps <ArrowUpRight size={14} />
                  </a>
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 py-7 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-slate-400">© 2026 Alpha Auron Private Limited. All Rights Reserved.</p>
          <ul className="flex flex-wrap gap-x-6">
            {(
              [
                ["privacy", "Privacy Policy"],
                ["terms", "Terms & Conditions"],
                ["refund", "Refund and Cancellation Policy"],
              ] as [LegalKey, string][]
            ).map(([k, l]) => (
              <li key={k}>
                <button type="button" onClick={() => setLegal(k)} className="min-h-11 text-slate-300 underline decoration-white/20 underline-offset-4 hover:text-white hover:decoration-plasma">
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <AnimatePresence>{legal && <LegalDialog k={legal} onClose={() => setLegal(null)} />}</AnimatePresence>
    </footer>
  );
}
