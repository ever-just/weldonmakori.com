/** Map an organization name to a logo in /public/logos (null if none). */
const LOGOS: [RegExp, string][] = [
  [/everjust/i, "/logos/everjust.svg"],
  [/custom ai studio/i, "/logos/custom-ai-studio.png"],
  [/marsh/i, "/logos/marsh-mclennan.png"],
  [/capreit|arasan/i, "/logos/capreit.png"],
  [/renewal by andersen/i, "/logos/renewal-by-andersen.png"],
  [/sleep number/i, "/logos/sleep-number.png"],
  [/tesla/i, "/logos/tesla.svg"],
  [/welldone|well done windows/i, "/logos/welldone-windows.svg"],
  [/tc running/i, "/logos/tc-running.png"],
];

export function logoFor(org: string | null | undefined): string | null {
  if (!org) return null;
  for (const [re, path] of LOGOS) if (re.test(org)) return path;
  return null;
}

/** Strip parentheticals like "Tesla (Eden Prairie)" → "Tesla" for compact display. */
export function shortOrg(org: string | null | undefined): string {
  return (org ?? "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
}
