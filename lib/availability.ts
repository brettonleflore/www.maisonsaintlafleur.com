import { db } from "@/db/client";

export type BlockedRange = { startDate: string; endDate: string; source: string };

// A guest mid-Stripe-checkout holds their dates for this long, so a
// second guest can't buy the same dates before the first one pays.
// Abandoned checkouts simply age out of this window.

/**
 * Every date range that makes the house unbookable: manual blocks,
 * ranges synced from Airbnb/VRBO, confirmed paid bookings, and
 * still-fresh pending bookings (a short hold while a guest is mid
 * checkout, so two people can't buy the same dates at once).
 */
export async function getBlockedRanges(
  from: string,
  to: string
): Promise<BlockedRange[]> {
  const sql = db();
  const [blocks, bookings] = await Promise.all([
    sql<{ start_date: string; end_date: string; source: string }[]>`
      SELECT start_date, end_date, source
      FROM blocked_ranges
      WHERE start_date < ${to} AND end_date > ${from}
    `,
    sql<{ start_date: string; end_date: string }[]>`
      SELECT start_date, end_date
      FROM bookings
      WHERE start_date < ${to} AND end_date > ${from}
        AND (
          status = 'paid'
          OR (status = 'pending' AND created_at > now() - interval '30 minutes')
        )
    `,
  ]);

  return [
    ...blocks.map((b) => ({
      startDate: b.start_date,
      endDate: b.end_date,
      source: b.source,
    })),
    ...bookings.map((b) => ({
      startDate: b.start_date,
      endDate: b.end_date,
      source: "booking",
    })),
  ];
}

/** Expands blocked ranges into a Set of individual "YYYY-MM-DD" nights. */
export function toBlockedNightSet(ranges: BlockedRange[]): Set<string> {
  const nights = new Set<string>();
  for (const r of ranges) {
    const cur = new Date(r.startDate + "T00:00:00Z");
    const end = new Date(r.endDate + "T00:00:00Z");
    while (cur < end) {
      nights.add(cur.toISOString().slice(0, 10));
      cur.setUTCDate(cur.getUTCDate() + 1);
    }
  }
  return nights;
}

/** True only if every night in [startDate, endDate) is free. */
export async function isRangeAvailable(
  startDate: string,
  endDate: string
): Promise<boolean> {
  const ranges = await getBlockedRanges(startDate, endDate);
  return ranges.length === 0;
}
