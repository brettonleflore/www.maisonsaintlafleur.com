"use client";

import { useEffect, useState } from "react";
import BookingCalendar from "./BookingCalendar";
import { site } from "@/lib/site";
import styles from "./DirectBookingFlow.module.css";

type Quote = {
  nights: number;
  subtotalCents: number;
  cleaningFeeCents: number;
  totalCents: number;
  available: boolean;
  minNights: number;
};

const money = (cents: number) => `$${(cents / 100).toLocaleString()}`;

export default function DirectBookingFlow() {
  const [range, setRange] = useState<{ startDate: string; endDate: string } | null>(null);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [guests, setGuests] = useState(4);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Stale quotes are harmless: the summary only renders when `range`
    // is also set, so there's no need to eagerly reset `quote` to null.
    if (!range) return;
    fetch(`/api/quote?startDate=${range.startDate}&endDate=${range.endDate}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setQuote(data);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to price those dates."));
  }, [range]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!range) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...range, guests, name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not start checkout.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setSubmitting(false);
    }
  }

  const nightsTooFew = quote ? quote.nights < quote.minNights : false;

  return (
    <div className={styles.flow}>
      <BookingCalendar onSelectionChange={setRange} />

      {range && quote && (
        <form onSubmit={handleSubmit} className={styles.details}>
          <div className={styles.summary}>
            <div className={styles.summaryRow}>
              <span>{quote.nights} night{quote.nights === 1 ? "" : "s"}</span>
              <span>{money(quote.subtotalCents)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Cleaning fee</span>
              <span>{money(quote.cleaningFeeCents)}</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>Total</span>
              <span>{money(quote.totalCents)}</span>
            </div>
          </div>

          {!quote.available && (
            <p className={styles.error}>Those dates just became unavailable — please pick different ones.</p>
          )}
          {quote.available && nightsTooFew && (
            <p className={styles.error}>{site.name} requires a minimum {quote.minNights}-night stay.</p>
          )}

          <div className={styles.row2}>
            <label className={styles.field}>
              Name
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label className={styles.field}>
              Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
          </div>
          <label className={styles.field}>
            Guests
            <input
              type="number"
              min={1}
              max={site.maxGuests}
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value, 10))}
              required
            />
          </label>
          <label className={styles.field}>
            Anything we should know?
            <textarea rows={2} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Bachelorette weekend for 6..." />
          </label>

          {error && <p className={styles.error}>{error}</p>}

          <button
            type="submit"
            className="btn btn-solid"
            disabled={submitting || !quote.available || nightsTooFew}
          >
            {submitting ? "Redirecting to payment…" : `Pay ${money(quote.totalCents)} & Book`}
          </button>
          <p className={styles.hint}>You&rsquo;ll pay securely on Stripe&rsquo;s checkout page.</p>
        </form>
      )}
    </div>
  );
}
