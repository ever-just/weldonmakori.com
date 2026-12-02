import type { Metadata } from "next";
import ResumePage from "@/components/ResumePage";
import { ACTIVE_ROLES, byCategory, getProfileData } from "@/lib/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/resume" },
  title: "Resume",
  description:
    "Weldon Makori's resume — founder of EVERJUST, co-founder and COO of Custom AI Studio, and a top seller at Tesla and Sleep Number.",
};

export default async function Resume() {
  const { profile, entries, skills } = await getProfileData();
  const roles = byCategory(entries, "work", "venture").filter((e) => !e.tags.includes("product"));
  const newestFirst = (a: { start_date: string | null }, b: { start_date: string | null }) =>
    (a.start_date ?? "") < (b.start_date ?? "") ? 1 : -1;

  return (
    <ResumePage
      data={{
        profile,
        experience: roles.filter((e) => e.featured).sort(newestFirst),
        products: byCategory(entries, "venture")
          .filter((e) => e.tags.includes("product"))
          .sort((a, b) => a.sort_order - b.sort_order),
        earlier: roles.filter((e) => !e.featured).sort(newestFirst),
        education: byCategory(entries, "education"),
        credentials: byCategory(entries, "certification", "license", "award").sort(newestFirst),
        leadership: byCategory(entries, "club", "association", "accelerator").sort((a, b) => a.sort_order - b.sort_order),
        speaking: byCategory(entries, "event").filter((e) => e.role && ACTIVE_ROLES.includes(e.role)),
        skills,
      }}
    />
  );
}
