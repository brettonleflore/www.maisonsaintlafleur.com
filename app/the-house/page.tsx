import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BotanicalPattern from "@/components/BotanicalPattern";
import MatterportTour from "@/components/MatterportTour";
import { rooms, site } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "The House",
  description:
    "A boutique mansion on Esplanade Avenue at the edge of the French Quarter — private balconies, a courtyard, and Parisian-inspired interiors, sleeping up to 8 guests.",
};

const amenities = [
  "Private balconies",
  "Courtyard access",
  "Central air & heat",
  "Full kitchen, stocked",
  "High-speed WiFi",
  "In-unit washer/dryer",
  "Off-street parking",
  "Welcome cocktail setup",
  "Dedicated workspace",
  "Smart lock, self check-in",
  "Iron & ironing board",
  "Hair dryers, linens & towels",
];

export default function TheHouse() {
  return (
    <>
      <section className={styles.hero}>
        <div className="wrap">
          <span className="kicker">Sleeps {site.maxGuests} · {site.bedrooms} bedrooms · {site.baths} baths</span>
          <h1 className={styles.heroTitle}>The House</h1>
          <p className={styles.heroDek}>
            Built in 1861, Maison St. LaFleur is a boutique mansion on
            Esplanade Avenue at the edge of the French Quarter, where the
            grandeur of old New Orleans meets Parisian-inspired interiors,
            modern comforts, and an eclectic mix of vintage and
            contemporary design.
          </p>
          <ul className={styles.amenities}>
            {amenities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="tour" className={styles.tour}>
        <div className="wrap">
          <span className="kicker">See Every Room</span>
          <h2 className={styles.tourTitle}>Walk Through in 3D</h2>
          <p className={styles.tourDek}>
            Drag, scroll, and explore the entire house — every bedroom,
            the parlor, the courtyard — before you ever book a flight.
          </p>
        </div>
        <div className="wrap">
          <MatterportTour
            url={site.matterportUrl}
            title="Maison St. LaFleur — 3D Walkthrough"
          />
        </div>
      </section>

      <section className={styles.banner}>
        <Image
          src="/images/hallway-wallpaper.jpg"
          alt="Hand-painted floral mural wallpaper in the entry hall at Maison St. LaFleur, with the original staircase"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "50% 40%" }}
        />
      </section>

      {rooms.map((room, i) => (
        <section
          key={room.slug}
          id={room.slug}
          className={`${styles.room}`}
        >
          <div className={`wrap ${styles.roomGrid}`}>
            <div className={styles.roomArt}>
              {room.image ? (
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  sizes="(min-width: 860px) 50vw, 100vw"
                  style={{ objectFit: "cover", objectPosition: "50% 25%" }}
                />
              ) : (
                <BotanicalPattern id={`house-${room.slug}`} opacity={0.32} />
              )}
              <span className={styles.roomArtLabel}>{room.name}</span>
            </div>
            <div className={styles.roomText}>
              <span className={styles.roomNum}>
                Room {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className={styles.roomName}>{room.name}</h2>
              <p>{room.description}</p>
              <p>{room.detail}</p>
              {room.slug === "esplanade-suite" && (
                <div className={styles.roomThumbs}>
                  <div className={styles.roomThumb}>
                    <Image
                      src="/images/esplanade-suite-angle.jpg"
                      alt="The Esplanade Suite, with its antique mirror and fireplace"
                      fill
                      sizes="20vw"
                      style={{ objectFit: "cover", objectPosition: "50% 30%" }}
                    />
                  </div>
                  <div className={styles.roomThumb}>
                    <Image
                      src="/images/nightstand-detail.jpg"
                      alt="A bedside detail in the Esplanade Suite"
                      fill
                      sizes="20vw"
                      style={{ objectFit: "cover", objectPosition: "50% 30%" }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className={styles.room}>
        <div className={`wrap ${styles.roomGrid}`}>
          <div className={styles.roomArt}>
            <Image
              src="/images/parlor-wide.jpg"
              alt="The double parlor at Maison St. LaFleur, with blush velvet seating and an antique gold mirror"
              fill
              sizes="(min-width: 860px) 50vw, 100vw"
              style={{ objectFit: "cover", objectPosition: "50% 35%" }}
            />
          </div>
          <div className={styles.roomText}>
            <span className={styles.roomNum}>The Parlor</span>
            <h2 className={styles.roomName}>Two Rooms, Open to Each Other</h2>
            <p>
              A double parlor in the classic New Orleans style — pocket
              doors, soaring ceilings, and a matched pair of antique
              mirrors over working fireplaces. Blush velvet on one side,
              cream boucle on the other, both made for a crowd with a
              glass in hand.
            </p>
            <div className={styles.roomThumbs}>
              <div className={styles.roomThumb}>
                <Image
                  src="/images/parlor-cream.jpg"
                  alt="The other side of the double parlor, with cream boucle seating"
                  fill
                  sizes="20vw"
                  style={{ objectFit: "cover", objectPosition: "50% 35%" }}
                />
              </div>
              <div className={styles.roomThumb}>
                <Image
                  src="/images/parlor-mural-detail.jpg"
                  alt="A hand-painted floral mural above the console table in the parlor"
                  fill
                  sizes="20vw"
                  style={{ objectFit: "cover", objectPosition: "50% 30%" }}
                />
              </div>
              <div className={styles.roomThumb}>
                <Image
                  src="/images/living-dining.jpg"
                  alt="The dining area at Maison St. LaFleur"
                  fill
                  sizes="20vw"
                  style={{ objectFit: "cover", objectPosition: "50% 35%" }}
                />
              </div>
              <div className={styles.roomThumb}>
                <Image
                  src="/images/reading-nook.jpg"
                  alt="A reading nook with a gallery wall and record player"
                  fill
                  sizes="20vw"
                  style={{ objectFit: "cover", objectPosition: "50% 35%" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.room}>
        <div className={`wrap ${styles.roomGrid}`}>
          <div className={styles.roomArt}>
            <Image
              src="/images/kitchen.jpg"
              alt="The kitchen at Maison St. LaFleur, with marble counters, brass fixtures, and exposed brick"
              fill
              sizes="(min-width: 860px) 50vw, 100vw"
              style={{ objectFit: "cover", objectPosition: "50% 40%" }}
            />
          </div>
          <div className={styles.roomText}>
            <span className={styles.roomNum}>The Kitchen</span>
            <h2 className={styles.roomName}>Fully Stocked, Genuinely Used</h2>
            <p>
              Marble counters, brass fixtures, and a wall of original
              exposed brick — a full kitchen for the morning coffee run,
              the day-after brunch, or the welcome cocktails poured
              before anyone heads out the door.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.room}>
        <div className={`wrap ${styles.roomGrid}`}>
          <div className={styles.roomArt}>
            <Image
              src="/images/courtyard-lounge.jpg"
              alt="The courtyard at Maison St. LaFleur, with a flower wall and lounge seating"
              fill
              sizes="(min-width: 860px) 50vw, 100vw"
              style={{ objectFit: "cover", objectPosition: "50% 35%" }}
            />
          </div>
          <div className={styles.roomText}>
            <span className={styles.roomNum}>The Courtyard</span>
            <h2 className={styles.roomName}>An Outdoor Room of Its Own</h2>
            <p>
              Tucked behind the house and shared by every bedroom&rsquo;s
              balcony, the courtyard is where mornings start slow and
              nights don&rsquo;t want to end — string lights, greenery,
              and enough seating for the whole party to gather with a
              drink in hand.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.note}`}>
        <div className="wrap">
          <span className="kicker">Ready to see it in person?</span>
          <h2>Come for the architecture. Stay for the atmosphere.</h2>
          <p>
            The full photo tour lives on our Airbnb listing today — the
            direct booking gallery here is on its way. In the meantime,
            reach out and {site.hosts} will happily walk you through
            every room.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/book" className="btn btn-solid">
              Check Availability
            </Link>
            <a
              href={site.airbnbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              See Photos on Airbnb
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
