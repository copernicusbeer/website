import { IconChevronDown } from '@tabler/icons-react';
import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import ownerProfiles from '@/app/_owners/data/ownerProfiles';
import tokenHistory from '@/app/_owners/data/tokenHistory';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';

interface Props {
  locale: Locale;
  owner: keyof typeof ownerProfiles;
}

const OwnerDetails = async ({ locale, owner }: Props) => {
  const t = await getTranslations({ locale, namespace: 'Owners' });
  const { token } = ownerProfiles[owner];
  const date = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });

  return (
    <details className="group after-bottle border-0 border-t border-solid border-ink/25">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
        {t('history')}
        <IconChevronDown
          aria-hidden="true"
          size={18}
          className="shrink-0 group-open:rotate-180"
        />
      </summary>
      <div className="flex items-center justify-between gap-2">
        <Typography variant="caption">NFT #{token}</Typography>
        <TextLink
          className="text-sm font-medium"
          direction="external"
          href={
            'https://etherscan.io/nft/0x756aa826359ef6a23a3c726f6ead959d10ff17eb/' +
            token
          }
        >
          {t('chain')}
        </TextLink>
      </div>
      <ol className="timeline mt-3 mb-5 list-none p-0">
        {tokenHistory[token].map(({ date: day, transaction }, i) => (
          <li
            key={transaction}
            className="relative grid grid-cols-[44%_1fr] items-center py-2 text-[15px] compact:text-sm"
          >
            <time className="pl-5 text-ink/70 tabular-nums" dateTime={day}>
              {date.format(new Date(day))}
            </time>
            <TextLink
              className="justify-self-end font-medium"
              direction="external"
              href={'https://etherscan.io/tx/' + transaction}
            >
              {t(i ? 'received' : 'minted')}
            </TextLink>
          </li>
        ))}
      </ol>
    </details>
  );
};

export default OwnerDetails;
