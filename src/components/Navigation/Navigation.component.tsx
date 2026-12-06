import Link from "next/link";
import styles from "./Navigation.module.css";

export const Navigation = () => {
  return (
    <ul className={styles.list}>
      <li>
        <Link className={styles.link} href="/wedding#details">
          Details
        </Link>
      </li>
      <li>
        <Link className={styles.link} href="/wedding#registry">
          Registry
        </Link>
      </li>
      <li>
        <a
          className={styles.link}
          href="https://www.zola.com/wedding/jenandwade/rsvp"
        >
          RSVP ↗
        </a>
      </li>
    </ul>
  );
};
