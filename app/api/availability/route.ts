import { NextRequest, NextResponse } from "next/server";
import { getBlockedRanges, toBlockedNightSet } from "@/lib/availability";
import { getMinNights, quoteStay } from "@/lib/pricing";

// Public endpoint: given a [from, to) window, returns which nights are
// blocked and what each night costs, so the booking calendar can render
// itself and a guest's selected date range can be priced live.
export async function GET(request: NextRequest) {
  const from = request.nextUrl.searchParams.get("from");
  const to = request.nextUrl.searchParams.get("to");

  if (!from || !to || !/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) {
    return NextResponse.json(
      { error: "Query params 'from' and 'to' are required, as YYYY-MM-DD." },
      { status: 400 }
    );
  }

  try {
    const [ranges, quote, minNights] = await Promise.all([
      getBlockedRanges(from, to),
      quoteStay(from, to),
      getMinNights(),
    ]);
    const blockedNights = Array.from(toBlockedNightSet(ranges)).sort();

    return NextResponse.json({
      blockedNights,
      nightlyPrices: quote.nightly,
      minNights,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
