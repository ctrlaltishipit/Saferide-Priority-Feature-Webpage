/* The SafeRide Priority mark: a shield outline with a #276EF1 dot, on a
   rounded square. Geometry is the brand artwork, kept exactly as drawn in
   saferide-icon-light.svg and saferide-icon-dark.svg. Box: 0 0 190 190.
   "light" is the version for light grounds (black square, white shield);
   "dark" is the version for dark grounds (white square, black shield). */
export const MARK_VIEWBOX = "0 0 190 190";

export const MARK_BLUE = "#276EF1";

export const MARK = {
  light: {
    rect: { x: 0, y: 0, width: 190, height: 190, rx: 42, fill: "#000000" },
    shield: {
      d: "M95 40 l42 16.5 v28.5 c0 27.5 -18 50 -42 60.5 c-24 -10.5 -42 -33 -42 -60.5 v-28.5 z",
      stroke: "#FFFFFF",
      strokeWidth: 11,
    },
    dot: { cx: 103, cy: 70, r: 12.5 },
  },
  dark: {
    rect: { x: 15, y: 15, width: 160, height: 160, rx: 38, fill: "#FFFFFF" },
    shield: {
      d: "M95 45 l38 15 v26 c0 25 -16.5 45.5 -38 55 c-21.5 -9.5 -38 -30 -38 -55 v-26 z",
      stroke: "#000",
      strokeWidth: 10,
    },
    dot: { cx: 102, cy: 72, r: 11 },
  },
} as const;
