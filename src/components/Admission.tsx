import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, Check, Mail, MapPin, MessageCircle, Pencil, Phone } from "lucide-react";
import { PACKAGE_OPTIONS, PAID_CERTS } from "../data/content";
import { SITE, waLink, type PackageId } from "../data/site";
import { cx, EASE, Reveal, SectionHeading, useEnrol } from "../lib/ui";

type CertChoice = "none" | "individual" | "combo";
const CERT_OPTIONS: { id: CertChoice; label: string }[] = [
  { id: "none", label: "No additional paid certificates." },
  { id: "individual", label: "Individual assessment certificates." },
  { id: "combo", label: "All 7 assessment certificates combo — proposed ₹1,050, pending final price validation." },
];
const MODE = "On-site classroom training — Punganur";

const cleanMobile = (v: string) => v.replace(/[\s\-().]/g, "").replace(/^(?:\+91|91|0)(?=\d{10}$)/, "");

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm font-semibold text-ink">
        {label}
        <span className="mono-label text-[0.6rem] text-slate-600">{required ? "Required" : "Optional"}</span>
      </label>
      <div className="mt-2">{children}</div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-600">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-deepviolet">
          <AlertCircle size={15} className="mt-0.5 flex-none" /> {error}
        </p>
      )}
    </div>
  );
}

export default function Admission() {
  const { pkg, setPkg } = useEnrol();
  const [f, setF] = useState({ name: "", mobile: "", email: "", city: "", qualification: "", experience: "" });
  const [cert, setCert] = useState<CertChoice>("none");
  const [picked, setPicked] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [stage, setStage] = useState<"form" | "review" | "opened">("form");
  const cardRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: "" }));
  };

  const pkgLabel = PACKAGE_OPTIONS.find((o) => o.id === pkg)?.label ?? "";
  const certLabel =
    cert === "none"
      ? "No additional paid certificates"
      : cert === "combo"
        ? "All 7 assessment certificates combo — proposed ₹1,050, pending final price validation"
        : picked.length
          ? `Individual assessment certificates: ${picked.join(", ")}`
          : "Individual assessment certificates (to be discussed with admissions)";

  const summary = useMemo(
    () =>
      [
        ["Student name", f.name.trim()],
        ["Mobile number", `+91 ${cleanMobile(f.mobile)}`],
        f.email.trim() && ["Email", f.email.trim()],
        ["City", f.city.trim()],
        f.qualification.trim() && ["Qualification", f.qualification.trim()],
        f.experience.trim() && ["Experience", f.experience.trim()],
        ["Selected package", pkgLabel],
        ["Certificate selection", certLabel],
        ["Training mode", MODE],
        ["Batch", SITE.batch],
        ["Training location", "Punganur"],
      ].filter(Boolean) as [string, string][],
    [f, pkgLabel, certLabel]
  );

  const href = waLink(
    [
      "*Admission enquiry — Alpha Auron Academy*",
      `Course: ${SITE.course}`,
      "",
      ...summary.map(([k, v]) => `${k}: ${v}`),
      "",
      "I confirm that the information provided is accurate and agree to be contacted by Alpha Auron Academy regarding admission.",
    ].join("\n")
  );

  const toTop = () => window.setTimeout(() => cardRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }), 30);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 2) er.name = "Enter your full name.";
    if (!f.mobile.trim()) er.mobile = "Enter your mobile number.";
    else if (!/^[6-9]\d{9}$/.test(cleanMobile(f.mobile))) er.mobile = "Enter a valid 10-digit Indian mobile number, starting with 6, 7, 8 or 9.";
    if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = "That email address doesn't look right. Correct it or leave it blank.";
    if (!f.city.trim()) er.city = "Enter your city or town.";
    if (!pkg) er.pkg = "Select a package to continue.";
    if (!consent) er.consent = "Tick this box to confirm and continue.";
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) {
      const el = document.getElementById(first === "pkg" ? "pkg-starter" : `f-${first}`);
      el?.focus();
      return;
    }
    setStage("review");
    toTop();
  };

  const errCount = Object.values(errors).filter(Boolean).length;

  return (
    <section id="admissions" className="relative bg-soft py-24 text-ink sm:py-32">
      <div className="grid-bg-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            tone="light"
            label="Admission and registration"
            title="Your AI journey starts here"
            lead="Choose your learning pathway and reserve your place in the January 2027 batch."
          />
          <Reveal delay={0.15}>
            <ol className="mt-9 space-y-5">
              {[
                ["Fill in the enquiry", "Tell us who you are and which package you want."],
                ["Check your summary", "Review the details before anything is sent."],
                ["Send it on WhatsApp", "WhatsApp opens with your details ready. Press send, and the admissions team will reply."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-ink font-display text-sm font-bold text-white">{i + 1}</span>
                  <span>
                    <span className="block font-display text-base font-semibold text-ink">{t}</span>
                    <span className="mt-0.5 block text-[0.94rem] leading-relaxed text-slate-600">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-9 grid gap-2 border-t border-abyss/15 pt-7 text-[0.95rem] font-semibold">
              <a href={SITE.phoneHref} className="flex min-h-11 items-center gap-3 text-ink hover:text-electric">
                <Phone size={17} className="text-electric" /> {SITE.phoneDisplay}
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 text-ink hover:text-electric">
                <MessageCircle size={17} className="text-electric" /> WhatsApp admissions
              </a>
              <a href={`mailto:${SITE.email}`} className="flex min-h-11 items-center gap-3 text-ink hover:text-electric">
                <Mail size={17} className="text-electric" /> {SITE.email}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div ref={cardRef} className="panel-light scroll-mt-24 rounded-[1.75rem] p-6 sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {stage === "form" ? (
                <motion.form key="form" noValidate onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="space-y-6">
                  {errCount > 0 && (
                    <p role="alert" className="flex items-start gap-3 rounded-2xl border-2 border-deepviolet bg-lav p-4 text-sm font-semibold text-deepviolet">
                      <AlertCircle size={18} className="mt-0.5 flex-none" />
                      {errCount === 1 ? "One field needs your attention before you can continue." : `${errCount} fields need your attention before you can continue.`}
                    </p>
                  )}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="f-name" label="Full name" required error={errors.name}>
                      <input id="f-name" className="field" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "f-name-error" : undefined} />
                    </Field>
                    <Field id="f-mobile" label="Mobile number" required error={errors.mobile} hint="10-digit Indian mobile number.">
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-semibold text-slate-600">+91</span>
                        <input
                          id="f-mobile"
                          className="field !pl-12"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          value={f.mobile}
                          onChange={set("mobile")}
                          aria-invalid={!!errors.mobile}
                          aria-describedby={errors.mobile ? "f-mobile-error" : "f-mobile-hint"}
                        />
                      </div>
                    </Field>
                    <Field id="f-email" label="Email address" error={errors.email}>
                      <input id="f-email" className="field" type="email" autoComplete="email" value={f.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "f-email-error" : undefined} />
                    </Field>
                    <Field id="f-city" label="City" required error={errors.city}>
                      <input id="f-city" className="field" autoComplete="address-level2" value={f.city} onChange={set("city")} aria-invalid={!!errors.city} aria-describedby={errors.city ? "f-city-error" : undefined} />
                    </Field>
                    <Field id="f-qualification" label="Educational qualification">
                      <input id="f-qualification" className="field" value={f.qualification} onChange={set("qualification")} />
                    </Field>
                    <Field id="f-experience" label="Previous experience">
                      <input id="f-experience" className="field" value={f.experience} onChange={set("experience")} />
                    </Field>
                  </div>

                  <fieldset aria-describedby={errors.pkg ? "pkg-error" : undefined}>
                    <legend className="flex w-full items-baseline justify-between text-sm font-semibold text-ink">
                      Select package <span className="mono-label text-[0.6rem] text-slate-600">Required</span>
                    </legend>
                    <div className="mt-3 grid gap-2.5">
                      {PACKAGE_OPTIONS.map((o) => {
                        const on = pkg === o.id;
                        const [name, ...rest] = o.label.split(" — ");
                        return (
                          <label
                            key={o.id}
                            className={cx(
                              "flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition-all has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ai",
                              on ? "border-electric bg-electric/[0.06] shadow-[0_0_0_3px_rgba(37,99,235,0.14)]" : errors.pkg ? "border-2 border-deepviolet bg-white" : "border-slate-300 bg-white hover:border-slate-400",
                              o.id === "january" && !on && "bg-gradient-to-r from-lav/70 to-white"
                            )}
                          >
                            <input
                              id={`pkg-${o.id}`}
                              type="radio"
                              name="package"
                              className="sr-only"
                              checked={on}
                              onChange={() => {
                                setPkg(o.id as PackageId);
                                setErrors((p) => ({ ...p, pkg: "" }));
                              }}
                            />
                            <span className={cx("grid h-5 w-5 flex-none place-items-center rounded-full border-2", on ? "border-electric bg-electric text-white" : "border-slate-400")}>
                              {on && <Check size={12} strokeWidth={3.5} />}
                            </span>
                            <span className="flex-1 text-[0.95rem] font-semibold leading-snug text-ink">
                              {name}
                              {rest.length > 1 && <span className="block text-sm font-medium text-slate-600">{rest[0]}</span>}
                            </span>
                            <span className="font-display text-base font-bold text-ink">{rest[rest.length - 1]}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.pkg && (
                      <p id="pkg-error" className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-deepviolet">
                        <AlertCircle size={15} className="mt-0.5 flex-none" /> {errors.pkg}
                      </p>
                    )}
                  </fieldset>

                  <fieldset>
                    <legend className="flex w-full items-baseline justify-between text-sm font-semibold text-ink">
                      Optional certificate selection <span className="mono-label text-[0.6rem] text-slate-600">Optional</span>
                    </legend>
                    <div className="mt-3 grid gap-2">
                      {CERT_OPTIONS.map((o) => (
                        <label key={o.id} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl px-1 py-1.5 text-[0.94rem] leading-snug text-slate-800">
                          <input type="radio" name="cert" checked={cert === o.id} onChange={() => setCert(o.id)} className="mt-0.5 h-5 w-5 flex-none accent-electric" />
                          {o.label}
                        </label>
                      ))}
                    </div>
                    <AnimatePresence initial={false}>
                      {cert === "individual" && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
                          <div className="mt-2 grid gap-1 rounded-2xl border border-abyss/10 bg-soft p-4">
                            <p className="mono-label mb-1 text-slate-600">Certificates of interest · proposed fees</p>
                            {PAID_CERTS.map((c) => (
                              <label key={c.name} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-slate-800">
                                <input
                                  type="checkbox"
                                  className="h-5 w-5 flex-none accent-electric"
                                  checked={picked.includes(c.name)}
                                  onChange={(e) => setPicked((p) => (e.target.checked ? [...p, c.name] : p.filter((x) => x !== c.name)))}
                                />
                                <span className="flex-1">{c.name}</span>
                                <span className="font-semibold">₹{c.fee}</span>
                              </label>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      Paid certificates are optional, separate from the training fee, and each still requires its assessment.
                    </p>
                  </fieldset>

                  <div>
                    <p className="text-sm font-semibold text-ink">Training mode</p>
                    <p className="mt-2 flex min-h-12 items-center gap-3 rounded-xl border border-slate-300 bg-soft px-4 text-[0.95rem] font-medium text-slate-800">
                      <MapPin size={16} className="flex-none text-electric" /> {MODE}
                    </p>
                  </div>

                  <div>
                    <label className={cx("flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-[0.94rem] leading-relaxed text-slate-800", errors.consent ? "border-2 border-deepviolet bg-lav/60" : "border-slate-300")}>
                      <input
                        id="f-consent"
                        type="checkbox"
                        className="mt-0.5 h-5 w-5 flex-none accent-electric"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          setErrors((p) => ({ ...p, consent: "" }));
                        }}
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? "f-consent-error" : undefined}
                      />
                      I confirm that the information provided is accurate and agree to be contacted by Alpha Auron Academy regarding admission.
                    </label>
                    {errors.consent && (
                      <p id="f-consent-error" className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-deepviolet">
                        <AlertCircle size={15} className="mt-0.5 flex-none" /> {errors.consent}
                      </p>
                    )}
                  </div>

                  <button type="submit" className="btn btn-primary w-full !py-4 !text-[0.85rem]">
                    Submit admission enquiry <ArrowRight size={17} />
                  </button>
                  <p className="text-center text-xs leading-relaxed text-slate-600">
                    Next, you will review a summary. Then WhatsApp opens with your details ready to send. Nothing is stored on this website.
                  </p>
                </motion.form>
              ) : (
                <motion.div key="review" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <p className="mono-label text-electric">{stage === "review" ? "Step 2 of 3 · Check your summary" : "Step 3 of 3 · Send in WhatsApp"}</p>
                  <h3 className="display mt-3 text-2xl text-ink">{stage === "review" ? "Is everything correct?" : "Now press send in WhatsApp"}</h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-slate-700">
                    {stage === "review"
                      ? "When you continue, WhatsApp will open with these admission details ready to send. Your enquiry reaches the admissions team only after you press send there."
                      : "WhatsApp should have opened in a new tab with your details filled in. Your enquiry is sent only when you press send there."}
                  </p>

                  <dl className="mt-6 overflow-hidden rounded-2xl border border-abyss/10">
                    {summary.map(([k, v]) => (
                      <div key={k} className="grid gap-0.5 border-b border-abyss/10 px-4 py-3 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-4">
                        <dt className="mono-label pt-0.5 text-slate-600">{k}</dt>
                        <dd className="break-words text-[0.95rem] font-semibold text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-5 rounded-2xl bg-lav/70 p-4 text-sm leading-relaxed text-slate-800">
                    This is an enquiry. It does not confirm admission, reserve a seat, or record any payment. The admissions team will
                    reply to you on WhatsApp with the next steps.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => setStage("opened")} className="btn btn-primary flex-1 !py-4">
                      <MessageCircle size={17} /> {stage === "review" ? "Continue to WhatsApp" : "Open WhatsApp again"}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStage("form");
                        toTop();
                      }}
                      className="btn btn-light !py-4"
                    >
                      <Pencil size={15} /> Edit details
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
