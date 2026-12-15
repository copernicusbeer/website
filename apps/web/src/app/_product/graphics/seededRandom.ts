/**
 * Keep condensation and foam consistent between renders.
 *
 * @param seed - The initial state.
 * @returns A reproducible random number source.
 */
const seededRandom = (seed: number) => () =>
  (seed = (seed * 16807) % 2147483647) / 2147483647;

export default seededRandom;
