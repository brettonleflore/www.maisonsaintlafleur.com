import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/client";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function GET() {
  const sql = db();
  const [settings, overrides] = await Promise.all([
    sql<{ key: string; value: number }[]>`
      SELECT key, value::text::int AS value FROM settings
      WHERE key IN ('base_price_cents', 'cleaning_fee_cents', 'min_nights')
    `,
    sql`
      SELECT id, start_date, end_date, price_cents, label
      FROM price_overrides
      ORDER BY start_date DESC
    `,
  ]);
  const map = Object.fromEntries(settings.map((s) => [s.key, s.value]));
  return NextResponse.json({
    basePriceCents: map.base_price_cents ?? 65000,
    cleaningFeeCents: map.cleaning_fee_cents ?? 20000,
    minNights: map.min_nights ?? 2,
    overrides,
  });
}

export async function PUT(request: NextRequest) {
  const { basePriceCents, cleaningFeeCents, minNights } = await request
    .json()
    .catch(() => ({}));

  if (
    !Number.isInteger(basePriceCents) ||
    !Number.isInteger(cleaningFeeCents) ||
    !Number.isInteger(minNights) ||
    basePriceCents < 0 ||
    cleaningFeeCents < 0 ||
    minNights < 1
  ) {
    return NextResponse.json({ error: "Invalid pricing values." }, { status: 400 });
  }

  const sql = db();
  await sql`
    INSERT INTO settings (key, value) VALUES
      ('base_price_cents', to_jsonb(${basePriceCents}::int)),
      ('cleaning_fee_cents', to_jsonb(${cleaningFeeCents}::int)),
      ('min_nights', to_jsonb(${minNights}::int))
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
  `;
  return NextResponse.json({ ok: true });
}

export async function POST(request: NextRequest) {
  const { startDate, endDate, priceCents, label } = await request
    .json()
    .catch(() => ({}));
  if (
    !DATE_RE.test(startDate) ||
    !DATE_RE.test(endDate) ||
    endDate <= startDate ||
    !Number.isInteger(priceCents) ||
    priceCents < 0
  ) {
    return NextResponse.json({ error: "Invalid override." }, { status: 400 });
  }
  const sql = db();
  const [row] = await sql`
    INSERT INTO price_overrides (start_date, end_date, price_cents, label)
    VALUES (${startDate}, ${endDate}, ${priceCents}, ${label ?? null})
    RETURNING id, start_date, end_date, price_cents, label
  `;
  return NextResponse.json({ override: row }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const sql = db();
  await sql`DELETE FROM price_overrides WHERE id = ${id}`;
  return NextResponse.json({ ok: true });
}
