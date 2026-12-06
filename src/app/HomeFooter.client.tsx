"use client";

import { useEffect, useState } from "react";
import {
  formatMarriedDurationShort,
  getMarriedDuration,
  type MarriedDuration,
} from "src/lib/weddingDate";
import styles from "./page.module.css";

interface HomeFooterProps {
  initialDuration: MarriedDuration;
}

export const HomeFooter = ({ initialDuration }: HomeFooterProps) => {
  const [duration, setDuration] = useState(initialDuration);

  useEffect(() => {
    const tick = () => setDuration(getMarriedDuration());

    tick();
    const interval = window.setInterval(tick, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <footer className={styles.footer}>
      <p
        className={styles.footerText}
        aria-live="polite"
        suppressHydrationWarning
      >
        Happily married for {formatMarriedDurationShort(duration)}
      </p>
    </footer>
  );
};
