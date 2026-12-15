interface Layout {
  w: number;
  h: number;
  m: boolean;
  sections: HTMLElement[];
  qrAngle: number;
}

/**
 * Fit the seven bottle poses to the available space.
 *
 * @param layout - Viewport dimensions, compact mode, sections and QR rotation.
 * @returns Horizontal and vertical offsets, height, tilt and turn for each
 *   pose.
 */
const getFrames = ({ w, h, m, sections, qrAngle }: Layout) => {
  const frames = [
    [0, -0.017, Math.min(0.79 * h, 1.08 * w), -0.235, -0.56],
    [0.226, -0.012, 0.769 * h, 0.125, -0.45],
    [-0.092, -0.041, Math.min(0.69 * h, 0.51 * w), -0.14, -1.38],
    [0.13, -0.035, Math.min(0.73 * h, 0.68 * w), 0, -0.51],
    [0.243, 0.205, Math.min(1.46 * h, 1.4 * w), 0.012, qrAngle],
    [0.22, -0.04, 0.48 * h, 0, -4.5],
    [0, -0.045, Math.min(0.66 * h, 0.521 * w), 0, -6.69]
  ];

  if (m) {
    frames[0] = [0, 0.01, Math.min(0.5 * h, 1.08 * w), -0.245, -0.56];
    for (let j = 1; j < frames.length; j++) {
      const textTop = sections[j].querySelector('article')?.offsetTop ?? h;
      const gap = Math.min(42, h * 0.045);
      const space = Math.max(90, textTop - 80 - gap);
      const size =
        j === 4
          ? Math.min(space * 2, w * 2.7)
          : Math.max(90, space * (j === 6 ? 0.696 : j === 3 ? 0.94 : 0.855));

      const center =
        j === 4
          ? 80 + space - size * 0.48
          : 80 + space * (j === 6 ? 0.586 : 0.5);

      frames[j].splice(0, 3, j === 2 ? -0.253 : 0, 0.5 - center / h, size);
    }
  }

  if (m) frames[3][0] = (-0.134 * frames[3][2]) / w;

  return frames;
};

export default getFrames;
