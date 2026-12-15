/**
 * Locate one of the printed codes in the six columns of the label.
 *
 * @param code - Code number, starting at one.
 * @returns The row, column and texture coordinates.
 */
const labelPosition = (code: number) => {
  const column = Math.floor((code - 1) / 4);
  const row = (code - 1) % 4;

  return { column, row, tile: [730 + column * 269, 170 + 277 * row] as const };
};

export default labelPosition;
