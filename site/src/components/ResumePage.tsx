"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mic, Trophy, Users, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Entry, Project, Skill } from "@/lib/profile";
import { formatPeriod } from "@/lib/profile";
import { logoFor, shortOrg } from "@/lib/logos";
import { site } from "@/data/site";

export interface ResumeData {
  work: Entry[];
  ventures: Entry[];
  education: Entry[];
  credentials: Entry[];
  leadership: Entry[];
  events: Entry[];
  skills: Skill[];
  projects: Project[];
}

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, delay: Math.min(i, 8) * 0.03 },
});

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-10 sm:mb-16">{children}</p>;
}

function Section({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <>
      <div className="hr-fade" />
      <section id={id} className="max-w-7xl mx-auto px-6 md:px-10 py-16 sm:py-20 md:py-28 scroll-mt-20">
        <SectionLabel>{label}</SectionLabel>
        {children}
      </section>
    </>
  );
}

/** Logo/role/period on the left, highlights on the right — used for work and ventures. */
function RoleRow({ e, i }: { e: Entry; i: number }) {
  const org = shortOrg(e.organization);
  const logo = logoFor(org);
  const points = e.highlights.length > 0 ? e.highlights : e.summary ? [e.summary] : [];
  return (
    <motion.div
      {...fade(i)}
      className="group py-8 border-b border-white/[0.04] hover:border-white/[0.08] transition-colors"
    >
      <div className="grid md:grid-cols-[auto_1fr_2fr] gap-3 sm:gap-4 md:gap-8 items-start">
        <div className="hidden md:flex w-12 h-12 rounded-lg bg-white/[0.03] items-center justify-center shrink-0 overflow-hidden">
          {logo ? (
            <Image src={logo} alt={`${org} logo`} width={32} height={32} className="w-8 h-8 object-contain" />
          ) : (
            <span className="text-white/30 text-sm font-medium">{org.slice(0, 1)}</span>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-white font-medium text-base md:text-lg">{org}</h3>
            {e.url && (
              <a
                href={e.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${org} website`}
                className="text-white/20 hover:text-white/50 transition-colors"
              >
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
          <p className="text-sm text-white/40 mt-1">{e.title}</p>
          <p className="text-xs text-white/20 font-mono mt-1">{formatPeriod(e)}</p>
        </div>
        {points.length > 0 && (
          <ul className="space-y-2 md:pt-1">
            {points.map((h, j) => (
              <li key={j} className="text-sm text-white/50 leading-relaxed">
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

/** Compact two-column item: title + org on the left, period on the right. */
function ListRow({ e, i, showSummary = false }: { e: Entry; i: number; showSummary?: boolean }) {
  return (
    <motion.div {...fade(i)} className="py-5 border-b border-white/[0.04]">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
        <div>
          <h3 className="text-white/90 text-sm md:text-base font-medium">{e.title}</h3>
          {e.organization && <p className="text-sm text-white/40 mt-0.5">{shortOrg(e.organization)}</p>}
        </div>
        <p className="text-xs text-white/25 font-mono shrink-0">{formatPeriod(e)}</p>
      </div>
      {showSummary && (e.highlights[0] ?? e.summary) && (
        <p className="text-sm text-white/40 mt-2 leading-relaxed max-w-3xl">{e.highlights[0] ?? e.summary}</p>
      )}
    </motion.div>
  );
}

const ROLE_ICON = { organizer: Users, speaker: Mic, winner: Trophy, finalist: Trophy } as const;

export default function ResumePage({ data }: { data: ResumeData }) {
  const skillGroups = data.skills.reduce<Record<string, Skill[]>>((acc, s) => {
    (acc[s.skill_group] ??= []).push(s);
    return acc;
  }, {});
  const spotlight = data.events.filter((e) => e.role && e.role !== "attendee");
  const attended = data.events.filter((e) => !e.role || e.role === "attendee");

  const nav = [
    ["experience", "Experience", data.work.length],
    ["ventures", "Ventures", data.ventures.length],
    ["education", "Education", data.education.length + data.credentials.length],
    ["leadership", "Leadership", data.leadership.length],
    ["events", "Events & Talks", data.events.length],
    ["skills", "Skills", data.skills.length],
    ["projects", "Projects", data.projects.length],
  ].filter(([, , n]) => (n as number) > 0) as [string, string, number][];

  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-24 md:pt-36 pb-16 md:pb-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-[11px] tracking-[0.3em] uppercase text-white/30 mb-6">Resume</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.95] text-white">
            Professional
            <br />
            <span className="text-white/20">Experience</span>
          </h1>
          <p className="mt-8 text-white/50 max-w-lg leading-relaxed">
            A decade of sales leadership, entrepreneurship, and building companies — from
            high-performing sales roles to co-founding an AI studio and founding EVERJUST.
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 text-sm text-white border-b border-white/20 pb-1 hover:border-white/60 transition-colors"
            >
              Get in touch
              <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="https://www.linkedin.com/in/weldonmakori/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-white/50 border-b border-white/10 pb-1 hover:border-white/30 hover:text-white/80 transition-colors"
            >
              LinkedIn
              <ArrowUpRight size={14} className="opacity-30 group-hover:opacity-70 transition-opacity" />
            </a>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm text-white/50 border-b border-white/10 pb-1 hover:border-white/30 hover:text-white/80 transition-colors"
            >
              About me
              <ArrowUpRight size={14} className="opacity-30 group-hover:opacity-70 transition-opacity" />
            </Link>
          </div>
          <nav aria-label="Resume sections" className="mt-12 flex flex-wrap gap-2">
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-xs tracking-wide text-white/40 border border-white/10 rounded-full px-3 py-1.5 hover:text-white/80 hover:border-white/25 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </motion.div>
      </section>

      {data.work.length > 0 && (
        <Section id="experience" label="Experience">
          {data.work.map((e, i) => (
            <RoleRow key={e.id} e={e} i={i} />
          ))}
        </Section>
      )}

      {data.ventures.length > 0 && (
        <Section id="ventures" label="Ventures & Companies">
          {data.ventures.map((e, i) => (
            <RoleRow key={e.id} e={e} i={i} />
          ))}
        </Section>
      )}

      {data.education.length + data.credentials.length > 0 && (
        <Section id="education" label="Education & Credentials">
          <div className="grid md:grid-cols-2 gap-x-16">
            <div>
              <h3 className="text-sm font-medium text-white/60 mb-2">Education</h3>
              {data.education.map((e, i) => (
                <ListRow key={e.id} e={e} i={i} />
              ))}
              <Link
                href="/education"
                className="group mt-6 inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors"
              >
                Coursework
                <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="mt-12 md:mt-0">
              <h3 className="text-sm font-medium text-white/60 mb-2">Certifications & Licenses</h3>
              {data.credentials.map((e, i) => (
                <ListRow key={e.id} e={e} i={i} />
              ))}
            </div>
          </div>
        </Section>
      )}

      {data.leadership.length > 0 && (
        <Section id="leadership" label="Leadership & Community">
          {data.leadership.map((e, i) => (
            <ListRow key={e.id} e={e} i={i} showSummary />
          ))}
        </Section>
      )}

      {data.events.length > 0 && (
        <Section id="events" label="Events, Hackathons & Talks">
          {spotlight.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-12">
              {spotlight.map((e, i) => {
                const Icon = ROLE_ICON[e.role as keyof typeof ROLE_ICON] ?? Wrench;
                return (
                  <motion.div key={e.id} {...fade(i)} className="glass-card p-6 h-full">
                    <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-purple-300/60">
                      <Icon size={12} />
                      {e.role}
                    </div>
                    <h3 className="text-white text-base font-medium mt-3">{e.title}</h3>
                    <p className="text-sm text-white/35 mt-1">{shortOrg(e.organization)}</p>
                    <p className="text-xs text-white/20 font-mono mt-3">{formatPeriod(e)}</p>
                  </motion.div>
                );
              })}
            </div>
          )}
          {attended.length > 0 && (
            <>
              <h3 className="text-sm font-medium text-white/60 mb-2">Also attended</h3>
              <div className="grid md:grid-cols-2 gap-x-16">
                {attended.map((e, i) => (
                  <ListRow key={e.id} e={e} i={i} />
                ))}
              </div>
            </>
          )}
        </Section>
      )}

      {data.skills.length > 0 && (
        <Section id="skills" label="Skills & Tools">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
            {Object.entries(skillGroups).map(([group, items], i) => (
              <motion.div key={group} {...fade(i)}>
                <h3 className="text-sm font-medium text-white/60 mb-4">{group.replace("Business/domain skills", "Business")}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {items.map((s) => (
                    <span
                      key={s.id}
                      title={[s.level, s.years].filter(Boolean).join(" · ")}
                      className={`text-sm transition-colors hover:text-white/70 ${
                        s.level === "expert" ? "text-white/60" : s.level === "proficient" ? "text-white/40" : "text-white/25"
                      }`}
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      {data.projects.length > 0 && (
        <Section id="projects" label="Projects">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {data.projects.map((p, i) => {
              const Wrapper = p.url ? "a" : "div";
              const props = p.url ? { href: p.url, target: "_blank" as const, rel: "noopener noreferrer" } : {};
              return (
                <motion.div key={p.id} {...fade(i)}>
                  <Wrapper {...props} className="glass-card p-6 block group h-full">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-white text-base font-medium">{p.name}</h3>
                      {p.url && <ArrowUpRight size={14} className="text-white/15 group-hover:text-white/40 mt-1 shrink-0" />}
                    </div>
                    {p.summary && <p className="text-white/35 text-sm mt-2 leading-relaxed line-clamp-3">{p.summary}</p>}
                    {p.stack.length > 0 && (
                      <p className="text-xs text-white/20 font-mono mt-4 line-clamp-2">{p.stack.join(" · ")}</p>
                    )}
                  </Wrapper>
                </motion.div>
              );
            })}
          </div>
        </Section>
      )}

      <div className="hr-fade" />

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-28 md:py-40">
        <motion.div {...fade()}>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white">Interested?</h2>
          <div className="mt-8 flex flex-wrap gap-6">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 text-sm text-white border-b border-white/20 pb-1 hover:border-white/60 transition-colors"
            >
              {site.email}
              <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="https://www.linkedin.com/in/weldonmakori/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-white/50 border-b border-white/10 pb-1 hover:border-white/30 hover:text-white/80 transition-colors"
            >
              LinkedIn
              <ArrowUpRight size={14} className="opacity-30 group-hover:opacity-70 transition-opacity" />
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
}
