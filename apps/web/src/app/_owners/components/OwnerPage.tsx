import type { Locale } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Image from 'next/image';

import LABEL_CODES from '@/app/_content/data/labelCodes';
import ownerProfiles from '@/app/_owners/data/ownerProfiles';
import SiteHeader from '@/app/_ui/components/SiteHeader';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';
import twMerge from '@/app/_ui/utils/twMerge';

import LabelExplorer from './LabelExplorer';
import OwnerContribution from './OwnerContribution';
import OwnerDetails from './OwnerDetails';
import OwnerList from './OwnerList';
import OwnerNavigation from './OwnerNavigation';
import QuestionActions from './QuestionActions';

interface Props {
  locale: Locale;
  entry?: (typeof LABEL_CODES)[number];
}

const OwnerPage = async ({ locale, entry }: Props) => {
  const {
    Owners: copy,
    OwnerQuestions,
    Pages,
    Navigation
  } = await getMessages({ locale });
  const home = '/' + locale + '/';
  const profile = entry && ownerProfiles[entry.defaultOwner];
  const title = entry
    ? OwnerQuestions[entry.defaultOwner].prompt
    : Pages.qr.title;

  const index = Number(entry?.code ?? 1) - 1;

  return (
    <>
      <SiteHeader locale={locale} page="qr" />
      <main
        id="main"
        className="info-page mx-auto max-w-[1900px] px-gutter pt-[clamp(120px,17svh,210px)] pb-20 compact:pt-28"
      >
        <LabelExplorer
          titles={LABEL_CODES.map(
            ({ defaultOwner }) => OwnerQuestions[defaultOwner].title
          )}
          home={home}
          initial={index + 1}
          detail={Boolean(entry)}
          hint={copy.hint}
          left={copy.rotateLeft}
          right={copy.rotateRight}
        >
          <div className="enter-copy">
            {entry && (
              <div className="flex items-center gap-3 font-mono text-sm tracking-wide uppercase compact:text-xs">
                {profile?.logo && (
                  <Image
                    src={profile.logo}
                    unoptimized
                    alt=""
                    width={72}
                    height={42}
                    className="object-contain mix-blend-multiply"
                  />
                )}
                QR {entry.code} / {LABEL_CODES.length}
                {profile?.name && ' · ' + profile.name}
              </div>
            )}
            <Typography
              as="h1"
              variant="display"
              className={twMerge(
                entry
                  ? title.length > 65
                    ? 'text-[min(4.35vw,84px)] compact:text-[8.6vw]'
                    : 'text-[min(5.5vw,100px)] compact:text-[10.8vw]'
                  : 'text-[min(6.6vw,124px)] compact:text-[12vw]',
                entry ? 'mt-5 mb-9 leading-[1.1]' : 'mt-0 mb-5 leading-[1.04]',
                'tracking-[-.015em] text-balance text-cap'
              )}
            >
              {title}
            </Typography>
            {entry ? (
              <QuestionActions
                code={entry.code}
                question={title}
                share={copy.share}
                copied={copy.copied}
                copy={copy.copy}
                random={copy.random}
              />
            ) : (
              <>
                <Typography as="p" variant="lead" className="m-0 max-w-[38ch]">
                  {Pages.qr.intro}
                </Typography>
                <TextLink
                  direction="down"
                  href="#how-it-works"
                  className="mt-5 mb-8 text-base compact:mb-0"
                >
                  {copy.how}
                </TextLink>
              </>
            )}
          </div>
          {!entry && (
            <>
              <OwnerList locale={locale} />
              <section
                id="how-it-works"
                className="after-bottle mt-12 scroll-mt-32 compact:mt-2"
              >
                <Typography as="h2" variant="displaySm">
                  {copy.how}
                </Typography>
                <Typography as="p" variant="bodyMd">
                  {copy.explanation}
                </Typography>
                <Typography as="p" variant="bodyMd">
                  {copy.explanationLabel}
                </Typography>
                <TextLink href={home + 'manifest/'}>
                  {Navigation.manifest}
                </TextLink>
              </section>
            </>
          )}
        </LabelExplorer>
        {entry && (
          <>
            <OwnerContribution entry={entry} locale={locale} />
            <div className="mx-auto max-w-3xl">
              <OwnerDetails locale={locale} owner={entry.defaultOwner} />
            </div>
            <OwnerNavigation locale={locale} index={index} />
          </>
        )}
      </main>
    </>
  );
};

export default OwnerPage;
