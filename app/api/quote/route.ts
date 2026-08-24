import { NextRequest, NextResponse } from "next/server";
import { isRangeAvailable } from "@/lib/availability";
import { getMinNights, quoteStay } from "@/lib/pricing";

export async function GET(request: NextRequest) {
  const startDate = request.nextUrl.searchParams.get("startDate");
  const endDate = request.nextUrl.searchParams.get("endDate");

  if (
    !startDate ||
    !endDate ||
    !/^\d{4}-\d{2}-\d{2}$/.test(startDate) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(endDate) ||
    endDate <= startDate
  ) {
    return NextResponse.json({ error: "Invalid date range." }, { status: 400 });
  }

  try {
    const [quote, available, minNights] = await Promise.all([
      quoteStay(startDate, endDate),
      isRangeAvailable(startDate, endDate),
      getMinNights(),
    ]);
    return NextResponse.json({ ...quote, available, minNights });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
