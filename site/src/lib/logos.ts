/** Strip parentheticals like "Tesla (Eden Prairie)" → "Tesla" for compact display. */
export function shortOrg(org: string | null | undefined): string {
  return (org ?? "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
}
