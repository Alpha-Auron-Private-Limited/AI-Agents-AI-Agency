export const SITE = {
  brand: "Alpha Auron Academy",
  parent: "Alpha Auron Private Limited",
  course: "No-Code AI Automation & Agency Development",
  tagline: "Build AI Agents. Automate Workflows. Create Business Solutions.",
  url: "https://alphaauron.com",
  email: "contact@alphaauron.com",
  phoneDisplay: "+91 6303059843",
  phoneHref: "tel:+916303059843",
  whatsapp: "https://wa.me/916303059843",
  maps: "https://maps.app.goo.gl/pLkmromKgNesKNj67?g_st=ac",
  addressLines: [
    "28-39/6, First Floor,",
    "Punganur, 28th Block, Kothaindlu,",
    "Madanapalli Road,",
    "Chittoor District, Andhra Pradesh – 517247, India.",
  ],
  batch: "January 1–28, 2027",
  /**
   * Pre-booking deadline — single source of truth for the countdown.
   * Displayed exactly as supplied ("31 December 2026 — 12:00 AM") and interpreted as
   * 00:00 IST at the start of 31 December 2026. The countdown never extends itself.
   */
  deadlineLabel: "31 December 2026 — 12:00 AM",
  deadlineISO: "2026-12-31T00:00:00+05:30",
} as const;

export const NAV = [
  { id: "home", label: "Home" },
  { id: "program", label: "Program" },
  { id: "curriculum", label: "Curriculum" },
  { id: "packages", label: "Packages" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
] as const;

export type PackageId = "starter" | "professional" | "mastery" | "january";

export const waLink = (message: string) => `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const WA_ADMISSIONS = waLink(
  "Hello Alpha Auron Academy, I would like to know more about the No-Code AI Automation & Agency Development programme (January 1–28, 2027 batch)."
);
