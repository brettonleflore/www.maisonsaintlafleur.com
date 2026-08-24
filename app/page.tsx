import Image from "next/image";
import Link from "next/link";
import BotanicalPattern from "@/components/BotanicalPattern";
import { rooms, site, testimonials } from "@/lib/site";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <Image
          src="/images/exterior-dusk.jpg"
          alt="Maison St. LaFleur at dusk, 1140 Esplanade Avenue, New Orleans"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroScrim} />
        <div className={`wrap ${styles.heroInner}`}>
          <span className={`kicker ${styles.heroKicker}`}>
            {site.address.street} · New Orleans
          </span>
          <h1 className={styles.heroTitle}>Maison St. LaFleur</h1>
          <p className={styles.heroDek}>
            Built in 1861. A boutique mansion on Esplanade Avenue, at the
            edge of the French Quarter, where the grandeur of old New
            Orleans meets Parisian-inspired interiors and the romance of
            staying somewhere with a true sense of place.
          </p>
          <div className={styles.heroActions}>
            <Link href="/book" className="btn btn-solid">
              Book Your Stay
            </Link>
            <Link href="/the-house" className="btn btn-line">
              Walk Through the House
            </Link>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <b>{site.bedrooms}</b>
              <span>Bedrooms</span>
            </div>
            <div className={styles.heroStat}>
              <b>{site.maxGuests}</b>
              <span>Guests</span>
            </div>
            <div className={styles.heroStat}>
              <b>50 yds</b>
              <span>To the streetcar</span>
            </div>
            <div className={styles.heroStat}>
              <b>1861</b>
              <span>Built</span>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.letter}`}>
        <div className={`wrap ${styles.letterGrid}`}>
          <p className={styles.letterStand}>
            &ldquo;Come for the architecture. Stay for the atmosphere.&rdquo;
          </p>
          <div className={styles.letterBody}>
            <p>
              The home is spacious and richly layered with character —
              created for travelers drawn to historic architecture,
              beautiful interiors, and the romance of staying somewhere
              with a true sense of place. Throughout Maison St. LaFleur,
              Parisian chic meets vintage New Orleans, with contemporary
              comforts woven naturally into the historic architecture.
            </p>
            <p>
              Just fifty yards from the Esplanade streetcar, the home
              places you within easy reach of the French Quarter,
              celebrated restaurants, music, galleries, cafés, and the
              city&rsquo;s extraordinary architecture. Maison St. LaFleur
              is an invitation to slow down, look around, and experience
              New Orleans from within the character of a home built more
              than a century and a half ago.
            </p>
            <p>
              It is a house built for occasions — a bachelorette weekend
              with the run of the place, a small wedding or elopement
              beneath the balcony, or simply a reason to gather the people
              you love inside a mansion with a story of its own.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section}`}>
        <div className="wrap">
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Three Rooms, One House</h2>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/the-house#tour" className="btn btn-solid">
                Take the 3D Tour
              </Link>
              <Link href="/the-house" className="btn btn-line">
                See the Full House
              </Link>
            </div>
          </div>
          <div className={styles.roomGrid}>
            {rooms.map((room) => (
              <Link
                key={room.slug}
                href={`/the-house#${room.slug}`}
                className={styles.roomCard}
              >
                <div className={styles.roomArt}>
                  {room.image ? (
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      sizes="(min-width: 780px) 33vw, 100vw"
                      style={{ objectFit: "cover", objectPosition: "50% 30%" }}
                    />
                  ) : (
                    <BotanicalPattern id={`room-${room.slug}`} opacity={0.3} />
                  )}
                  <span className={styles.roomArtLabel}>{room.name}</span>
                </div>
                <div className={styles.roomBody}>
                  <h3>{room.name}</h3>
                  <p>{room.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.courtyardBanner}>
        <Image
          src="/images/courtyard-sofa.jpg"
          alt="The courtyard at Maison St. LaFleur, with a flower wall, string lights, and lounge seating"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "50% 40%" }}
        />
        <div className={styles.courtyardCaption}>
          <span className="kicker">The Courtyard</span>
          <p>An outdoor room of its own, shared by every balcony.</p>
        </div>
      </section>

      <section className={`${styles.testimonials}`}>
        <div className={`wrap ${styles.section}`}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>What Guests Say</h2>
            <span className="kicker">Real reviews, Airbnb</span>
          </div>
          <div className={styles.testimonialGrid}>
            {testimonials.map((t) => (
              <div key={t.name} className={styles.testimonial}>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <cite>
                  {t.name} — {t.context}
                </cite>
              </div>
            ))}
          </div>
          <div className={styles.celebrate}>
            <div className={styles.celebrateArt}>
              <Image
                src="/images/balcony-couple.jpg"
                alt="A couple celebrating on the balcony at Maison St. LaFleur"
                fill
                sizes="(min-width: 780px) 40vw, 100vw"
                style={{ objectFit: "cover", objectPosition: "50% 30%" }}
              />
            </div>
            <p className={styles.celebrateText}>
              Real weddings, real bachelorette parties, real reasons to
              raise a glass — Maison St. LaFleur has hosted them all.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.neighborhood}`}>
        <BotanicalPattern id="neighborhood-pattern" opacity={0.1} />
        <div className={`wrap ${styles.neighborhoodInner}`}>
          <div>
            <span className="kicker">The Neighborhood</span>
            <h2>Esplanade Avenue, on foot</h2>
            <p>
              A live-oak-lined boulevard connecting the French Quarter to
              the Faubourg Marigny and Bayou St. John — walkable to
              everything, removed from none of it.
            </p>
            <a
              href="https://www.neworleansbachelorette.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
              style={{ marginTop: 28, borderColor: "rgba(246,239,225,0.5)", color: "#f6efe1" }}
            >
              Read the Full Bachelorette Guide
            </a>
          </div>
          <ul className={styles.neighborhoodList}>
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

      <section className={`${styles.bookBand}`}>
        <div className="wrap">
          <span className="kicker">Reserve Directly</span>
          <h2>Book with us, skip the platform fees</h2>
          <p>
            Reach out directly for the best available rate, or book
            through Airbnb if you prefer — either way, {site.hosts} will
            be the ones welcoming you home.
          </p>
          <div className={styles.bookActions}>
            <Link href="/book" className="btn btn-solid">
              Check Availability
            </Link>
            <a
              href={site.airbnbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              View on Airbnb
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
