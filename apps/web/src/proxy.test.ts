import { NextRequest } from 'next/server';
import { expect, it } from 'vitest';

import aliases from '@/app/_pages/data/aliases';
import paths from '@/app/_pages/data/paths';

import proxy from './proxy';

it('redirects every unprefixed address to the selected language and keeps the query', () => {
  for (const slug of ['', ...paths, 'beers', ...Object.keys(aliases)]) {
    const target = Object.hasOwn(aliases, slug) ? aliases[slug] : slug;
    const url = new URL('https://example.com/?qr=09&utm_source=label');

    if (slug) url.pathname = '/' + slug + '/';

    const response = proxy(
      new NextRequest(url, { headers: { 'accept-language': 'en-US' } })
    );

    expect(response.status).toBe(307);
    const location = new URL(response.headers.get('location') ?? '');
    expect(location.pathname.replace(/\/$/, '')).toBe(
      target ? '/en/' + target : '/en'
    );

    expect(location.search).toBe(url.search);
  }
});

it('keeps the original collaboration link independent of language choice', () => {
  const request = new NextRequest(
    'https://example.com/copernicus-x-devilsshare/?source=label'
  );
  const response = proxy(request);

  expect(response.status).toBe(308);
  expect(response.headers.get('location')).toBe(
    'https://example.com/beers/?source=label#special'
  );
});

it('defaults to Dutch and honors the saved language before the browser language', () => {
  const url = 'https://example.com/beers/';
  const fallback = proxy(new NextRequest(url));
  expect(fallback.headers.get('location')).toMatch(/\/nl\/beers\/?$/);
  const preferred = proxy(
    new NextRequest(url, {
      headers: { cookie: 'copernicus.locale=en', 'accept-language': 'nl' }
    })
  );

  expect(preferred.headers.get('location')).toMatch(/\/en\/beers\/?$/);
});

it.each(['/nl/qr01/', '/en/', '/not-found/', '/qr01/extra/'])(
  'does not redirect %s',
  (path) => {
    expect(
      proxy(new NextRequest('https://example.com' + path)).headers.has(
        'location'
      )
    ).toBe(false);
  }
);

it('only stores a preference if the page language differs from the browser language', () => {
  const headers = { 'accept-language': 'nl-NL' };
  const initial = proxy(
    new NextRequest('https://example.com/nl/', { headers })
  );

  expect(initial.cookies.has('copernicus.locale')).toBe(false);
  const switched = proxy(
    new NextRequest('https://example.com/en/', { headers })
  );

  expect(switched.cookies.get('copernicus.locale')).toMatchObject({
    value: 'en',
    maxAge: 31536000,
    sameSite: 'lax'
  });
});
