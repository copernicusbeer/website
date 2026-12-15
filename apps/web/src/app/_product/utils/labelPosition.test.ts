import { expect, it } from 'vitest';

import labelPosition from './labelPosition';

it('maps the 24 codes to separate tiles in print order', () => {
  const tiles = Array.from({ length: 24 }, (_, index) =>
    labelPosition(index + 1).tile.join(',')
  );

  expect(new Set(tiles).size).toBe(24);
  expect(labelPosition(1).tile).toEqual([730, 170]);
  expect(labelPosition(5).tile).toEqual([999, 170]);
  expect(labelPosition(24).tile).toEqual([2075, 1001]);
});
