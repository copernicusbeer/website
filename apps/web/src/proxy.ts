import { hasLocale } from 'next-intl';
import createMiddleware from 'next-intl/middleware';
import { type NextRequest, NextResponse } from 'next/server';

import resolvePath from '@/app/_pages/utils/resolvePath';
import routing from '@/i18n/routing';

const localize = createMiddleware(routing);

/**
 * Resolve historical addresses before next-intl selects the language.
 *
 * @param request - Incoming page request.
 * @returns A locale redirect or the response for the requested page.
 */
const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const [, segment] = pathname.split('/');

  if (pathname === '/' || hasLocale(routing.locales, segment))
    return localize(request);

  if (/^\/copernicus-x-devilsshare\/?$/.test(pathname)) {
    const target = request.nextUrl.clone();

    target.pathname = '/beers/';
    target.hash = 'special';

    return NextResponse.redirect(target, 308);
  }

  const slug = resolvePath(segment);

  if (slug === undefined || !/^\/[^/]+\/?$/.test(pathname))
    return NextResponse.next();

  request.nextUrl.pathname = slug ? `/${slug}/` : '/';

  return localize(request);
};

export const config = {
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)'
};

export default proxy;
