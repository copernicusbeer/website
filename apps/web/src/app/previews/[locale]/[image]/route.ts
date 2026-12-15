import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ImageResponse } from 'next/og';
import { createElement } from 'react';
import sharp from 'sharp';

import OWNER_COUNT from '@/app/_content/data/owners';
import Preview from '@/app/_seo/components/Preview';
import slugs from '@/app/_seo/data/slugs';
import getPageCopy from '@/app/_seo/utils/getPageCopy';
import routing from '@/i18n/routing';

export const dynamicParams = false;

export const generateStaticParams = () =>
  routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, image: (slug || 'home') + '.png' }))
  );

export const GET = async (
  _request: Request,
  { params }: RouteContext<'/previews/[locale]/[image]'>
) => {
  const { locale, image } = await params;
  if (!hasLocale(routing.locales, locale))
    return new Response(null, { status: 404 });

  const slug = image === 'home.png' ? '' : image.slice(0, -4);
  const home = !slug;
  const pair = slug === 'beers' || slug === 'order';
  const dark = slug.startsWith('qr') || slug === 'manifest';
  const [{ title }, t, font, mono, product] = await Promise.all([
    getPageCopy(locale, slug),
    getTranslations({ locale }),
    readFile(
      join(
        process.cwd(),
        'node_modules/@fontsource/anton/files/anton-latin-400-normal.woff'
      )
    ),
    readFile(
      join(
        process.cwd(),
        'node_modules/@fontsource/roboto-mono/files/roboto-mono-latin-500-normal.woff'
      )
    ),
    sharp(
      join(process.cwd(), 'public/images', pair ? 'pair.webp' : 'fallback.webp')
    )
      .png()
      .toBuffer()
  ]);
  const [primary, secondary] = title.split(' · ');
  const artwork = 'data:image/png;base64,' + product.toString('base64');
  const label =
    secondary ||
    (pair
      ? t('Hero.beer')
      : t('Hero.brand') + ' ' + t('Hero.owners', { count: OWNER_COUNT }));

  return new ImageResponse(
    createElement(Preview, {
      title: home ? t('Hero.beer') : primary,
      artwork,
      label,
      home,
      pair,
      dark
    }),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Anton', data: font, weight: 400 },
        { name: 'Mono', data: mono, weight: 500 }
      ]
    }
  );
};
