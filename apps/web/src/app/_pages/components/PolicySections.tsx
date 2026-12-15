import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import type pages from '@/app/_pages/data/pages';
import Typography from '@/app/_ui/components/Typography/Typography';

interface Props {
  locale: Locale;
  slug: Exclude<keyof typeof pages, 'venues' | 'order' | 'contact'>;
}

const PolicySections = async ({ locale, slug }: Props) => {
  const t = await getTranslations({ locale });

  return (
    <div className="mt-gutter border-0 border-b border-solid border-current compact:mt-10">
      {(
        t.raw(`Pages.${slug}.sections`) as { heading: string; text: string }[]
      ).map(({ heading, text }) => (
        <section
          key={heading}
          className="grid grid-cols-[35%_1fr] gap-4 border-0 border-t border-solid border-current py-9 compact:grid-cols-1 compact:py-6"
        >
          <Typography as="h2" variant="headingSm">
            {heading}
          </Typography>
          <Typography as="p" variant="bodyMd" className="m-0 max-w-[54ch]">
            {text}
          </Typography>
        </section>
      ))}
    </div>
  );
};

export default PolicySections;
