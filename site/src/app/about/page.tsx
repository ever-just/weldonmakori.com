import type { Metadata } from "next";
import AboutPage, { type AboutGroup } from "@/components/AboutPage";
import { getProfileData } from "@/lib/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "More about Weldon Makori — background, milestones, community, events, interests and the things outside of work.",
};

// Personal-side categories, in display order. Resume-only categories live on /resume.
const ABOUT_CATEGORIES = ["heritage", "community", "club", "event", "volunteer", "sports", "interests", "faith", "travel"];

export default async function About() {
  const { categories, entries } = await getProfileData();
  const groups: AboutGroup[] = ABOUT_CATEGORIES.map((key) => categories.find((c) => c.key === key))
    .filter((c): c is NonNullable<typeof c> => !!c && c.section !== "resume")
    .map((category) => ({ category, entries: entries.filter((e) => e.category === category.key) }))
    .filter((g) => g.entries.length > 0);
  const milestones = entries
    .filter((e) => e.category === "milestone" && e.start_date)
    .sort((a, b) => (a.start_date! < b.start_date! ? -1 : 1));
  return <AboutPage groups={groups} milestones={milestones} />;
}
