import type { Locale } from 'next-intl';
import { getMessages } from 'next-intl/server';

import type LABEL_CODES from '@/app/_content/data/labelCodes';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';

interface Props {
  locale: Locale;
  entry: (typeof LABEL_CODES)[number];
}

const OwnerContribution = async ({ locale, entry }: Props) => {
  const {
    Owners: copy,
    OwnerQuestions,
    Navigation,
    Pages,
    Drink
  } = await getMessages({ locale });
  const contribution = OwnerQuestions[entry.defaultOwner];
  const home = '/' + locale + '/';

  return (
    <section className="mx-auto mt-section mb-10 max-w-3xl compact:mt-10">
      <Typography as="h2" variant="headingLg" className="mb-5">
        {contribution.title}
      </Typography>
      <Typography as="p" variant="bodyLg" className="m-0 text-pretty">
        {contribution.question}
        {'credit' in contribution && (
          <Typography variant="detail" className="mt-2 block">
            {contribution.credit}
          </Typography>
        )}
      </Typography>
      {'context' in contribution && (
        <Typography as="p" variant="bodyLg" className="mt-3 mb-0 text-pretty">
          {contribution.context}
        </Typography>
      )}
      {entry.code === '21' && (
        <TextLink className="mt-3 text-base" href={home + 'contact/'}>
          {copy.contact}
        </TextLink>
      )}
      <div className="mt-10">
        <Typography as="h2" variant="headingMd">
          {Drink.invitation}
        </Typography>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-base">
          <TextLink href={home + 'manifest/'}>{Navigation.manifest}</TextLink>
          <TextLink href={home + 'venues/'}>{Pages.venues.title}</TextLink>
        </div>
      </div>
    </section>
  );
};

export default OwnerContribution;
