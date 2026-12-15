import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { hasLocale } from 'next-intl';
import { ImageResponse } from 'next/og';
import { createElement } from 'react';

import Preview from '@/app/_seo/components/Preview';
import origin from '@/app/_seo/data/origin';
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
  const [{ title }, font, logo] = await Promise.all([
    getPageCopy(locale, slug),
    readFile(
      join(
        process.cwd(),
        'node_modules/@fontsource/anton/files/anton-latin-400-normal.woff'
      )
    ),
    readFile(join(process.cwd(), 'public/images/logo.png'))
  ]);
  const [primary, secondary] = title.split(' · ');
  const portrait = 'data:image/png;base64,' + logo.toString('base64');
  const heading = slug ? primary : secondary.replace(', ', ',\n');
  const label =
    ((slug && secondary) || new URL(origin).hostname.replace(/^www\./, '')) +
    '   /   ' +
    locale;

  return new ImageResponse(
    createElement(Preview, { title: heading, portrait, label }),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'Anton', data: font, weight: 400 }]
    }
  );
};
