import { IconArrowRight } from '@tabler/icons-react';
import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import LABEL_CODES from '@/app/_content/data/labelCodes';
import ownerProfiles from '@/app/_owners/data/ownerProfiles';
import Anchor from '@/app/_ui/components/Anchor';

const OwnerList = async ({ locale }: { locale: Locale }) => {
  const t = await getTranslations({ locale });
  const home = `/${locale}/`;

  return (
    <div className="after-bottle border-0 border-b border-solid border-current">
      <ul id="codes" className="m-0 list-none p-0">
        {LABEL_CODES.map(({ code, defaultOwner }) => (
          <li
            id={'owner-' + code}
            key={code}
            className="border-0 border-t border-solid border-current"
          >
            <Anchor
              className="owner-row grid items-center gap-2.5 py-3 font-bold tracking-[-.03em]"
              data-preview={Number(code)}
              href={home + 'qr' + code + '/'}
            >
              <small>#{code}</small>
              <span>
                {t(`OwnerQuestions.${defaultOwner}.title`)}
                {ownerProfiles[defaultOwner].name && (
                  <b className="mt-1 block text-sm font-medium tracking-normal">
                    {ownerProfiles[defaultOwner].name}
                  </b>
                )}
              </span>
              <IconArrowRight aria-hidden="true" />
            </Anchor>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OwnerList;
