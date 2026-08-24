import { NextResponse } from "next/server";
import { syncAllIcalSources } from "@/lib/ical";

export async function POST() {
  const results = await syncAllIcalSources();
  return NextResponse.json({ results });
}
