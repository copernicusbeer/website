import { expect, it } from 'vitest';

import paths from '@/app/_pages/data/paths';

import resolvePath from './resolvePath';

it('keeps all printed QR addresses', () => {
  for (let n = 1; n <= 24; n++) {
    const slug = 'qr' + String(n).padStart(2, '0');
    expect(resolvePath(slug)).toBe(slug);
  }
});

it.each([
  ['drink-here', 'venues'],
  ['holders', 'qr'],
  ['privacypolicy', 'privacy'],
  ['qr-paginas', 'qr'],
  ['cbbp', 'about'],
  ['manifest', 'manifest'],
  ['order-pickup', 'order']
])('keeps the original /%s/ address', (address, target) => {
  expect(resolvePath(address)).toBe(target);
  expect(paths).toContain(target);
});

it('leaves invalid addresses for the 404 page', () => {
  for (const address of [
    'qr00',
    'qr25',
    'unknown',
    'events',
    'nfc25',
    'faq',
    'manifesto',
    'brewing',
    'owners',
    'constructor'
  ])
    expect(resolvePath(address)).toBeUndefined();
});
