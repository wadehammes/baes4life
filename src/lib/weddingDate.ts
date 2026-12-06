export const weddingDateMs = new Date(2024, 3, 21).getTime();

const dayMs = 1000 * 60 * 60 * 24;
const hourMs = 1000 * 60 * 60;
const minuteMs = 1000 * 60;

export interface MarriedDuration {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const getMarriedDuration = (now = Date.now()): MarriedDuration => {
  const difference = Math.max(0, now - weddingDateMs);

  return {
    days: Math.floor(difference / dayMs),
    hours: Math.floor((difference / hourMs) % 24),
    minutes: Math.floor((difference / minuteMs) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

export const formatMarriedDurationShort = ({
  days,
  hours,
  minutes,
  seconds,
}: MarriedDuration) =>
  `${days} days ${hours} hours ${minutes} minutes ${seconds} seconds`;
