import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/client";
import { isRangeAvailable } from "@/lib/availability";
import { getMinNights, quoteStay } from "@/lib/pricing";
import { stripe } from "@/lib/stripe";
import { site } from "@/lib/site";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(request: NextRequest) {
  let body: {
    startDate?: string;
    endDate?: string;
    guests?: number;
    name?: string;
    email?: string;
    message?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { startDate, endDate, guests, name, email, message } = body;

  if (
    !startDate ||
    !endDate ||
    !DATE_RE.test(startDate) ||
    !DATE_RE.test(endDate) ||
    endDate <= startDate
  ) {
    return NextResponse.json({ error: "Invalid date range." }, { status: 400 });
  }
  if (!guests || guests < 1 || guests > site.maxGuests) {
    return NextResponse.json(
      { error: `Guests must be between 1 and ${site.maxGuests}.` },
      { status: 400 }
    );
  }
  if (!name?.trim() || !email?.trim()) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }

  const minNights = await getMinNights();
  const nights =
    (new Date(endDate + "T00:00:00Z").getTime() -
      new Date(startDate + "T00:00:00Z").getTime()) /
    86_400_000;
  if (nights < minNights) {
    return NextResponse.json(
      { error: `Minimum stay is ${minNights} nights.` },
      { status: 400 }
    );
  }

  const available = await isRangeAvailable(startDate, endDate);
  if (!available) {
    return NextResponse.json(
      { error: "Those dates are no longer available. Please choose different dates." },
      { status: 409 }
    );
  }

  const quote = await quoteStay(startDate, endDate);
  const origin = request.nextUrl.origin;

  const session = await stripe().checkout.sessions.create({
    mode: "payment",
    customer_email: email,
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `${site.name} — ${nights} night${nights === 1 ? "" : "s"}`,
            description: `${startDate} to ${endDate}`,
          },
          unit_amount: quote.subtotalCents,
        },
        quantity: 1,
      },
      {
        price_data: {
          currency: "usd",
          product_data: { name: "Cleaning fee" },
          unit_amount: quote.cleaningFeeCents,
        },
        quantity: 1,
      },
    ],
    success_url: `${origin}/book?status=success`,
    cancel_url: `${origin}/book?status=canceled`,
    metadata: { startDate, endDate, guests: String(guests), name, email },
  });

  if (!session.url) {
    return NextResponse.json(
      { error: "Could not start checkout. Please try again." },
      { status: 502 }
    );
  }

  const sql = db();
  await sql`
    INSERT INTO bookings
      (start_date, end_date, guests, guest_name, guest_email, message, amount_cents, stripe_session_id, status)
    VALUES
      (${startDate}, ${endDate}, ${guests}, ${name}, ${email}, ${message ?? null}, ${quote.totalCents}, ${session.id}, 'pending')
  `;

  return NextResponse.json({ url: session.url });
}
