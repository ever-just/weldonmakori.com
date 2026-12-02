"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import type { Category, Entry } from "@/lib/profile";
import { formatPeriod } from "@/lib/profile";
import { shortOrg } from "@/lib/logos";

export interface AboutGroup {
  category: Category;
  entries: Entry[];
}

function EntryCard({ e, label }: { e: Entry; label?: string }) {
  const body = e.summary ?? e.highlights[0];
  const period = formatPeriod(e);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-6 h-full flex flex-col"
    >
      <div className="flex items-center justify-between gap-3 text-[11px] tracking-[0.2em] uppercase">
        {label && <span className="text-purple-300/50">{label}</span>}
        {period && <span className="text-white/25 font-mono normal-case tracking-normal">{period}</span>}
      </div>
      <h3 className="text-white text-base font-medium mt-3">{e.title}</h3>
      {e.organization && <p className="text-sm text-white/35 mt-1">{shortOrg(e.organization)}</p>}
      {body && <p className="text-sm text-white/45 mt-3 leading-relaxed">{body}</p>}
      {e.url && (
        <a
          href={e.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-4 inline-flex items-center gap-1 text-xs text-white/35 hover:text-white/70 transition-colors"
        >
          Link <ArrowUpRight size={12} />
        </a>
      )}
    </motion.div>
  );
}

export default function AboutPage({
  groups,
  milestones,
}: {
  groups: AboutGroup[];
  milestones: Entry[];
}) {
  const [active, setActive] = useState<string>("all");
  const tabs = useMemo(
    () => [{ key: "all", label: "Everything" }, ...groups.map((g) => ({ key: g.category.key, label: g.category.label }))],
    [groups],
  );
  const shown = active === "all" ? groups : groups.filter((g) => g.category.key === active);

  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-24 md:pt-36 pb-16 md:pb-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-6">About</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.95] text-white">
            Beyond the
            <br />
            <span className="text-white/20">resume</span>
          </h1>
          <p className="mt-8 text-white/50 max-w-xl leading-relaxed">
            Born in Nairobi, raised in Minnesota. Runner, builder, community organizer —
            the people, places and moments that shaped the work.
          </p>
          <Link
            href="/resume"
            className="group mt-8 inline-flex items-center gap-2 text-sm text-white/50 border-b border-white/10 pb-1 hover:border-white/30 hover:text-white/80 transition-colors"
          >
            Looking for the professional side? See the resume
            <ArrowUpRight size={14} className="opacity-30 group-hover:opacity-70 transition-opacity" />
          </Link>
        </motion.div>
      </section>

      {/* Timeline */}
      {milestones.length > 0 && (
        <>
          <div className="hr-fade" />
          <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 sm:py-20 md:py-28">
            <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-10 sm:mb-16">Timeline</p>
            <ol className="relative border-l border-white/[0.08] ml-2 space-y-8">
              {milestones.map((m, i) => (
                <motion.li
                  key={m.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.04 }}
                  className="pl-8 relative"
                >
                  <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-purple-400/50 ring-4 ring-[#050505]" />
                  <p className="text-xs text-white/25 font-mono">{m.start_date?.slice(0, 4)}</p>
                  <p className="text-white/80 text-sm md:text-base mt-1">{m.title}</p>
                  {m.summary && <p className="text-sm text-white/35 mt-1 max-w-2xl leading-relaxed">{m.summary}</p>}
                </motion.li>
              ))}
            </ol>
          </section>
        </>
      )}

      <div className="hr-fade" />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 sm:py-20 md:py-28">
        <div role="tablist" aria-label="About categories" className="flex flex-wrap gap-2 mb-12">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={active === t.key}
              onClick={() => setActive(t.key)}
              className={`text-xs tracking-wide rounded-full px-3.5 py-1.5 border transition-colors ${
                active === t.key
                  ? "text-white border-white/40 bg-white/[0.06]"
                  : "text-white/40 border-white/10 hover:text-white/75 hover:border-white/25"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="space-y-16">
          {shown.map((g) => (
            <div key={g.category.key}>
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white mb-6">{g.category.label}</h2>
              <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <AnimatePresence mode="popLayout">
                  {g.entries.map((e) => (
                    <EntryCard key={e.id} e={e} label={e.role && e.role !== "attendee" ? e.role : undefined} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
