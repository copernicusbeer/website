const packs = [
  {
    id: 'ipa-beer',
    name: 'IPA',
    unit: 'bottles',
    size: 24,
    cents: 5500,
    deposit: 0
  },
  {
    id: 'ipa-can',
    name: 'IPA',
    unit: 'cans',
    size: 24,
    cents: 6000,
    deposit: 360
  },
  {
    id: 'zero',
    name: '0.0',
    unit: 'bottles',
    size: 24,
    cents: 5500,
    deposit: 0
  },
  {
    id: 'special',
    name: 'Devil’s Share',
    unit: 'single',
    size: 1,
    cents: 1000,
    deposit: 0
  }
] as const;

export default packs;
