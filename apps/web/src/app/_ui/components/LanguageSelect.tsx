'use client';

import { IconWorld } from '@tabler/icons-react';
import { inView } from 'motion';
import type { Locale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';

import localizePath from '@/app/_pages/utils/localizePath';
import Anchor from '@/app/_ui/components/Anchor';

const LanguageMenu = lazy(() => import('./LanguageMenu'));

interface Props {
  locale: Locale;
  label: string;
}

const LanguageSelect = ({ locale, label }: Props) => {
  const path = usePathname();
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!container.current) return;

    return inView(container.current, () => setVisible(true), {
      margin: '500px'
    });
  }, []);

  const icon = <IconWorld size={22} stroke={1.85} aria-hidden="true" />;
  const fallback = (
    <Anchor
      className="grid size-11 place-items-center"
      aria-label={label}
      href={localizePath(path, locale === 'nl' ? 'en' : 'nl')}
    >
      {icon}
    </Anchor>
  );

  return (
    <div ref={container}>
      <Suspense fallback={fallback}>
        {visible ? (
          <LanguageMenu
            label={label}
            value={locale}
            icon={icon}
            onChange={(language) => {
              const url = new URL(location.href);
              url.pathname = localizePath(path, language);
              location.assign(url.href);
            }}
          />
        ) : (
          fallback
        )}
      </Suspense>
    </div>
  );
};

export default LanguageSelect;
