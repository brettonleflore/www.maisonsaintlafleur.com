import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/client";
import { stripe } from "@/lib/stripe";

// Stripe requires the exact raw request body (before any JSON parsing) to
// verify the signature, so this reads text(), not json().
export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  }

  const rawBody = await request.text();

  let event;
  try {
    event = stripe().webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    return NextResponse.json({ error: `Webhook signature verification failed: ${message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const sql = db();
    await sql`
      UPDATE bookings
      SET status = 'paid', paid_at = now()
      WHERE stripe_session_id = ${session.id}
    `;
  }

  return NextResponse.json({ received: true });
}
