import resolvePath from './resolvePath';

/**
 * Keep the same page when the visitor changes the language.
 *
 * @param pathname - The current path without the query or fragment.
 * @param locale - The selected language.
 * @returns The localized path with a trailing slash.
 */
const localizePath = (pathname: string, locale: string) => {
  const [, segment, slug] = pathname.split('/');
  const destination = resolvePath(segment) ?? slug;

  return `/${locale}/${destination ? destination + '/' : ''}`;
};

export default localizePath;
