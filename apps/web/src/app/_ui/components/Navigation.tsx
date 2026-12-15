'use client';

import { IconMenu2, IconX } from '@tabler/icons-react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import IconButton from '@/app/_ui/components/Button/IconButton';

interface Props {
  label: string;
  menu: string;
  children: ReactNode;
}

const Navigation = ({ label, menu, children }: Props) => {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const mobile = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const controller = new AbortController();
    const { signal } = controller;
    const close = () => setOpen(false);

    const outside = (event: Event) => {
      if (event.target instanceof Node && !box.current?.contains(event.target))
        close();
    };

    document.addEventListener('pointerdown', outside, { signal });
    document.addEventListener('focusin', outside, { signal });

    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape') return;

        mobile.current?.focus();
        close();
      },
      { signal }
    );

    window
      .matchMedia('(max-width:760px), (max-aspect-ratio:1/1)')
      .addEventListener('change', close, { signal });

    return () => controller.abort();
  }, [open]);

  return (
    <div ref={box} className="contents">
      <IconButton
        ref={mobile}
        className="order-last hidden flex-none compact:grid"
        type="button"
        aria-expanded={open}
        aria-controls="links"
        aria-label={menu}
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <IconX size={23} stroke={2} aria-hidden="true" />
        ) : (
          <IconMenu2 size={23} stroke={2} aria-hidden="true" />
        )}
      </IconButton>
      <nav
        id="links"
        aria-label={label}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a'))
            setOpen(false);
        }}
        className="absolute left-1/2 flex -translate-x-1/2 items-center gap-0.5 whitespace-nowrap compact:top-[calc(100%+12px)] compact:isolate compact:hidden compact:w-full compact:flex-col compact:items-stretch compact:rounded-[26px] compact:p-1.5 [&_a]:flex [&_a]:min-h-11 [&_a]:items-center [&_a]:px-[clamp(12px,1.45vw,26px)]"
      >
        {children}
      </nav>
    </div>
  );
};

export default Navigation;
