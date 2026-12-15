import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import TextLink from '@/app/_ui/components/TextLink';

const Ingredients = async ({
  locale,
  beer
}: {
  locale: Locale;
  beer: 'ipa' | 'zero' | 'special';
}) => {
  const t = await getTranslations({ locale, namespace: 'Beers' });

  return (
    <details className="mt-5 max-w-[42ch] text-base leading-normal tracking-normal">
      <summary className="cursor-pointer font-semibold">{t('details')}</summary>
      <p className="my-2">
        {t.rich(beer === 'special' ? 'specialIngredients' : 'ingredients', {
          grain: (name) => <strong>{name}</strong>
        })}
      </p>
      {beer === 'ipa' && (
        <p className="my-2 text-sm">
          {t('source')}{' '}
          <TextLink
            direction="external"
            href="https://silicontrust.org/wp-content/uploads/2022/11/VAULT_Partner_Special_rasterized-WEB.pdf#page=19"
          >
            The Vault, 2022
          </TextLink>
        </p>
      )}
    </details>
  );
};

export default Ingredients;
