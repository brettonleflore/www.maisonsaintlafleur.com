import type { Metadata } from "next";
import DirectBookingFlow from "@/components/booking/DirectBookingFlow";
import { site } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Check real-time availability and pricing for Maison St. LaFleur on Esplanade Avenue, and book directly — or through Airbnb if you'd rather.",
};

export default async function Book({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  return (
    <>
      <section className={styles.hero}>
        <div className="wrap">
          <span className="kicker">Reserve Your Dates</span>
          <h1 className={styles.heroTitle}>Book Your Stay</h1>
          <p className={styles.heroDek}>
            Real-time availability, direct to {site.hosts} — no platform fee
            added to your total. Prefer Airbnb? That works too.
          </p>
        </div>
      </section>

      {status === "success" && (
        <div className="wrap">
          <p className={styles.statusBanner}>
            You&rsquo;re booked! A confirmation is on its way to your email.
            We can&rsquo;t wait to welcome you to Esplanade Avenue.
          </p>
        </div>
      )}
      {status === "canceled" && (
        <div className="wrap">
          <p className={styles.statusBannerMuted}>
            Checkout was canceled — your dates weren&rsquo;t charged. Feel
            free to pick your dates again whenever you&rsquo;re ready.
          </p>
        </div>
      )}

      <section className={styles.options}>
        <div className="wrap">
          <div className={styles.directCard}>
            <span className={styles.badge}>Recommended</span>
            <h2>Reserve Directly</h2>
            <p>
              No Airbnb guest service fee, and a direct line to the people
              who&rsquo;ll be greeting you at the door.
            </p>
            <DirectBookingFlow />
          </div>
        </div>
      </section>

      <section className={styles.options}>
        <div className="wrap">
          <div className={styles.card}>
            <h2>Book via Airbnb</h2>
            <p>
              Prefer the familiarity of Airbnb&rsquo;s booking flow, its
              buyer protections, or your existing account and reviews?
              The listing is live there too.
            </p>
            <ul>
              <li>Instant confirmation</li>
              <li>Airbnb&rsquo;s standard guarantees apply</li>
              <li>Same house, same address, same hosts</li>
            </ul>
            <a
              href={site.airbnbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              View &amp; Book on Airbnb
            </a>
          </div>
        </div>
      </section>

      <section className={styles.policy}>
        <div className="wrap">
          <span className="kicker">Good to Know</span>
          <div className={styles.policyGrid} style={{ marginTop: 20 }}>
            <div className={styles.policyItem}>
              <b>4 PM</b>
              <span>Check-in</span>
            </div>
            <div className={styles.policyItem}>
              <b>11 AM</b>
              <span>Check-out</span>
            </div>
            <div className={styles.policyItem}>
              <b>{site.maxGuests}</b>
              <span>Max guests</span>
            </div>
            <div className={styles.policyItem}>
              <b>Self</b>
              <span>Smart-lock check-in</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
