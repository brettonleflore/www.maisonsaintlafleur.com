import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/client";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function GET() {
  const sql = db();
  const rows = await sql`
    SELECT id, start_date, end_date, source, note
    FROM blocked_ranges
    ORDER BY start_date DESC
  `;
  return NextResponse.json({ blocks: rows });
}

export async function POST(request: NextRequest) {
  const { startDate, endDate, note } = await request.json().catch(() => ({}));
  if (!DATE_RE.test(startDate) || !DATE_RE.test(endDate) || endDate <= startDate) {
    return NextResponse.json({ error: "Invalid date range." }, { status: 400 });
  }
  const sql = db();
  const [row] = await sql`
    INSERT INTO blocked_ranges (start_date, end_date, source, note)
    VALUES (${startDate}, ${endDate}, 'manual', ${note ?? null})
    RETURNING id, start_date, end_date, source, note
  `;
  return NextResponse.json({ block: row }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const sql = db();
  await sql`DELETE FROM blocked_ranges WHERE id = ${id} AND source = 'manual'`;
  return NextResponse.json({ ok: true });
}
