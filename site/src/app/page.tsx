import HomePage, { type CommunityItem, type PathItem, type PostTeaser } from "@/components/HomePage";
import { ACTIVE_ROLES, formatPeriod, formatYears, getProfileData } from "@/lib/profile";
import { shortOrg } from "@/lib/logos";
import { posts } from "@/data/posts";

export default async function Home() {
  const { profile, entries, projects } = await getProfileData();

  // Career path: the roles that tell the story, oldest → newest, one line each.
  const path: PathItem[] = entries
    .filter((e) => (e.category === "work" || e.category === "venture") && !e.tags.includes("product"))
    .filter((e) => e.featured || /co-?owner|co-?founder/i.test(e.title))
    .sort((a, b) => ((a.start_date ?? "") < (b.start_date ?? "") ? -1 : 1))
    .map((e) => ({
      years: formatYears(e),
      title: e.title,
      org: shortOrg(e.organization),
      note: e.highlights[0] ?? e.summary ?? "",
    }));

  const community: CommunityItem[] = entries
    .filter((e) => e.category === "event" && e.role && ACTIVE_ROLES.includes(e.role))
    .slice(0, 6)
    .map((e) => ({
      role: e.role!,
      title: e.title,
      org: shortOrg(e.organization),
      date: formatPeriod({ ...e, date_precision: e.date_precision === "day" ? "month" : e.date_precision }),
    }));

  const latest = [...posts].sort((a, b) => (a.published_at < b.published_at ? 1 : -1))[0];
  const post: PostTeaser | null = latest
    ? {
        slug: latest.slug,
        title: latest.title,
        excerpt: latest.excerpt,
        date: new Date(latest.published_at).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      }
    : null;

  return <HomePage profile={profile} products={projects} path={path} community={community} post={post} />;
}
