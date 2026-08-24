import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/client";

export async function GET() {
  const sql = db();
  const sources = await sql`
    SELECT id, label, url, last_synced_at, last_sync_error
    FROM ical_sources
    ORDER BY label
  `;
  return NextResponse.json({ sources });
}

export async function POST(request: NextRequest) {
  const { label, url } = await request.json().catch(() => ({}));
  if (!label?.trim() || !url?.trim()) {
    return NextResponse.json({ error: "Label and URL are required." }, { status: 400 });
  }
  try {
    new URL(url);
  } catch {
    return NextResponse.json({ error: "That doesn't look like a valid URL." }, { status: 400 });
  }
  const sql = db();
  const [row] = await sql`
    INSERT INTO ical_sources (label, url)
    VALUES (${label.trim()}, ${url.trim()})
    RETURNING id, label, url, last_synced_at, last_sync_error
  `;
  return NextResponse.json({ source: row }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const sql = db();
  const [source] = await sql<{ label: string }[]>`
    SELECT label FROM ical_sources WHERE id = ${id}
  `;
  await sql.begin(async (tx) => {
    await tx`DELETE FROM ical_sources WHERE id = ${id}`;
    if (source) {
      await tx`DELETE FROM blocked_ranges WHERE source = ${source.label}`;
    }
  });
  return NextResponse.json({ ok: true });
}
