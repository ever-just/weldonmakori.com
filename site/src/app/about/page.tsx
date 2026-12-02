import type { Metadata } from "next";
import AboutPage, { type Interest } from "@/components/AboutPage";
import { ACTIVE_ROLES, getProfileData } from "@/lib/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "About Weldon Makori — born in Nairobi, raised in Bloomington, Minnesota. Runner, founder and community organizer.",
};

// Personal categories shown as "Outside of work", in display order.
const INTEREST_CATEGORIES = ["sports", "interests", "faith", "travel"];

export default async function About() {
  const { profile, categories, entries } = await getProfileData();
  const label = (key: string) => categories.find((c) => c.key === key)?.label ?? key;

  const milestones = entries
    .filter((e) => e.category === "milestone" && e.start_date)
    .sort((a, b) => (a.start_date! < b.start_date! ? -1 : 1));

  const interests: Interest[] = INTEREST_CATEGORIES.flatMap((key) =>
    entries
      .filter((e) => e.category === key)
      .map((e) => ({ id: e.id, label: label(key), title: e.title, summary: e.summary })),
  );

  const community = [
    ...entries.filter((e) => e.category === "event" && e.role && ACTIVE_ROLES.includes(e.role)),
    ...entries.filter((e) => e.category === "club").sort((a, b) => a.sort_order - b.sort_order),
  ];

  return <AboutPage profile={profile} milestones={milestones} interests={interests} community={community} />;
}
