import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./page.module.css";

const GUIDE_URL = "https://www.neworleansbachelorette.com";

export const metadata: Metadata = {
  title: "The Neighborhood",
  description:
    "Esplanade Avenue, on foot: how close Maison St. LaFleur sits to the French Quarter, Frenchmen Street, and the Garden District, plus a couple of practical FAQs for guests.",
};

const faqs = [
  {
    q: "Is Esplanade Avenue a good area to stay for a bachelorette weekend?",
    a: "Yes — it's the balance most groups want: a quiet, historic, residential street with the French Quarter, Frenchmen Street, and Bourbon Street all within a 10-15 minute walk. Close enough for a big night out, far enough to actually sleep afterward.",
  },
  {
    q: "How far is Maison St. LaFleur from the French Quarter?",
    a: "About a 10-minute walk, or two minutes to the Esplanade Avenue streetcar if anyone's feet are done for the day.",
  },
  {
    q: "Does Maison St. LaFleur host weddings or elopements?",
    a: "Yes — the mansion's balconies and courtyard make an intimate backdrop for a small wedding or elopement, alongside its regular life as a bachelorette and girls' trip home base. Reach out directly to talk through what you have in mind.",
  },
];

export default function Neighborhood() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <section className={styles.hero}>
        <div className="wrap">
          <span className="kicker">Esplanade Avenue</span>
          <h1 className={styles.heroTitle}>The Neighborhood</h1>
          <p className={styles.heroDek}>
            A live-oak-lined boulevard connecting the French Quarter to the
            Faubourg Marigny and Bayou St. John — walkable to everything,
            removed from none of it.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="wrap">
          <ul className={styles.walkList}>
            <li>
              <b>2 min</b>
              <span>Walk to the Esplanade Avenue streetcar</span>
            </li>
            <li>
              <b>10 min</b>
              <span>Walk to the French Quarter &amp; Frenchmen Street</span>
            </li>
            <li>
              <b>15 min</b>
              <span>Walk to Bourbon Street &amp; Jackson Square</span>
            </li>
            <li>
              <b>5 min</b>
              <span>Drive to the Garden District &amp; St. Charles Ave.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className="wrap">
          <div className={styles.guideCard}>
            <span className="kicker">Planning the Whole Weekend?</span>
            <h2 className={styles.guideCardTitle}>
              Read the Full New Orleans Bachelorette Guide
            </h2>
            <p>
              Our complete girls&rsquo; trip guide — the day-by-day
              itinerary, the black book of bars and restaurants, local
              rituals, and planning FAQs — lives on our sister site,{" "}
              <strong>New Orleans Bachelorette</strong>. Maison St. LaFleur
              is the home base it recommends.
            </p>
            <a
              href={GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
              style={{ marginTop: 20 }}
            >
              Read the Guide
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ borderBottom: "none" }}>
        <div className="wrap">
          <div className={styles.sectionHead}>
            <span className="kicker">Good to Know</span>
            <h2 className={styles.sectionTitle}>A Couple of Questions</h2>
          </div>
          <div className={styles.faq}>
            {faqs.map((f) => (
              <details key={f.q} className={styles.faqItem}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.closing}>
        <div className="wrap">
          <span className="kicker">Ready When You Are</span>
          <h2 style={{ fontSize: "clamp(30px,4.4vw,46px)", fontStyle: "italic" }}>
            Your home base is waiting on Esplanade
          </h2>
          <p>
            Check dates for Maison St. LaFleur and let {site.hosts} handle
            the welcome cocktail.
          </p>
          <div style={{ marginTop: 26 }}>
            <Link href="/book" className="btn btn-solid">
              Check Availability
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
