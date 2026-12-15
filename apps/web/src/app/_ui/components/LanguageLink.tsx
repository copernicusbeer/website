'use client';

import type { ComponentPropsWithoutRef } from 'react';

import Anchor from '@/app/_ui/components/Anchor';

const LanguageLink = ({
  href,
  ...props
}: ComponentPropsWithoutRef<'a'> & { href: string }) => (
  <Anchor
    {...props}
    href={href}
    onClick={(event) => {
      const link = event.currentTarget;
      link.hash = location.hash;
      const qr = new URLSearchParams(location.search).get('qr');

      if (qr && /^\d{1,2}$/.test(qr)) link.search = '?qr=' + qr;
    }}
  />
);

export default LanguageLink;
