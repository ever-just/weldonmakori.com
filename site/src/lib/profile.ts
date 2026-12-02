/**
 * Profile data from the Weldon-OneLife Supabase project.
 *
 * Fetched at build time (the site is a static export), using the publishable
 * key. Row Level Security only exposes rows with visibility = 'public' and
 * never the private evidence/notes columns, so this key is safe to ship.
 * To publish new data: change it in Supabase, then rebuild/redeploy the site.
 */

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://xsvguatqimnsstclabnb.supabase.co";
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  "sb_publishable_6DK8prH76oNg0jdbwYuP8g_T_86raBJ";

export type Section = "resume" | "about" | "both";
export type DatePrecision = "day" | "month" | "year" | "unknown";

export interface Category {
  key: string;
  label: string;
  section: Section;
  sort_order: number;
  description: string | null;
}

export interface Entry {
  id: number;
  category: string;
  title: string;
  organization: string | null;
  role: string | null;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
  date_precision: DatePrecision;
  location: string | null;
  employment_type: string | null;
  summary: string | null;
  highlights: string[];
  skills: string[];
  tags: string[];
  url: string | null;
  featured: boolean;
  sort_order: number;
}

export interface Skill {
  id: number;
  skill_group: string;
  name: string;
  level: "expert" | "proficient" | "familiar" | null;
  years: string | null;
  sort_order: number;
}

export interface Project {
  id: number;
  name: string;
  summary: string | null;
  stack: string[];
  url: string | null;
  status: "live" | "wip" | "archived" | "unknown" | null;
  venture: string | null;
}

export interface Profile {
  full_name: string;
  headline: string | null;
  bio_short: string | null;
  bio_long: string | null;
  location: string | null;
  public_email: string | null;
  links: Record<string, string>;
  avatar_url: string | null;
}

export interface ProfileData {
  profile: Profile | null;
  categories: Category[];
  entries: Entry[];
  skills: Skill[];
  projects: Project[];
}

const ENTRY_COLUMNS =
  "id,category,title,organization,role,start_date,end_date,is_current,date_precision,location," +
  "employment_type,summary,highlights,skills,tags,url,featured,sort_order";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    cache: "force-cache",
  });
  if (!res.ok) {
    throw new Error(`Supabase ${path} -> ${res.status}: ${await res.text()}`);
  }
  return res.json() as Promise<T>;
}

let cached: Promise<ProfileData> | null = null;

/** All public profile data, fetched once per build. */
export function getProfileData(): Promise<ProfileData> {
  cached ??= (async () => {
    const [profiles, categories, entries, skills, projects] = await Promise.all([
      get<Profile[]>("profile?select=full_name,headline,bio_short,bio_long,location,public_email,links,avatar_url"),
      get<Category[]>("categories?select=*&order=sort_order"),
      get<Entry[]>(`entries?select=${ENTRY_COLUMNS}&order=start_date.desc.nullslast,sort_order`),
      get<Skill[]>("skills?select=id,skill_group,name,level,years,sort_order&order=sort_order,name"),
      get<Project[]>("projects?select=id,name,summary,stack,url,status,venture&order=sort_order,name"),
    ]);
    return { profile: profiles[0] ?? null, categories, entries, skills, projects };
  })();
  return cached;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmt(date: string | null, precision: DatePrecision): string | null {
  if (!date) return null;
  const [y, m, d] = date.split("-").map(Number);
  if (precision === "year") return String(y);
  if (precision === "day") return `${MONTHS[m - 1]} ${d}, ${y}`;
  return `${MONTHS[m - 1]} ${y}`;
}

/** "Feb 2018 – Jul 2019", "2025 – Present", "Oct 2025" … */
export function formatPeriod(e: Pick<Entry, "start_date" | "end_date" | "is_current" | "date_precision">): string {
  const prec = e.date_precision === "unknown" ? "month" : e.date_precision;
  const start = fmt(e.start_date, prec);
  const end = e.is_current ? "Present" : fmt(e.end_date, prec === "day" ? "month" : prec);
  if (start && end && start !== end) return `${start} – ${end}`;
  return start ?? end ?? "";
}

export function yearOf(e: Pick<Entry, "start_date" | "end_date">): string | null {
  return (e.start_date ?? e.end_date)?.slice(0, 4) ?? null;
}

export function byCategory(entries: Entry[], ...keys: string[]): Entry[] {
  return entries.filter((e) => keys.includes(e.category));
}
