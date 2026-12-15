import bottleProfile from './bottleProfile';

/**
 * Interpolate the outer wall between two profile points.
 *
 * @param y - The height above the base.
 * @returns The radius of the glass.
 */
const radius = (y: number) => {
  const profile = bottleProfile;
  y = Math.max(0.001, Math.min(y, 7.59));
  const i = profile.findIndex((p) => p[0] >= y);
  const [a, r] = profile[i - 1],
    [b, s] = profile[i];

  return r + ((s - r) * (y - a)) / (b - a);
};

export default radius;
