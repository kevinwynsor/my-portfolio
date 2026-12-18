const USER = "kevinwynsor";
const DAY_IN_SECONDS = 86400;

/** Commits per active day, keyed "YYYY-MM-DD". Days without any are left out. */
export type Contributions = Record<string, number>;

/** Reads one year of the public contribution calendar on github.com. No token needed. */
async function fetchYear(year: number): Promise<Contributions> {
  const res = await fetch(
    `https://github.com/users/${USER}/contributions?from=${year}-01-01&to=${year}-12-31`,
    { next: { revalidate: DAY_IN_SECONDS } },
  );
  if (!res.ok) throw new Error(`GitHub contributions ${year}: HTTP ${res.status}`);
  const html = await res.text();

  const dateOf = new Map<string, string>();
  for (const [cell] of html.matchAll(/<td[^>]*data-date=[^>]*>/g)) {
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    const date = cell.match(/data-date="([\d-]+)"/)?.[1];
    if (id && date) dateOf.set(id, date);
  }

  const days: Contributions = {};
  let tooltips = 0;
  for (const [, id, count] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*(\d+|No) contributions?/g)) {
    const date = dateOf.get(id);
    if (!date) continue;
    tooltips++;
    if (count !== "No" && date.startsWith(`${year}-`)) days[date] = Number(count);
  }
  // an empty year still has a tooltip per day, so none at all means GitHub changed its page
  if (!tooltips) throw new Error(`GitHub contributions ${year}: page layout changed`);
  return days;
}

export async function getContributions(fromYear: number, toYear: number): Promise<Contributions> {
  const years = Array.from({ length: toYear - fromYear + 1 }, (_, i) => fromYear + i);
  try {
    return Object.assign({}, ...(await Promise.all(years.map(fetchYear))));
  } catch (error) {
    // On a daily refresh, failing keeps the last good page online. During a build there is
    // no earlier page, so show the timeline without stars instead of blocking the deploy.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("Journey page built without GitHub stars:", error);
    return {};
  }
}
