"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/** Fade-and-rise on scroll. Keeps motion subtle and consistent across pages. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Section wrapper with an eyebrow label and optional serif title. */
export function Section({
  id,
  eyebrow,
  title,
  aside,
  children,
  className = "",
}: {
  id?: string;
  eyebrow: string;
  title?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <Reveal className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          {title && (
            <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight text-white">{title}</h2>
          )}
        </div>
        {aside}
      </Reveal>
      {children}
    </section>
  );
}

/** Small text link with an arrow; internal routes use next/link. */
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const cls = `group inline-flex items-center gap-1.5 text-sm text-white/55 hover:text-white transition-colors ${className}`;
  const icon = (
    <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
  );
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls}>
        {children}
        {icon}
      </Link>
    );
  }
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls}>
      {children}
      {icon}
    </a>
  );
}

/** Role chip for events: organizer / speaker / host … */
export function RoleChip({ role }: { role: string }) {
  return (
    <span className="role-chip inline-flex items-center rounded-full border border-[#b4a0ff]/25 bg-[#b4a0ff]/[0.06] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#cbbcff]">
      {role}
    </span>
  );
}
