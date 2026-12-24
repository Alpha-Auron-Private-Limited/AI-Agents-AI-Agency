import { motion } from "framer-motion";
import { Bot, Braces, Brain, Globe, HardDrive, Mail, MessageCircle, Send, Sparkles, Table2, Webhook, Workflow } from "lucide-react";
import { OVERVIEW_CARDS, TECH_STRIP } from "../data/content";
import { Reveal, SectionHeading, staggerChild, staggerParent } from "../lib/ui";

const ICONS = [Workflow, Sparkles, Brain, Bot, MessageCircle, Table2, HardDrive, Mail, Send, Globe, Webhook, Braces];

export function TechStrip() {
  return (
    <section aria-label="Tools and technologies used in the programme" className="relative border-b border-white/10 bg-ink py-7">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          {[...TECH_STRIP, ...TECH_STRIP].map((t, i) => {
            const Icon = ICONS[i % TECH_STRIP.length];
            const dup = i >= TECH_STRIP.length;
            return (
              <li key={i} aria-hidden={dup || undefined} className={"flex items-center gap-3 px-7 py-1 " + (dup ? "motion-reduce:hidden" : "")}>
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-blue-300">
                  <Icon size={16} />
                </span>
                <span className="whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.14em] text-slate-100">{t}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mx-auto mt-5 max-w-3xl px-5 text-center text-xs leading-relaxed text-slate-400">
        Tools taught in the programme. Product names belong to their respective owners — no partnership or endorsement is implied.
      </p>
    </section>
  );
}

export function Overview() {
  return (
    <section id="program" className="relative bg-soft py-24 text-ink sm:py-32">
      <div className="grid-bg-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading tone="light" label="Program overview" title="Build AI agents. Automate workflows. Launch an agency." />
          <Reveal delay={0.15}>
            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
              Alpha Auron Academy's AI Agents &amp; AI Agency programme is a practical, no-code-first pathway. Students learn to
              design, connect, automate, and deploy AI agents using n8n as the central platform — without needing Python or
              JavaScript for the core projects.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              The three packages create a progressive learning journey, beginning with AI fundamentals and continuing through
              advanced multi-agent systems, business automation, and AI agency development.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <a href="#curriculum" className="btn btn-light mt-8">
              See all 13 modules
            </a>
          </Reveal>
        </div>

        <motion.ol
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {OVERVIEW_CARDS.map((c, i) => (
            <motion.li
              key={c.no}
              variants={staggerChild}
              className={"group panel-light relative overflow-hidden rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1.5 " + (i % 2 ? "sm:translate-y-12 sm:hover:translate-y-10" : "")}
            >
              <span
                className="pointer-events-none absolute right-4 top-3 font-display text-[5.5rem] font-extrabold leading-none text-lav transition-colors duration-500 group-hover:text-indigo-200"
                aria-hidden="true"
              >
                {c.no}
              </span>
              <span className="mono-label relative text-electric">{c.no}</span>
              <h3 className="relative mt-10 font-display text-xl font-bold tracking-tight text-ink">{c.title}</h3>
              <p className="relative mt-3 text-[0.95rem] leading-relaxed text-slate-600">{c.body}</p>
              <span className="absolute inset-x-7 bottom-0 h-[3px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-electric to-ai transition-transform duration-500 group-hover:scale-x-100" />
            </motion.li>
          ))}
        </motion.ol>
      </div>
      <div className="h-12" aria-hidden="true" />
    </section>
  );
}
