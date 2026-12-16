import chapters from '@/app/_landing/data/chapters';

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
  const story = [0.226, -0.012, 0.769 * h, 0.125, -0.45];
  const drink = [0, -0.045, Math.min(0.66 * h, 0.521 * w), 0, -6.69];
  const poses = {
    story,
    collective: story,
    ipa: [0.13, -0.035, Math.min(0.73 * h, 0.68 * w), 0, -0.51],
    label: [0.243, 0.205, Math.min(1.46 * h, 1.4 * w), 0.012, qrAngle],
    manifest: [...drink]
  };
  const frames = [
    [0, -0.017, Math.min(0.79 * h, 1.08 * w), -0.235, -0.56],
    ...chapters.map((id) => poses[id]),
    drink
  ];

  if (m) {
    frames[0] = [0, 0.01, Math.min(0.5 * h, 1.08 * w), -0.245, -0.56];
    for (let j = 1; j < frames.length; j++) {
      const id = sections[j].id;
      if (id === 'collective' || id === 'manifest') continue;

      const textTop = sections[j].querySelector('article')?.offsetTop ?? h;
      const gap = Math.min(42, h * 0.045);
      const space = Math.max(90, textTop - 80 - gap);
      const size =
        id === 'label'
          ? Math.min(space * 2, w * 2.7)
          : Math.max(
              90,
              space * (id === 'drink' ? 0.696 : id === 'ipa' ? 0.94 : 0.855)
            );

      const center =
        id === 'label'
          ? 80 + space - size * 0.48
          : 80 + space * (id === 'drink' ? 0.586 : 0.5);

      const x = id === 'ipa' ? (-0.134 * size) / w : 0;
      frames[j].splice(0, 3, x, 0.5 - center / h, size);
    }
  }

  poses.manifest[1] = drink[1] + 0.36;
  poses.manifest[2] = drink[2];

  return frames;
};

export default getFrames;
