import classNames from "classnames";
import type { Metadata } from "next";
import Link from "next/link";
import { mrsSaintDelafield, snPro } from "src/app/fonts";
import { HomeFooter } from "src/app/HomeFooter.client";
import { getMarriedDuration } from "src/lib/weddingDate";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Jen & Wade",
  description: "Jen and Wade.",
  openGraph: {
    title: "Jen & Wade",
    url: "https://www.jenandwade.com",
  },
};

export default function HomePage() {
  const marriedDuration = getMarriedDuration();

  return (
    <main className={classNames(styles.shell, snPro.variable, snPro.className)}>
      <article className={styles.intro} aria-labelledby="home-names">
        <h1 className={styles.names} id="home-names">
          <span className={styles.namePart}>Jen</span>
          <span className={classNames(styles.amp, mrsSaintDelafield.className)}>
            &amp;
          </span>
          <span className={styles.namePart}>Wade</span>
        </h1>
        <ul className={styles.list}>
          <li>
            <Link className={styles.listLink} href="mailto:us@jenandwade.com">
              us@jenandwade.com
            </Link>
          </li>
          <li>
            <Link className={styles.listLink} href="/wedding">
              Wedding site
            </Link>
          </li>
          <li>
            <Link
              className={styles.listLink}
              href="https://photos.app.goo.gl/DZc26XG6jqaJV5Kr7"
              target="_blank"
              rel="noopener noreferrer"
            >
              Wedding photos
            </Link>
          </li>
        </ul>
      </article>

      <HomeFooter initialDuration={marriedDuration} />
    </main>
  );
}
