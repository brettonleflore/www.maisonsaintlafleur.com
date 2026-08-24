import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className={styles.mark}>Maison St. LaFleur</p>
          <p className={styles.addr}>
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region}{" "}
            {site.address.postalCode}
          </p>
        </div>
        <nav className={styles.links}>
          <Link href="/the-house">The House</Link>
          <Link href="/guide">Neighborhood</Link>
          <Link href="/book">Book Your Stay</Link>
          <a href={site.airbnbUrl} target="_blank" rel="noopener noreferrer">
            View on Airbnb
          </a>
        </nav>
        <p className={styles.meta}>
          Built {site.builtYear} · Hosted by {site.hosts}
        </p>
      </div>
    </footer>
  );
}
