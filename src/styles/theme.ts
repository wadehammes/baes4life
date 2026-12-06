const breakpoints = {
  tablet: "768px",
  laptop: "1120px",
} as const;

export const device = {
  tablet: `(min-width: ${breakpoints.tablet})`,
  laptop: `(min-width: ${breakpoints.laptop})`,
};
