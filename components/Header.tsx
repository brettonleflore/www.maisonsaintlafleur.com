import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.row}`}>
        <Link href="/" className={styles.mark}>
          Maison St. LaFleur
        </Link>
        <nav className={styles.nav}>
          <Link href="/the-house">The House</Link>
          <Link href="/guide">Neighborhood</Link>
          <Link href="/book" className={styles.cta}>
            Book Your Stay
          </Link>
        </nav>
      </div>
    </header>
  );
}
