import drawText from './drawText';

const letters: Record<string, string> = {
  C: 'M71 13L59 29C42 12 23 23 23 50C23 77 41 88 60 70L72 86C46 113 1 101 1 50C1 0 45 -13 71 13Z',
  O: 'M38 0C87 0 87 100 38 100C-11 100 -11 0 38 0ZM38 19C18 19 18 81 38 81C58 81 58 19 38 19Z',
  P: 'M6 2H38C84 2 84 68 39 68H27V98H6ZM27 20V50H37C56 50 56 20 37 20Z',
  E: 'M7 2H69V21H28V40H62V59H28V79H70V98H7Z',
  R: 'M5 2H38C75 2 82 44 58 59L76 98H52L37 65H26V98H5ZM26 20V47H37C56 47 56 20 37 20Z',
  N: 'M4 98V2H28L54 65L52 2H72V98H49L22 34L24 98Z',
  I: 'M5 2H71V20H49V80H71V98H5V80H27V20H5Z',
  U: 'M3 2H25V62C25 88 51 88 51 62V2H73V63C73 112 3 112 3 63Z',
  S: 'M71 12L60 28C45 14 25 17 25 27C25 40 73 35 73 69C73 101 31 111 1 85L14 69C29 85 51 84 51 72C51 58 4 63 4 30C4 0 43 -10 71 12Z'
};

/**
 * Print the wordmark and the product details.
 *
 * @param ctx - The print surface.
 * @returns Nothing.
 */
const drawType = (ctx: CanvasRenderingContext2D) => {
  ctx.save();
  ctx.translate(0, 1170);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#151411';

  for (const [i, letter] of [...'COPERNICUS'].entries()) {
    ctx.save();
    ctx.translate(53 + i * 87.2, 68);
    ctx.scale(1.02, 1);
    ctx.fill(new Path2D(letters[letter]), 'evenodd');
    ctx.restore();
  }

  ctx.font = '700 27px "Roboto Mono"';
  drawText(
    ctx,
    'IPA Craft Beer (Cont. ℮ 33 cl. Alc. 5,5% vol. Cat I)',
    63,
    212,
    850
  );

  ctx.font = '400 28px Roboto';
  const lines: [string, number, number][] = [
    [
      'Ingredients: Water, Barley, Wheat, Oats, Hops, Yeast. Contains Gluten.',
      54,
      1006
    ],
    [
      'Ingrediënten: Water, Gerst, Tarwe, Haver, Hop, Gist. Bevat Gluten.',
      54,
      982
    ],
    [
      'Batch N°9. Brewed at Bierbrouwerij Wentersch B.V. in Winterswijk.',
      110,
      960
    ],
    [
      'Best before 01/2025. A product of Copernicus Beer QR10 and QR14;',
      110,
      997
    ],
    ['Antwoordnummer 98191, 1000 VA Amsterdam, The Netherlands.', 110, 933]
  ];

  lines.forEach(([copy, left, width], i) =>
    drawText(ctx, copy, left, 389 + i * 44, width)
  );

  ctx.strokeStyle = '#151411';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(78, 467, 21, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fill(
    new Path2D(
      'M58 465Q78 437 92 467L82 462L86 473L72 466L76 473ZM97 469Q77 496 63 468L73 473L69 462L83 469L79 462Z'
    )
  );

  ctx.strokeRect(56, 515, 43, 43);
  ctx.stroke(
    new Path2D('M56 558L99 515M77 518V530L68 536V553H88V536L82 530V518Z')
  );

  ctx.restore();
};

export default drawType;
