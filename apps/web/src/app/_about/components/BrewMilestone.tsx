'use client';

import { animate, inView } from 'motion';
import type { Locale } from 'next-intl';
import { useEffect, useMemo, useRef, useState } from 'react';

interface Props {
  locale: Locale;
  caption: string;
  litres: number;
  total: string;
  description: string;
}

const BrewMilestone = ({
  locale,
  caption,
  litres,
  total,
  description
}: Props) => {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = section.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!el || motion.matches || !('IntersectionObserver' in window)) return;

    let animation: ReturnType<typeof animate> | undefined;
    const stopWatching = inView(
      el,
      () => {
        animation = animate(0, 1, {
          duration: 2.3,
          ease: 'easeOut',
          onUpdate: setProgress
        });

        return finish;
      },
      { amount: 0.32 }
    );

    const stop = () => {
      stopWatching();
      animation?.stop();
    };

    const finish = () => {
      stop();
      setProgress(1);
    };

    setProgress(0);
    motion.addEventListener('change', finish);

    return () => {
      stop();
      motion.removeEventListener('change', finish);
    };
  }, []);

  const format = useMemo(
    () =>
      new Intl.NumberFormat(locale === 'nl' ? 'nl-NL' : 'en-GB', {
        minimumIntegerDigits: 4
      }),
    [locale]
  );

  const value = format.format(Math.floor(litres * progress));

  return (
    <section
      ref={section}
      className="relative overflow-hidden bg-cap px-[15vw] py-[4.5vw] text-center text-ink compact:px-[6vw] compact:py-14"
    >
      <h2 className="sr-only">{description}</h2>
      <div aria-hidden="true">
        <div className="mb-[2vw] flex items-center justify-center gap-4 font-mono text-[clamp(13px,1.4vw,32px)] tracking-widest uppercase compact:mb-5 compact:gap-2 compact:tracking-normal">
          <span className="h-px w-[6vw] bg-current compact:hidden" />
          {caption}
          <span className="h-px w-[6vw] bg-current compact:hidden" />
        </div>
        <svg
          className="block w-full overflow-visible font-display"
          viewBox="0 0 1000 300"
          fill="currentColor"
        >
          <defs>
            <clipPath id="litre-fill">
              <path
                transform={`translate(0 ${315 - progress * 340})`}
                d={`M-20 0 q85 ${18 * Math.sin(progress * 22)} 170 0 t170 0 t170 0 t170 0 t170 0 t170 0 t170 0 V350 H-20Z`}
              />
            </clipPath>
            <text
              id="litre-count"
              x="500"
              y="286"
              textAnchor="middle"
              fontSize="296"
            >
              {value}
            </text>
          </defs>
          <use href="#litre-count" fill="var(--ink)" />
          <use
            href="#litre-count"
            fill="var(--stock)"
            clipPath="url(#litre-fill)"
          />
          <g transform={`rotate(${-35 + progress * 22} 500 150)`}>
            <path
              d="M-5 150 a505 89 0 0 0 1010 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx={500 - 505 * Math.cos(progress * 2.52)}
              cy={150 + 89 * Math.sin(progress * 2.52)}
              r="13"
              stroke="var(--stock)"
              strokeWidth="3"
            />
          </g>
        </svg>
        <div className="mt-[3vw] text-[clamp(21px,3vw,60px)] leading-tight font-bold tracking-[-.045em]">
          {total}
        </div>
      </div>
    </section>
  );
};

export default BrewMilestone;
