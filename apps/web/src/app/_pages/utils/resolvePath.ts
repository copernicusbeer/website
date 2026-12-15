import aliases from '@/app/_pages/data/aliases';
import paths from '@/app/_pages/data/paths';

/**
 * Resolve printed and historical addresses to the corresponding page.
 *
 * @param segment - The first segment after the domain.
 * @returns The local slug, or undefined for unknown paths.
 */
const resolvePath = (segment: string) =>
  Object.hasOwn(aliases, segment)
    ? aliases[segment]
    : segment === 'beers' || paths.includes(segment)
      ? segment
      : undefined;

export default resolvePath;
