import Image from "next/image";
import { useEffect, useState } from "react";
import { Countdown } from "src/components/Countdown/Countdown.component";
import { Navigation } from "src/components/Navigation/Navigation.component";
import {
  H1,
  HeroSubText,
} from "src/components/Typography/Typography.component";
import styles from "./Hero.module.css";

const getRandomNumber = () => Math.floor(Math.random() * 9) + 1;

export const Hero = () => {
  const [imageNumber, setImageNumber] = useState<number | null>(null);

  useEffect(() => {
    setImageNumber(getRandomNumber());
  }, []);

  const handleOurStoryScroll = () => {
    document
      .querySelector("#our-story")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={styles.hero}>
      <div className={styles.borderCornerTopLeft} />
      <div className={styles.borderCornerTopRight} />
      <div className={styles.borderCornerBottomLeft} />
      <div className={styles.borderCornerBottomRight} />
      <Navigation />
      {imageNumber ? (
        <Image
          src={`/hero/${imageNumber}.jpg`}
          alt=""
          role="presentation"
          priority
          quality={100}
          fill
          sizes="100vw"
          className={styles.heroImage}
        />
      ) : null}
      <header className={styles.header}>
        <H1>Jen & Wade</H1>
        <HeroSubText>
          April 20th-22nd, 2024 <br /> Jupiter, FL
        </HeroSubText>
        <a className={styles.buttonLink} href="/rsvp">
          RSVP
        </a>
      </header>
      <button
        type="button"
        className={styles.pageArrow}
        onClick={handleOurStoryScroll}
        aria-label="Scroll to our story"
      >
        <Countdown
          color="light"
          animate={true}
          mode="since"
          ringLabel="SAID I DO"
        />
      </button>
    </div>
  );
};
