import { NextRequest, NextResponse } from "next/server";
import { syncAllIcalSources } from "@/lib/ical";

// Called on a schedule (see vercel.json) to pull fresh Airbnb/VRBO
// calendars. Protected by a shared secret rather than the admin
// session, since Vercel Cron can't hold a login cookie.
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const results = await syncAllIcalSources();
  return NextResponse.json({ results });
}
