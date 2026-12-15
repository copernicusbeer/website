import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import LABEL_CODES from '@/app/_content/data/labelCodes';
import ownerProfiles from '@/app/_owners/data/ownerProfiles';
import TextLink from '@/app/_ui/components/TextLink';
import twMerge from '@/app/_ui/utils/twMerge';

interface Props {
  locale: Locale;
  index: number;
}

const OwnerNavigation = async ({ locale, index }: Props) => {
  const t = await getTranslations({ locale, namespace: 'Owners' });
  const home = '/' + locale + '/';

  return (
    <nav
      className="mt-16 grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-x-0 border-y border-solid border-ink/25 py-6 compact:mt-8 compact:py-4"
      aria-label={t('all')}
    >
      <TextLink
        href={home + 'qr/#owner-' + LABEL_CODES[index].code}
        direction="none"
        className="col-start-2 row-start-1 text-base compact:text-sm"
      >
        {t('all')}
      </TextLink>
      {([-1, 1] as const).map((step) => {
        const { code, defaultOwner } =
          LABEL_CODES[(index + step + LABEL_CODES.length) % LABEL_CODES.length];

        const name = ownerProfiles[defaultOwner].name;
        const previous = step === -1;

        return (
          <TextLink
            key={code}
            direction={previous ? 'left' : 'right'}
            rel={previous ? 'prev' : 'next'}
            href={home + 'qr' + code + '/'}
            className={twMerge(
              previous
                ? 'col-start-1 justify-self-start'
                : 'col-start-3 justify-self-end text-right',
              'row-start-1 text-base tracking-tight compact:text-sm'
            )}
          >
            <span className="sr-only">
              {t(previous ? 'previous' : 'next')}{' '}
            </span>{' '}
            #{code}
            {name && <span className="compact:hidden">{' · ' + name}</span>}
          </TextLink>
        );
      })}
    </nav>
  );
};

export default OwnerNavigation;
