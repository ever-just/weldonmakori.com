"use client";

import { Download, Mail } from "lucide-react";
import type { Entry, Profile, Skill } from "@/lib/profile";
import { formatPeriod, formatYears, host } from "@/lib/profile";
import { shortOrg } from "@/lib/logos";
import { site } from "@/data/site";
import { ArrowLink, Reveal, RoleChip } from "@/components/ui";

export interface ResumeData {
  profile: Profile | null;
  experience: Entry[]; // featured roles + companies, newest first
  products: Entry[]; // EVERJUST products, nested under EVERJUST
  earlier: Entry[]; // compact list
  education: Entry[];
  credentials: Entry[];
  leadership: Entry[];
  speaking: Entry[];
  skills: Skill[];
}

const SECTIONS = [
  ["experience", "Experience"],
  ["leadership", "Leadership"],
  ["education", "Education"],
  ["skills", "Skills"],
] as const;

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 eyebrow mb-8 pb-3 border-b border-white/[0.08]">
      {children}
    </h2>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="bullets mt-4 space-y-2">
      {items.map((h) => (
        <li key={h} className="relative pl-5 text-[15px] leading-relaxed text-white/70">
          <span className="bullet-mark absolute left-0 top-[0.7em] h-px w-2.5 bg-[#b4a0ff]/70" />
          {h}
        </li>
      ))}
    </ul>
  );
}

function Role({ e, products }: { e: Entry; products: Entry[] }) {
  const org = shortOrg(e.organization);
  return (
    <article className="py-8 first:pt-0 border-b border-white/[0.06] last:border-0">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
        <div>
          <h3 className="font-serif text-[28px] leading-tight text-white">
            {e.url ? (
              <a href={e.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#e4dcff] transition-colors">
                {org}
              </a>
            ) : (
              org
            )}
          </h3>
          <p className="mt-1 text-white/80">
            {e.title}
            {e.role && <span className="text-white/45"> · {e.role}</span>}
          </p>
        </div>
        <p className="font-mono text-xs text-white/40 shrink-0">
          {formatPeriod(e)}
          {e.location && <span className="hidden sm:inline"> · {e.location}</span>}
        </p>
      </div>
      {e.summary && <p className="mt-3 text-[15px] leading-relaxed text-white/55 max-w-2xl">{e.summary}</p>}
      <Bullets items={e.highlights} />
      {products.length > 0 && (
        <p className="print-only">
          Products:{" "}
          {products.map((p) => `${p.title}${p.url ? ` (${host(p.url)})` : ""}`).join(" · ")}
        </p>
      )}
      {products.length > 0 && (
        <div className="no-print mt-6 grid sm:grid-cols-3 gap-3">
          {products.map((p) => (
            <a
              key={p.id}
              href={p.url ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/[0.08] p-4 hover:border-white/20 transition-colors"
            >
              <p className="text-white">{p.title}</p>
              <p className="mt-1 text-[13px] leading-snug text-white/50">{p.summary}</p>
              <p className={`mt-3 font-mono text-[11px] ${p.url ? "text-[#cbbcff]/70" : "text-white/30"}`}>
                {p.url ? host(p.url) : "currently offline"}
              </p>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function Compact({ e }: { e: Entry }) {
  return (
    <li className="grid sm:grid-cols-[1fr_auto] gap-x-6 gap-y-0.5 py-3 border-b border-white/[0.05] last:border-0">
      <p className="text-white/85">
        {shortOrg(e.organization)} <span className="text-white/45">· {e.title}</span>
      </p>
      <p className="font-mono text-xs text-white/35 sm:text-right sm:pt-1">{formatYears(e)}</p>
      {e.summary && <p className="no-print sm:col-span-2 text-sm text-white/45 leading-relaxed">{e.summary}</p>}
    </li>
  );
}

export default function ResumePage({ data }: { data: ResumeData }) {
  const p = data.profile;
  const email = p?.public_email ?? site.email;
  const skillGroups = data.skills.reduce<Record<string, Skill[]>>((acc, s) => {
    (acc[s.skill_group] ??= []).push(s);
    return acc;
  }, {});
  const everjust = (e: Entry) => /^everjust$/i.test(shortOrg(e.organization));

  return (
    <div className="resume-print max-w-6xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-28">
      <div className="lg:grid lg:grid-cols-[200px_1fr] lg:gap-16">
        {/* Sticky side nav */}
        <aside className="no-print hidden lg:block">
          <div className="sticky top-28 space-y-8">
            <nav aria-label="Resume sections" className="flex flex-col gap-2.5">
              {SECTIONS.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="text-sm text-white/45 hover:text-white transition-colors">
                  {label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#050505] hover:bg-[#e4dcff] transition-colors"
              >
                <Download size={14} /> Download PDF
              </button>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 hover:border-white/35 hover:text-white transition-colors"
              >
                <Mail size={14} /> Email me
              </a>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          {/* Header */}
          <header className="pb-12 md:pb-16">
            <p className="eyebrow no-print">Resume</p>
            <h1 className="mt-4 font-serif text-6xl md:text-7xl leading-[0.95] tracking-[-0.01em] text-white">
              {p?.full_name ?? "Weldon Makori"}
            </h1>
            <p className="mt-5 max-w-2xl text-lg md:text-xl leading-snug text-white/70">{p?.bio_short}</p>
            <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/50">
              <span>{p?.location}</span>
              <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
              {p?.links.linkedin && (
                <a href={p.links.linkedin} className="hover:text-white">linkedin.com/in/weldonmakori</a>
              )}
              {p?.links.github && <a href={p.links.github} className="hover:text-white">github.com/ever-just</a>}
              <span className="print-only">weldon.lol</span>
            </p>
            <div className="no-print lg:hidden mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#050505]"
              >
                <Download size={14} /> Download PDF
              </button>
              <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/75">
                <Mail size={14} /> Email me
              </a>
            </div>
          </header>

          {/* Impact */}
          {p && p.stats.length > 0 && (
            <div className="no-print mb-16 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 border-y border-white/[0.08] py-8">
              {p.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-4xl leading-none text-white">{s.value}</p>
                  <p className="mt-2 text-[13px] leading-snug text-white/50">{s.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Experience */}
          <section className="mb-16">
            <H2 id="experience">Experience</H2>
            {data.experience.map((e) => (
              <Reveal key={e.id}>
                <Role e={e} products={everjust(e) ? data.products : []} />
              </Reveal>
            ))}
            {data.earlier.length > 0 && (
              <Reveal className="mt-10">
                <h3 className="text-sm font-medium text-white/60 mb-2">Earlier</h3>
                <ul>
                  {data.earlier.map((e) => (
                    <Compact key={e.id} e={e} />
                  ))}
                </ul>
              </Reveal>
            )}
          </section>

          {/* Leadership & speaking */}
          <section className="mb-16">
            <H2 id="leadership">Leadership & Community</H2>
            <div className="space-y-8">
              {data.leadership.map((e) => (
                <Reveal key={e.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                    <p className="text-white">
                      {shortOrg(e.organization)} <span className="text-white/50">· {e.title}</span>
                    </p>
                    <p className="font-mono text-xs text-white/35 shrink-0">{formatYears(e)}</p>
                  </div>
                  {e.summary && <p className="mt-1.5 text-[15px] leading-relaxed text-white/55 max-w-2xl">{e.summary}</p>}
                  <Bullets items={e.highlights} />
                </Reveal>
              ))}
            </div>
            {data.speaking.length > 0 && (
              <Reveal className="mt-12">
                <h3 className="text-sm font-medium text-white/60 mb-4">Speaking & organizing</h3>
                <ul className="grid md:grid-cols-2 gap-x-10">
                  {data.speaking.map((e) => (
                    <li key={e.id} className="flex items-start gap-3 py-3 border-b border-white/[0.05]">
                      <span className="pt-0.5 shrink-0">
                        <RoleChip role={e.role ?? "event"} />
                      </span>
                      <span>
                        <span className="text-white/85">{e.title}</span>
                        <span className="block text-sm text-white/45">
                          {shortOrg(e.organization)} · {e.start_date?.slice(0, 4)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </section>

          {/* Education */}
          <section className="mb-16">
            <H2 id="education">Education & Credentials</H2>
            {data.education.map((e) => (
              <Reveal key={e.id}>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                  <div>
                    <p className="font-serif text-[28px] leading-tight text-white">{e.title}</p>
                    <p className="mt-1 text-white/60">{shortOrg(e.organization)}</p>
                  </div>
                  <p className="font-mono text-xs text-white/40 shrink-0">{formatYears(e)}</p>
                </div>
                {e.summary && <p className="mt-2 text-[15px] text-white/55">{e.summary}</p>}
                <ArrowLink href="/education" className="no-print mt-3">
                  Coursework
                </ArrowLink>
              </Reveal>
            ))}
            {data.credentials.length > 0 && (
              <Reveal className="mt-10">
                <h3 className="text-sm font-medium text-white/60 mb-2">Certifications & licenses</h3>
                <ul className="print-creds">
                  {data.credentials.map((e) => (
                    <li key={e.id} className="grid sm:grid-cols-[1fr_auto] gap-x-6 py-3 border-b border-white/[0.05] last:border-0">
                      <p className="text-white/85">
                        {e.title} <span className="text-white/45">· {shortOrg(e.organization)}</span>
                      </p>
                      <p className="font-mono text-xs text-white/35 sm:pt-1">{e.start_date?.slice(0, 4)}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </section>

          {/* Skills */}
          <section>
            <H2 id="skills">Skills</H2>
            <div className="print-skills grid sm:grid-cols-2 gap-x-12 gap-y-8">
              {Object.entries(skillGroups).map(([group, items]) => (
                <Reveal key={group}>
                  <h3 className="text-sm font-medium text-white/60 mb-3">{group}</h3>
                  <p className="text-[15px] leading-relaxed">
                    {items.map((s, i) => (
                      <span key={s.id} className={s.level === "expert" ? "text-white" : s.level === "familiar" ? "text-white/45" : "text-white/70"}>
                        {s.name}
                        {i < items.length - 1 && <span className="text-white/20"> · </span>}
                      </span>
                    ))}
                  </p>
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
