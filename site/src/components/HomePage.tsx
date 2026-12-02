"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Profile, Project, Stat } from "@/lib/profile";
import { host } from "@/lib/profile";
import { site } from "@/data/site";
import { ArrowLink, Reveal, RoleChip, Section } from "@/components/ui";

export interface PathItem {
  years: string;
  title: string;
  org: string;
  note: string;
}

export interface CommunityItem {
  role: string;
  title: string;
  org: string;
  date: string;
}

export interface PostTeaser {
  slug: string;
  title: string;
  excerpt?: string;
  date: string;
}

const ease = [0.25, 0.4, 0.25, 1] as const;

function Door({ href, kicker, title, body }: { href: string; kicker: string; title: string; body: string }) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 md:p-7 min-h-[170px] hover:border-[#b4a0ff]/40 hover:bg-white/[0.04] transition-colors"
    >
      <div>
        <p className="eyebrow">{kicker}</p>
        <p className="mt-3 font-serif text-3xl text-white">{title}</p>
        <p className="mt-2 text-sm text-white/50 leading-relaxed max-w-xs">{body}</p>
      </div>
      <ArrowRight
        size={18}
        className="absolute right-6 top-6 text-white/30 group-hover:text-[#cbbcff] group-hover:translate-x-1 transition-all"
      />
    </Link>
  );
}

function StatBlock({ s, i }: { s: Stat; i: number }) {
  return (
    <Reveal delay={i * 0.06} className="border-t border-white/[0.08] pt-6">
      <p className="font-serif text-5xl md:text-6xl leading-none text-white">{s.value}</p>
      <p className="mt-3 text-sm text-white/50 leading-relaxed max-w-[16rem]">{s.label}</p>
    </Reveal>
  );
}

export default function HomePage({
  profile,
  products,
  path,
  community,
  post,
}: {
  profile: Profile | null;
  products: Project[];
  path: PathItem[];
  community: CommunityItem[];
  post: PostTeaser | null;
}) {
  const email = profile?.public_email ?? site.email;

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10">
      {/* ── Hero ── */}
      <section className="pt-20 md:pt-32 pb-20 md:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="eyebrow"
        >
          {profile?.location ?? "Minneapolis, MN"}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease }}
          className="mt-6 font-serif text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.92] tracking-[-0.02em] text-white"
        >
          Weldon <span className="italic text-white/80">Makori</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 max-w-2xl text-lg md:text-2xl leading-snug text-white/70"
        >
          {profile?.headline}
        </motion.p>
        {profile?.now && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 inline-flex items-center gap-2.5 text-sm text-white/50"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Now: {profile.now}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
          className="mt-12 grid sm:grid-cols-2 gap-3 md:gap-4 max-w-3xl"
        >
          <Door href="/resume" kicker="For work" title="The resume" body="Companies, roles and results — and a PDF you can download." />
          <Door href="/about" kicker="For everyone" title="The person" body="Where I'm from, what I care about and how I spend my time." />
        </motion.div>
      </section>

      {/* ── Proof ── */}
      {profile && profile.stats.length > 0 && (
        <section className="pb-24 md:pb-32">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {profile.stats.map((s, i) => (
              <StatBlock key={s.label} s={s} i={i} />
            ))}
          </div>
        </section>
      )}

      {/* ── Building ── */}
      {products.length > 0 && (
        <Section
          eyebrow="What I'm building"
          title={
            <>
              EVERJUST <span className="italic text-white/45">and its products</span>
            </>
          }
          aside={<ArrowLink href="/resume#experience">How it fits my career</ArrowLink>}
          className="pb-24 md:pb-32"
        >
          <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
            {products.map((p, i) => {
              const live = p.status === "live" && p.url;
              const body = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-3xl text-white">{p.name}</h3>
                    {live && (
                      <ArrowUpRight size={18} className="mt-1 shrink-0 text-white/25 group-hover:text-white/70 transition-colors" />
                    )}
                  </div>
                  <p className="mt-3 text-[15px] text-white/55 leading-relaxed">{p.summary}</p>
                  <p className={`mt-auto pt-6 font-mono text-xs ${live ? "text-[#cbbcff]/70" : "text-white/30"}`}>
                    {live ? host(p.url) : "currently offline"}
                  </p>
                </>
              );
              const cls = "group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 md:p-8 transition-colors";
              return (
                <Reveal key={p.id} delay={i * 0.05}>
                  {live ? (
                    <a href={p.url!} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-white/20 hover:bg-white/[0.035]`}>
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </Section>
      )}

      {/* ── Path ── */}
      {path.length > 0 && (
        <Section
          eyebrow="The path"
          title={
            <>
              From a squeegee <span className="italic text-white/45">to software</span>
            </>
          }
          aside={<ArrowLink href="/resume">Full resume</ArrowLink>}
          className="pb-24 md:pb-32"
        >
          <ol className="border-t border-white/[0.08]">
            {path.map((p, i) => (
              <Reveal key={`${p.org}-${p.years}`} delay={Math.min(i, 6) * 0.03}>
                <li className="grid grid-cols-[88px_1fr] md:grid-cols-[120px_1.1fr_1.4fr] gap-x-4 gap-y-1 border-b border-white/[0.06] py-5">
                  <span className="font-mono text-xs text-white/35 pt-1">{p.years}</span>
                  <div>
                    <p className="text-white">{p.org}</p>
                    <p className="text-sm text-white/45">{p.title}</p>
                  </div>
                  <p className="col-start-2 md:col-start-auto text-sm text-white/55 leading-relaxed">{p.note}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>
      )}

      {/* ── Community ── */}
      {community.length > 0 && (
        <Section
          eyebrow="In the community"
          title={
            <>
              Organizing, speaking, <span className="italic text-white/45">building in public</span>
            </>
          }
          aside={<ArrowLink href="/about">More about me</ArrowLink>}
          className="pb-24 md:pb-32"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {community.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.04}>
                <div className="h-full rounded-2xl border border-white/[0.07] p-6">
                  <div className="flex items-center justify-between gap-3">
                    <RoleChip role={c.role} />
                    <span className="font-mono text-xs text-white/30">{c.date}</span>
                  </div>
                  <p className="mt-4 text-white">{c.title}</p>
                  <p className="mt-1 text-sm text-white/45">{c.org}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* ── Writing + contact ── */}
      <section className="pb-28 md:pb-40 grid lg:grid-cols-2 gap-12 lg:gap-16">
        {post && (
          <Reveal>
            <p className="eyebrow">Latest writing</p>
            <Link href={`/blog/${post.slug}`} className="group mt-6 block">
              <p className="font-mono text-xs text-white/35">{post.date}</p>
              <p className="mt-2 font-serif text-3xl text-white group-hover:text-[#e4dcff] transition-colors">{post.title}</p>
              {post.excerpt && <p className="mt-3 text-white/55 leading-relaxed">{post.excerpt}</p>}
            </Link>
            <ArrowLink href="/blog" className="mt-6">
              All writing
            </ArrowLink>
          </Reveal>
        )}
        <Reveal delay={0.08}>
          <p className="eyebrow">Say hello</p>
          <p className="mt-6 font-serif text-4xl md:text-5xl leading-[1.05] text-white">
            Building something, hiring, <span className="italic text-white/50">or just curious?</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#050505] hover:bg-[#e4dcff] transition-colors"
            >
              {email}
            </a>
            <ArrowLink href={profile?.links.linkedin ?? "https://www.linkedin.com/in/weldonmakori/"}>LinkedIn</ArrowLink>
            <ArrowLink href="/call">Video call</ArrowLink>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
