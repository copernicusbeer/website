'use client';

import { IconArrowRight } from '@tabler/icons-react';
import { useAtom } from 'jotai/react';
import { type Locale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import accessAtom from '@/app/_age/atoms/accessAtom';
import AgeContext from '@/app/_age/contexts/AgeContext';
import checkAge from '@/app/_age/utils/checkAge';
import localizePath from '@/app/_pages/utils/localizePath';
import Anchor from '@/app/_ui/components/Anchor';
import Brand from '@/app/_ui/components/Brand';
import Button from '@/app/_ui/components/Button/Button';
import ButtonContent from '@/app/_ui/components/Button/ButtonContent';
import LanguageLink from '@/app/_ui/components/LanguageLink';
import Typography from '@/app/_ui/components/Typography/Typography';
import '@/app/_age/styles/age.css';

interface Props {
  children: ReactNode;
  art: ReactNode;
  locale: Locale;
}

const AgeGate = ({ children, art, locale }: Props) => {
  const t = useTranslations('Age');
  const path = usePathname();
  const other = locale === 'nl' ? 'en' : 'nl';
  const [access, setAccess] = useAtom(accessAtom);
  const [year, setYear] = useState('');
  const [birthday, setBirthday] = useState(false);
  const [error, setError] = useState<'invalidYear' | 'invalidDate'>();
  const day = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const yearInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (birthday) day.current?.focus();
  }, [birthday]);

  useEffect(() => {
    if (access === 'denied') heading.current?.focus();
  }, [access]);

  const allowed = access === 'allowed';
  const denied = access === 'denied';

  return (
    <>
      <noscript>
        <p className="fixed inset-0 z-101 m-0 grid place-items-center bg-stock p-8 text-center text-ink">
          {t('js')}
        </p>
      </noscript>
      {!allowed && (
        <div
          className="age-gate fixed inset-0 z-100 flex flex-col justify-between overflow-auto overscroll-contain bg-stock text-ink"
          data-nosnippet=""
          data-pending={access === 'pending'}
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-title"
          aria-describedby="age-info"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-[clamp(20px,1.8vw,32px)] leading-[.88] font-[850] tracking-[-.06em]">
              <Brand size={60} className="size-[2.15em] rounded-full" />
            </div>
            <LanguageLink
              className="rounded-full px-4 py-3 font-mono text-base font-medium hover:bg-ink/10"
              href={localizePath(path, other)}
              lang={other}
              hrefLang={other}
              aria-label={other === 'en' ? 'English' : 'Nederlands'}
            >
              {other.toUpperCase()}
            </LanguageLink>
          </div>
          <div className="age-stage grid items-center compact:flex compact:flex-col compact:gap-4 compact:text-center">
            <div className="age-art enter-art">{art}</div>
            <div className="age-copy enter-copy">
              <h2
                id="age-title"
                ref={heading}
                tabIndex={-1}
                className="m-0 font-display font-normal tracking-[-0.035em] text-cap uppercase focus:outline-none"
              >
                {denied ? t('wait') : t('headline')}
                <br />
                {denied ? t('later') : t('sun')}
              </h2>
              <Typography
                as="p"
                variant="bodySm"
                id="age-info"
                className="mt-5 mb-0 max-w-[36ch]"
              >
                {denied ? t('blocked') : t('intro')}
              </Typography>
              {!denied && (
                <form
                  className="mt-6"
                  autoComplete="off"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const data = new FormData(event.currentTarget);
                    const result = checkAge(
                      year,
                      String(data.get('month') ?? ''),
                      String(data.get('day') ?? '')
                    );

                    if (result === 'birthday' && !birthday) {
                      setBirthday(true);
                      setError(undefined);

                      return;
                    }

                    if (
                      result === 'invalidYear' ||
                      result === 'invalidDate' ||
                      result === 'birthday'
                    ) {
                      setError(
                        result === 'invalidYear' ? result : 'invalidDate'
                      );

                      (result === 'invalidYear'
                        ? yearInput
                        : day
                      ).current?.focus();

                      return;
                    }

                    if (result === 'allowed') {
                      /**
                       * Clear the keyboard offset before the homepage enables
                       * scroll snapping.
                       */
                      if (document.activeElement instanceof HTMLInputElement)
                        document.activeElement.blur();

                      if (
                        path === `/${locale}/` &&
                        (!window.location.hash ||
                          window.location.hash === '#home')
                      )
                        window.scrollTo({ top: 0, behavior: 'instant' });
                    }

                    setYear('');
                    setAccess(result);
                  }}
                >
                  <div className="age-fields flex flex-wrap items-end gap-3 compact:justify-center compact:gap-2.5">
                    {birthday && (
                      <>
                        <label>
                          {t('day')}
                          <input
                            name="day"
                            ref={day}
                            placeholder="DD"
                            inputMode="numeric"
                            maxLength={2}
                            aria-describedby="age-error"
                          />
                        </label>
                        <label>
                          {t('month')}
                          <input
                            name="month"
                            placeholder="MM"
                            inputMode="numeric"
                            maxLength={2}
                            aria-describedby="age-error"
                          />
                        </label>
                      </>
                    )}
                    <label>
                      {t('year')}
                      <input
                        className="age-year"
                        ref={yearInput}
                        placeholder={t('placeholder')}
                        inputMode="numeric"
                        maxLength={4}
                        value={year}
                        aria-describedby="age-error"
                        onChange={(event) => {
                          setYear(event.target.value);
                          setError(undefined);
                          setBirthday(false);
                        }}
                      />
                    </label>
                    <Button
                      type="submit"
                      className="text-base"
                      disabled={access === 'pending'}
                    >
                      <ButtonContent
                        contentRight={
                          <IconArrowRight size="1.3em" stroke={1.9} />
                        }
                      >
                        {t('continue')}
                      </ButtonContent>
                    </Button>
                  </div>
                  <div
                    id="age-error"
                    role="alert"
                    className="mt-2 text-base font-semibold"
                  >
                    {error ? t(error) : birthday ? t('exact') : null}
                  </div>
                </form>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between gap-5">
            <Anchor href="https://www.nix18.nl/">
              <Image
                alt="NIX18"
                src="/images/nix18-black.png"
                width={92}
                height={25}
                unoptimized
              />
            </Anchor>
            <span className="text-right text-sm">{t('privacy')}</span>
          </div>
        </div>
      )}
      <AgeContext.Provider value={allowed}>
        <div inert={!allowed} style={{ display: 'contents' }}>
          {children}
        </div>
      </AgeContext.Provider>
    </>
  );
};

export default AgeGate;
