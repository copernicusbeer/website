import * as T from 'three';

/**
 * Wrap the two QR panels around the can and print the batch details.
 *
 * @param art - The bottle artwork.
 * @returns The texture for the can.
 */
const makeWrap = (art: HTMLCanvasElement) => {
  const sheet = document.createElement('canvas');
  sheet.width = 3072;
  sheet.height = 1440;
  const ctx = sheet.getContext('2d');

  if (!ctx) throw new Error('Cannot draw the label without a 2D context.');

  ctx.scale(3072 / 2520, 1440 / 1170);
  ctx.fillStyle = '#fffefa';
  ctx.fillRect(0, 0, 2520, 1170);

  for (const [x, w, dest, width] of [
    [0, 250, 1135, 250],
    [595, 802, 1450, 820],
    [1402, 810, 250, 820]
  ]) {
    ctx.drawImage(
      art,
      (x * art.width) / 2212,
      0,
      (w * art.width) / 2212,
      art.height,
      dest,
      0,
      width,
      1170
    );
  }

  for (const seam of [0, 2520]) {
    ctx.save();
    ctx.translate(seam - 166, 1110);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#191511';
    ctx.font = '25px Roboto';
    const lines = [
      'Ingredients: Water, Barley, Wheat, Oats, Hops,',
      'Yeast. Contains Gluten. Ingrediënten: Water,',
      'Gerst, Tarwe, Haver, Hop, Gist. Bevat Gluten.',
      'Batch N°5. Brewed at Bierbrouwerij Wentersch',
      'in Winterswijk. Best before 09/2024. A product',
      'of Copernicus Beer. Antwoordnummer 98191,',
      '1000 VA Amsterdam, The Netherlands.'
    ];

    lines.forEach((line, i) => ctx.fillText(line, 392, 95 + i * 28, 650));
    ctx.fillRect(550, 4, 154, 32);
    ctx.fillStyle = '#fff';
    ctx.fillText('N°5 - 0348', 560, 28);
    ctx.fillStyle = '#191511';
    ctx.font = '28px Roboto Mono';
    ctx.fillText('8 720938 176005', 20, 329);
    const digits = '8720938176005';
    const L = [
      '0001101',
      '0011001',
      '0010011',
      '0111101',
      '0100011',
      '0110001',
      '0101111',
      '0111011',
      '0110111',
      '0001011'
    ];

    const inverse = (str: string) =>
      str.replace(/[01]/g, (c) => (c === '1' ? '0' : '1'));

    const bars =
      '101' +
      [...digits.slice(1, 7)]
        .map((d, i) =>
          'LGLGGL'[i] === 'L'
            ? L[Number(d)]
            : inverse([...L[Number(d)]].reverse().join(''))
        )
        .join('') +
      '01010' +
      [...digits.slice(7)].map((d) => inverse(L[Number(d)])).join('') +
      '101';

    Array.from(bars).forEach((v, i) => {
      if (v === '1') ctx.fillRect(24 + 3.46 * i, 0, 3.55, 294);
    });

    ctx.restore();
  }

  const map = new T.CanvasTexture(sheet);
  map.anisotropy = 8;

  return map;
};

export default makeWrap;
