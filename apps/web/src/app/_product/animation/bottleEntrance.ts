/**
 * Ease the bottle into its resting pose.
 *
 * @param seconds - Time since the product appeared, in seconds.
 * @returns Rotation in radians and offsets relative to the bottle height.
 */
const bottleEntrance = (seconds: number) => {
  const remaining =
    (1 - Math.min(1, Math.max(0, (seconds - 0.09) / 1.36))) ** 3;

  return {
    remaining,
    tilt: 0.11 * remaining,
    lift: -0.105 * remaining,
    scale: 1 - 0.11 * remaining,
    turn: -0.85 * remaining
  };
};

export default bottleEntrance;
