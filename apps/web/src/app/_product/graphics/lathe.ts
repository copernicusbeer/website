import * as T from 'three';

/**
 * Revolve a section around the vertical axis.
 *
 * @param points - Height and radius pairs.
 * @param segments - The number of angular divisions.
 * @returns The surface geometry.
 */
const lathe = (points: number[][], segments = 160) => {
  const geo = new T.LatheGeometry(
    points.map(([y, r]) => new T.Vector2(r, y)),
    segments,
    -Math.PI
  );

  return geo;
};

export default lathe;
