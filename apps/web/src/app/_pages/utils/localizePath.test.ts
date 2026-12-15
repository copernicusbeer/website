import { expect, it } from 'vitest';

import aliases from '@/app/_pages/data/aliases';
import paths from '@/app/_pages/data/paths';

import localizePath from './localizePath';

it.each(['/', '/nl/', '/en', '/join-the-revolution/'])(
  'keeps the home page at %s',
  (path) => {
    expect(localizePath(path, 'en')).toBe('/en/');
  }
);

it('keeps localized pages and printed labels in both languages', () => {
  for (const slug of [...paths, 'beers']) {
    expect(localizePath('/nl/' + slug + '/', 'en')).toBe('/en/' + slug + '/');
    expect(localizePath('/en/' + slug, 'nl')).toBe('/nl/' + slug + '/');
  }
});

it('uses the canonical slug for historical paths', () => {
  for (const [alias, slug] of Object.entries(aliases)) {
    expect(localizePath('/' + alias + '/', 'en')).toBe(
      slug ? '/en/' + slug + '/' : '/en/'
    );
  }
});
