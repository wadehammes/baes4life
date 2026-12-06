import classNames from "classnames";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { snPro } from "src/app/fonts";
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
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Site">
          <Link className={styles.logo} href="/" aria-label="Jen and Wade home">
            <Image
              className={styles.logoMark}
              src="/icons/monstera-light.svg"
              alt=""
              width={48}
              height={48}
              priority
            />
          </Link>
          <span className={styles.navSep} aria-hidden />
          <Link className={styles.navLink} href="/wedding">
            wedding
          </Link>
        </nav>
      </header>

      <div className={styles.center}>
        <h1 className={styles.names}>Jen &amp; Wade</h1>
        <a className={styles.email} href="mailto:us@jenandwade.com">
          us@jenandwade.com
        </a>
      </div>

      <HomeFooter initialDuration={marriedDuration} />
    </main>
  );
}
