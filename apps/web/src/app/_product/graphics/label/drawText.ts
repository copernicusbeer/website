/**
 * Fit a line of type and underline the allergens.
 *
 * @param ctx - The print surface.
 * @param copy - The label text.
 * @param left - The left edge.
 * @param top - The baseline.
 * @param width - The target width.
 * @returns Nothing.
 */
const drawText = (
  ctx: CanvasRenderingContext2D,
  copy: string,
  left: number,
  top: number,
  width: number
) => {
  ctx.save();
  ctx.translate(left, top);
  ctx.scale(width / ctx.measureText(copy).width, 1);
  ctx.fillText(copy, 0, 0);

  for (const match of copy.matchAll(/Barley|Wheat|Gluten|Gerst|Tarwe/g)) {
    const x = ctx.measureText(copy.slice(0, match.index)).width;
    ctx.fillRect(x, 3, ctx.measureText(match[0]).width, 1.4);
  }

  ctx.restore();
};

export default drawText;
