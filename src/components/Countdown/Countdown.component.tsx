import classNames from "classnames";
import Image from "next/image";
import { useId } from "react";
import { useWeddingTimer, type WeddingTimerMode } from "src/hooks/useCountdown";
import styles from "./Countdown.module.css";

interface CountdownProps {
  color: "light" | "dark";
  animate: boolean;
  mode?: WeddingTimerMode;
  ringLabel?: string;
}

export const Countdown = ({
  color = "light",
  animate = true,
  mode = "until",
  ringLabel = "SAY I DO",
}: CountdownProps) => {
  const durationLabel = useWeddingTimer(mode);
  const circlePathId = useId();

  return (
    <time
      className={classNames(styles.countdown, animate && styles.animate)}
      suppressHydrationWarning
    >
      <svg
        viewBox="0 0 100 100"
        width="100"
        height="100"
        aria-hidden
        className={styles.ring}
      >
        <defs>
          <path
            id={circlePathId}
            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          />
        </defs>
        <text fontSize="10" fill={color === "light" ? "white" : "black"}>
          <textPath href={`#${circlePathId}`}>
            {ringLabel} {durationLabel}
          </textPath>
        </text>
      </svg>
      <Image
        src={`/icons/monstera-${color}.svg`}
        height={48}
        width={48}
        alt=""
        role="presentation"
      />
    </time>
  );
};
