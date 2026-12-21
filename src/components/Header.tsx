import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '../data/content';
import { BrandLogo, DEFAULT_WA_MESSAGE, waLink } from './UI';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-white/10 bg-[#080B10]/92 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,.45)]' : 'border-b border-white/[0.05] bg-[#080B10]/75 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <BrandLogo />

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-[13px] font-medium text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-200 transition-all hover:bg-emerald-500/20 sm:inline-flex"
            aria-label="Talk to admissions on WhatsApp"
          >
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
          </a>
          <a
            href="#apply"
            className="btn-primary hidden rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider text-white sm:inline-flex"
          >
            Apply Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-purple-400/50 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet drawer */}
      <div
        className={`xl:hidden ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'} absolute inset-x-0 top-full transition-all duration-300`}
        aria-hidden={!open}
      >
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-white/10 bg-[#0B101B]/98 px-4 pb-6 pt-3 backdrop-blur-2xl sm:px-6">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <a
              href={waLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-100"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Admissions
            </a>
            <a
              href={CONTACT.tel}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/15 px-4 py-3 text-sm font-semibold text-cyan-100"
            >
              <Phone className="h-4 w-4" /> Call {CONTACT.phoneDisplay}
            </a>
          </div>
          <a
            href="#apply"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 flex w-full items-center justify-center rounded-xl px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white"
          >
            Pre-Book Your Seat
          </a>
        </div>
      </div>
    </header>
  );
}
