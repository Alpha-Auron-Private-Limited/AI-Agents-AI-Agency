import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { COMPARISON, PACKAGES } from "../data/content";
import { cx, Reveal, SectionHeading, useEnrol } from "../lib/ui";

function Cell({ v }: { v: string }) {
  if (v === "✓")
    return (
      <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-electric to-ai text-white">
        <Check size={14} strokeWidth={3} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    );
  if (v === "—")
    return (
      <span className="inline-grid h-7 w-7 place-items-center text-slate-400">
        <Minus size={16} aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className="inline-block rounded-full border border-white/25 bg-white/5 px-3 py-1 text-xs font-semibold text-white">{v}</span>;
}

const SHORT = ["Starter", "Professional", "Agency Mastery"];

export default function Comparison() {
  const [col, setCol] = useState(2);
  const [hover, setHover] = useState<number | null>(null);
  const { choose } = useEnrol();
  const hi = hover ?? col;

  return (
    <section id="compare" className="relative overflow-hidden bg-navy py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-40 -top-20 h-[30rem] w-[30rem] rounded-full bg-ai/20 blur-[140px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="Package comparison" title="Compare the three levels, line by line." />

        {/* mobile: one package at a time */}
        <div className="mt-10 md:hidden">
          <div role="group" aria-label="Choose a package to view" className="grid grid-cols-3 gap-1 rounded-2xl border border-white/15 bg-white/5 p-1">
            {SHORT.map((s, i) => (
              <button
                key={s}
                type="button"
                aria-pressed={col === i}
                onClick={() => setCol(i)}
                className={cx("relative min-h-12 rounded-xl px-1 text-[0.74rem] font-semibold leading-tight", col === i ? "text-white" : "text-slate-300")}
              >
                {col === i && (
                  <motion.span layoutId="cmp-pill" className="absolute inset-0 rounded-xl bg-gradient-to-r from-electric to-ai" transition={{ type: "spring", stiffness: 340, damping: 30 }} />
                )}
                <span className="relative">{s}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-ink/60">
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <p className="font-display text-base font-bold uppercase text-white">{PACKAGES[col].name}</p>
              <p className="font-display text-xl font-extrabold text-white">₹{PACKAGES[col].price}</p>
            </div>
            <dl>
              {COMPARISON.map((r) => (
                <div key={r.feature} className="flex items-center justify-between gap-4 border-b border-white/[0.07] px-5 py-3.5 last:border-b-0">
                  <dt className="text-sm text-slate-200">{r.feature}</dt>
                  <dd className="flex-none">
                    <Cell v={r.values[col]} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="p-5">
              <button type="button" onClick={() => choose(PACKAGES[col].id)} className="btn btn-primary w-full">
                {PACKAGES[col].cta}
              </button>
            </div>
          </div>
        </div>

        {/* desktop table */}
        <Reveal className="mt-12 hidden md:block">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-ink/60 backdrop-blur-md" onPointerLeave={() => setHover(null)}>
            <table className="w-full table-fixed border-collapse text-left">
              <caption className="sr-only">Feature comparison of the Starter, Professional and Agency Mastery packages</caption>
              <colgroup>
                <col className="w-[34%]" />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col" className="mono-label p-6 align-bottom text-slate-400">
                    Feature
                  </th>
                  {PACKAGES.map((p, i) => (
                    <th
                      key={p.id}
                      scope="col"
                      onPointerEnter={() => setHover(i)}
                      onClick={() => setCol(i)}
                      className={cx("p-6 text-center align-bottom transition-colors duration-300", hi === i && "bg-gradient-to-b from-ai/30 to-electric/10")}
                    >
                      <span className="mono-label block text-blue-300">Package {p.no}</span>
                      <span className="mt-2 block font-display text-base font-bold uppercase text-white">{SHORT[i]}</span>
                      <span className="mt-1 block font-display text-2xl font-extrabold text-white">₹{p.price}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((r) => (
                  <tr key={r.feature} className="border-t border-white/[0.08]">
                    <th scope="row" className="px-6 py-4 text-[0.95rem] font-medium text-slate-100">
                      {r.feature}
                    </th>
                    {r.values.map((v, i) => (
                      <td
                        key={i}
                        onPointerEnter={() => setHover(i)}
                        className={cx("px-4 py-4 text-center transition-colors duration-300", hi === i && "bg-electric/10")}
                      >
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-white/[0.08]">
                  <td className="p-6" />
                  {PACKAGES.map((p, i) => (
                    <td key={p.id} onPointerEnter={() => setHover(i)} className={cx("p-5 text-center transition-colors duration-300", hi === i && "bg-electric/10")}>
                      <button type="button" onClick={() => choose(p.id)} className={cx("btn w-full !px-3", hi === i ? "btn-primary" : "btn-ghost")}>
                        Choose
                        <span className="sr-only"> {p.name}</span>
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
