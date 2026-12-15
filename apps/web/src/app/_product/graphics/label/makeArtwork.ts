import QRCode from 'qrcode';
import '@fontsource/roboto/latin-400.css';
import '@fontsource/roboto-mono/latin-700.css';

import LABEL_CODES from '@/app/_content/data/labelCodes';

import drawType from './drawType';

/**
 * Wait for the fonts and portrait before drawing the label.
 *
 * @returns The artwork for the bottle and can.
 */
const makeArtwork = async () => {
  const portrait = new Image();
  portrait.src = '/images/logo.png';
  await Promise.all([
    portrait.decode(),
    document.fonts.load('700 27px "Roboto Mono"'),
    document.fonts.load('400 28px Roboto')
  ]);

  const sheet = document.createElement('canvas');
  sheet.width = 3932;
  sheet.height = 2080;
  const ctx = sheet.getContext('2d');

  if (!ctx) throw new Error('Cannot draw the label without a 2D context.');

  ctx.scale(sheet.width / 2212, sheet.height / 1170);
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, 2212, 1170);
  drawType(ctx);
  ctx.drawImage(portrait, 32, 49, 164, 164);
  ctx.fillStyle = '#0a0907';

  for (const [i, { code }] of LABEL_CODES.entries()) {
    const qr = QRCode.create(window.location.origin + '/qr' + code + '/', {
      errorCorrectionLevel: 'M'
    }).modules;

    const x0 = 614 + 269 * Math.floor(i / 4),
      y0 = 54 + 277 * (i % 4);

    const step = 232 / qr.size;
    for (let y = 0; y < qr.size; y++)
      for (let x = 0; x < qr.size; x++) {
        if (qr.get(y, x))
          ctx.fillRect(x0 + x * step, y0 + y * step, step + 0.35, step + 0.35);
      }
  }

  return sheet;
};

export default makeArtwork;
