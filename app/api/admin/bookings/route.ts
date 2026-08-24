import { NextResponse } from "next/server";
import { db } from "@/db/client";

export async function GET() {
  const sql = db();
  const bookings = await sql`
    SELECT id, start_date, end_date, guests, guest_name, guest_email, message,
           amount_cents, status, created_at, paid_at
    FROM bookings
    WHERE status != 'pending' OR created_at > now() - interval '30 minutes'
    ORDER BY start_date DESC
  `;
  return NextResponse.json({ bookings });
}
