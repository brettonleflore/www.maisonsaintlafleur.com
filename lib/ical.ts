import ical, { VEvent } from "node-ical";
import { db } from "@/db/client";

type IcalSource = { id: number; label: string; url: string };

function toDateStr(d: unknown): string | null {
  if (!(d instanceof Date) || Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

/** Re-fetches one external calendar and replaces its cached blocked
 * ranges with whatever it currently reports. A full replace (rather than
 * trying to diff) is the simplest correct way to reflect cancellations. */
export async function syncIcalSource(source: IcalSource): Promise<number> {
  const sql = db();
  const events = await ical.async.fromURL(source.url);

  const ranges: { start: string; end: string; uid: string }[] = [];
  for (const key of Object.keys(events)) {
    const entry = events[key];
    if (!entry || entry.type !== "VEVENT") continue;
    const event = entry as VEvent;
    const start = toDateStr(event.start);
    const end = toDateStr(event.end);
    if (!start || !end || end <= start) continue;
    ranges.push({ start, end, uid: event.uid ?? key });
  }

  await sql.begin(async (tx) => {
    await tx`DELETE FROM blocked_ranges WHERE source = ${source.label}`;
    for (const r of ranges) {
      await tx`
        INSERT INTO blocked_ranges (start_date, end_date, source, external_uid)
        VALUES (${r.start}, ${r.end}, ${source.label}, ${r.uid})
      `;
    }
    await tx`
      UPDATE ical_sources
      SET last_synced_at = now(), last_sync_error = NULL
      WHERE id = ${source.id}
    `;
  });

  return ranges.length;
}

export async function syncAllIcalSources(): Promise<
  { label: string; ok: boolean; count?: number; error?: string }[]
> {
  const sql = db();
  const sources = await sql<IcalSource[]>`SELECT id, label, url FROM ical_sources`;
  const results = [];
  for (const source of sources) {
    try {
      const count = await syncIcalSource(source);
      results.push({ label: source.label, ok: true, count });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      await sql`
        UPDATE ical_sources SET last_sync_error = ${message} WHERE id = ${source.id}
      `;
      results.push({ label: source.label, ok: false, error: message });
    }
  }
  return results;
}
