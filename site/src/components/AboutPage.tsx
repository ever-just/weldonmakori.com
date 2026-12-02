"use client";

import { motion } from "framer-motion";
import type { Entry, Profile } from "@/lib/profile";
import { paragraphs } from "@/lib/profile";
import { shortOrg } from "@/lib/logos";
import { site } from "@/data/site";
import { ArrowLink, Reveal, RoleChip, Section } from "@/components/ui";

export interface Interest {
  id: number;
  label: string; // category label, e.g. "Sports & Fitness"
  title: string;
  summary: string | null;
}

const ease = [0.25, 0.4, 0.25, 1] as const;

export default function AboutPage({
  profile,
  milestones,
  interests,
  community,
}: {
  profile: Profile | null;
  milestones: Entry[];
  interests: Interest[];
  community: Entry[];
}) {
  const story = paragraphs(profile?.bio_long);
  const email = profile?.public_email ?? site.email;
  const byYear = milestones.reduce<[string, Entry[]][]>((acc, m) => {
    const y = m.start_date?.slice(0, 4) ?? "";
    const last = acc[acc.length - 1];
    if (last && last[0] === y) last[1].push(m);
    else acc.push([y, [m]]);
    return acc;
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10">
      {/* ── Story ── */}
      <section className="pt-20 md:pt-32 pb-20 md:pb-28 grid lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-20">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="eyebrow">
            About
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mt-6 font-serif text-6xl md:text-8xl leading-[0.92] tracking-[-0.02em] text-white"
          >
            Hi, I&apos;m <span className="italic text-white/80">Weldon.</span>
          </motion.h1>

          {profile && profile.facts.length > 0 && (
            <motion.dl
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease }}
              className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.08] pt-8"
            >
              {profile.facts.map((f) => (
                <div key={f.label}>
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="mt-1.5 text-white/85">{f.value}</dd>
                </div>
              ))}
            </motion.dl>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="space-y-6 text-lg md:text-xl leading-relaxed text-white/70 lg:pt-12"
        >
          {story.map((para, i) => (
            <p key={i} className={i === 0 ? "text-white/85" : undefined}>
              {para}
            </p>
          ))}
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-base">
            <ArrowLink href="/resume">The professional version</ArrowLink>
            <ArrowLink href={`mailto:${email}`}>Say hello</ArrowLink>
          </div>
        </motion.div>
      </section>

      {/* ── Timeline ── */}
      {byYear.length > 0 && (
        <Section
          eyebrow="Timeline"
          title={
            <>
              Moments <span className="italic text-white/45">that shaped the work</span>
            </>
          }
          className="pb-24 md:pb-32"
        >
          <ol className="border-t border-white/[0.08]">
            {byYear.map(([year, items], i) => (
              <Reveal key={year} delay={Math.min(i, 6) * 0.03}>
                <li className="grid grid-cols-[72px_1fr] md:grid-cols-[160px_1fr] gap-6 border-b border-white/[0.06] py-6">
                  <span className="font-serif text-3xl md:text-4xl leading-none text-white/40">{year}</span>
                  <div className="space-y-4">
                    {items.map((m) => (
                      <div key={m.id}>
                        <p className="text-white">{m.title}</p>
                        {m.summary && <p className="mt-0.5 text-[15px] text-white/50 leading-relaxed">{m.summary}</p>}
                      </div>
                    ))}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>
      )}

      {/* ── Outside of work ── */}
      {interests.length > 0 && (
        <Section
          eyebrow="Outside of work"
          title={
            <>
              What I do <span className="italic text-white/45">when I&apos;m not building</span>
            </>
          }
          className="pb-24 md:pb-32"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {interests.map((it, i) => (
              <Reveal key={it.id} delay={Math.min(i, 6) * 0.04}>
                <div className="h-full rounded-2xl border border-white/[0.07] bg-white/[0.015] p-6 md:p-7">
                  <p className="eyebrow">{it.label}</p>
                  <p className="mt-3 font-serif text-[28px] leading-tight text-white">{it.title}</p>
                  {it.summary && <p className="mt-2 text-[15px] leading-relaxed text-white/55">{it.summary}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* ── Community ── */}
      {community.length > 0 && (
        <Section
          eyebrow="Community"
          title={
            <>
              Showing up <span className="italic text-white/45">for the Twin Cities</span>
            </>
          }
          className="pb-28 md:pb-40"
        >
          <ul className="grid md:grid-cols-2 gap-x-12 border-t border-white/[0.08]">
            {community.map((e) => (
              <Reveal key={e.id}>
                <li className="flex items-start justify-between gap-4 border-b border-white/[0.06] py-5">
                  <div>
                    <p className="text-white">{e.title}</p>
                    <p className="mt-0.5 text-sm text-white/45">
                      {shortOrg(e.organization)} · {e.start_date?.slice(0, 4)}
                    </p>
                    {e.summary && <p className="mt-2 text-sm leading-relaxed text-white/55">{e.summary}</p>}
                  </div>
                  {e.role && <RoleChip role={e.role} />}
                </li>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}
