import { useEffect, useState } from "react";
import { weddingDateMs } from "src/lib/weddingDate";

interface DurationParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const emptyDuration: DurationParts = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
};

const durationParts = (elapsedMs: number): DurationParts => {
  const difference = Math.max(0, elapsedMs);

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

const formatDuration = (parts: DurationParts) => {
  const days = `${parts.days.toString().padStart(2, "0")} days`;
  const hours = `${parts.hours.toString().padStart(2, "0")} hours`;
  const minutes = `${parts.minutes.toString().padStart(2, "0")} minutes`;
  const seconds = `${parts.seconds.toString().padStart(2, "0")} seconds`;

  return `${days} ${hours} ${minutes} ${seconds}`;
};

export type WeddingTimerMode = "until" | "since";

export const useWeddingTimer = (mode: WeddingTimerMode) => {
  const [duration, setDuration] = useState<DurationParts>(emptyDuration);

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const elapsed =
        mode === "since" ? now - weddingDateMs : weddingDateMs - now;

      setDuration(durationParts(elapsed));
    };

    tick();
    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, [mode]);

  return formatDuration(duration);
};
