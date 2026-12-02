import HomePage, { type TimelineItem, type VentureItem } from "@/components/HomePage";
import { getProfileData, yearOf } from "@/lib/profile";
import { logoFor, shortOrg } from "@/lib/logos";

function firstSentence(s: string | null | undefined, max = 70): string {
  if (!s) return "";
  const t = s.split(/(?<=\.)\s/)[0].replace(/\.$/, "");
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t;
}

export default async function Home() {
  const { entries, projects } = await getProfileData();

  // Career timeline: roles with real highlights + companies founded/co-owned, oldest first
  const timeline: TimelineItem[] = entries
    .filter(
      (e) =>
        e.start_date &&
        ((e.category === "work" && e.highlights.length > 0) ||
          (e.category === "venture" && /found|owner/i.test(e.title))),
    )
    .sort((a, b) => (a.start_date! < b.start_date! ? -1 : 1))
    .map((e) => {
      const place = shortOrg(e.organization);
      return {
        year: yearOf(e) ?? "",
        role: e.title.replace(/\s*\(.*\)$/, ""),
        place,
        logo: logoFor(place),
        note: firstSentence(e.highlights[0] ?? e.summary),
      };
    });

  // Venture cards: current companies first, then Custom AI Studio (co-founded)
  const projectUrl = (name: string) =>
    projects.find((p) => p.url && name.toLowerCase().includes(p.name.toLowerCase()))?.url ?? undefined;
  const ventures: VentureItem[] = entries
    .filter((e) => e.category === "venture" && e.is_current)
    .sort((a, b) => Number(/^everjust$/i.test(shortOrg(b.organization))) - Number(/^everjust$/i.test(shortOrg(a.organization))))
    .concat(entries.filter((e) => e.category === "work" && /co-founder/i.test(e.title)))
    .map((e) => {
      const name = shortOrg(e.organization);
      return {
        name,
        desc: firstSentence(e.summary, 90) || e.title,
        href: e.url ?? projectUrl(name),
      };
    });

  return <HomePage timeline={timeline} ventures={ventures} />;
}
