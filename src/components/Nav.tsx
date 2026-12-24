import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Menu, Phone, X } from "lucide-react";
import { NAV, SITE } from "../data/site";
import { cx, Logo, scrollToId } from "../lib/ui";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowTop(y > window.innerHeight * 0.9);
      let cur = "home";
      let best = -Infinity;
      for (const n of NAV) {
        const top = document.getElementById(n.id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 150 && top > best) {
          best = top;
          cur = n.id;
        }
      }
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) cur = "contact";
      setActive(cur);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#program"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open ? "border-b border-white/10 bg-ink/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
        )}
      >
        <nav aria-label="Primary" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#home" aria-label="Alpha Auron Academy — home" onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className={cx(
                    "relative block rounded-full px-3.5 py-2 text-[0.82rem] font-semibold tracking-wide transition-colors",
                    active === n.id ? "text-white" : "text-slate-300 hover:text-white"
                  )}
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-neon/50 bg-neon/15 shadow-[0_0_22px_-6px_#3B82F6]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href="#admissions" className="btn btn-primary !min-h-11 whitespace-nowrap !px-5 !py-2.5 max-sm:!px-4 max-sm:!text-[0.7rem] max-[370px]:hidden">
              Enrol now
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 text-white xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        <motion.div aria-hidden className="h-[2px] origin-left bg-gradient-to-r from-electric via-neon to-plasma" style={{ scaleX: progress }} />

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden xl:hidden"
            >
              <div className="h-[calc(100dvh-4.65rem)] overflow-y-auto px-5 pb-8 pt-2 sm:px-8">
                <ul>
                  {NAV.map((n, i) => (
                    <motion.li key={n.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.08 }}>
                      <a
                        href={`#${n.id}`}
                        onClick={() => setOpen(false)}
                        className={cx(
                          "flex items-center justify-between border-b border-white/10 py-4 font-display text-lg font-semibold uppercase tracking-wide",
                          active === n.id ? "text-white" : "text-slate-300"
                        )}
                      >
                        {n.label}
                        <span className="mono-label text-blue-300">0{i + 1}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <a href="#admissions" onClick={() => setOpen(false)} className="btn btn-primary">
                    Enrol now
                  </a>
                  <a href={SITE.phoneHref} className="btn btn-ghost">
                    <Phone size={16} /> {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {showTop && !open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={() => scrollToId("home")}
            aria-label="Back to top"
            className="fixed bottom-4 right-4 z-40 grid h-11 w-11 place-items-center sm:bottom-5 sm:right-5 sm:h-12 sm:w-12 rounded-full border border-white/20 bg-ink/80 text-white shadow-[0_0_30px_-8px_#7C3AED] backdrop-blur-md transition-colors hover:border-plasma hover:bg-ai/40"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
