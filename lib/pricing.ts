import { db } from "@/db/client";

export type NightlyPrice = { date: string; cents: number };

export type Quote = {
  nights: number;
  nightly: NightlyPrice[];
  subtotalCents: number;
  cleaningFeeCents: number;
  totalCents: number;
};

async function getSetting(key: string, fallback: number): Promise<number> {
  const sql = db();
  const rows = await sql<{ value: number }[]>`
    SELECT value::text::int AS value FROM settings WHERE key = ${key}
  `;
  return rows[0]?.value ?? fallback;
}

export async function getMinNights(): Promise<number> {
  return getSetting("min_nights", 2);
}

/** Per-night price for every night in [startDate, endDate), applying any
 * price_overrides that cover that night and falling back to the base rate. */
export async function quoteStay(
  startDate: string,
  endDate: string
): Promise<Quote> {
  const sql = db();
  const [basePrice, cleaningFee, overrides] = await Promise.all([
    getSetting("base_price_cents", 65000),
    getSetting("cleaning_fee_cents", 20000),
    sql<{ start_date: string; end_date: string; price_cents: number }[]>`
      SELECT start_date, end_date, price_cents
      FROM price_overrides
      WHERE start_date < ${endDate} AND end_date > ${startDate}
      ORDER BY created_at DESC
    `,
  ]);

  const nightly: NightlyPrice[] = [];
  const cur = new Date(startDate + "T00:00:00Z");
  const end = new Date(endDate + "T00:00:00Z");
  while (cur < end) {
    const dateStr = cur.toISOString().slice(0, 10);
    const match = overrides.find(
      (o) => dateStr >= o.start_date && dateStr < o.end_date
    );
    nightly.push({ date: dateStr, cents: match ? match.price_cents : basePrice });
    cur.setUTCDate(cur.getUTCDate() + 1);
  }

  const subtotalCents = nightly.reduce((sum, n) => sum + n.cents, 0);
  return {
    nights: nightly.length,
    nightly,
    subtotalCents,
    cleaningFeeCents: cleaningFee,
    totalCents: subtotalCents + cleaningFee,
  };
}
