import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';

import SubmissionNotice from '@/app/_mail/components/SubmissionNotice';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';
import '@/app/_order/styles/thanks.css';

interface Props {
  preview: boolean;
  town: string;
  amount: string;
}

const OrderThanks = ({ town, amount, preview }: Props) => {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <SubmissionNotice
      id="packs"
      className="thanks min-h-[75svh] justify-items-center"
    >
      <div className="cheers relative" aria-hidden="true">
        <svg
          className="absolute inset-0 size-full overflow-visible"
          viewBox="0 0 900 440"
          fill="none"
          stroke="currentColor"
        >
          <ellipse
            transform="rotate(-10 450 210)"
            cx="450"
            cy="210"
            rx="428"
            ry="118"
            strokeWidth="1.5"
          />
          {[
            [175, 90, 1],
            [336, 48, 0.62],
            [577, 34, 0.85],
            [760, 344, 0.67],
            [560, 386, 1],
            [277, 377, 0.52]
          ].map(([x, y, k]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
              <path
                className="cheers-star"
                d="M0 -19 Q2 -2 15 0 Q2 2 0 19 Q-2 2 -15 0 Q-2 -2 0 -19"
                fill="currentColor"
              />
            </g>
          ))}
        </svg>
        <div className="cheers-type enter-copy absolute inset-0 flex items-center justify-between font-display leading-none tracking-[-.03em] text-cap uppercase">
          <span>Huz</span>
          <span>zah!</span>
        </div>
        <Image
          src="/images/overflow.webp"
          width={500}
          height={900}
          unoptimized
          alt=""
          className="cheers-beer absolute left-1/2 w-auto -translate-x-1/2"
        />
        <svg
          className="absolute inset-0 size-full overflow-visible"
          viewBox="0 0 900 440"
          fill="none"
          stroke="currentColor"
        >
          <g transform="rotate(-10 450 210)">
            <path d="M22 210 A428 118 0 0 0 878 210" strokeWidth="1.5" />
            <circle
              className="cheers-planet"
              cx="450"
              cy="328"
              r="10"
              fill="currentColor"
              stroke="var(--stock)"
              strokeWidth="2"
            />
          </g>
        </svg>
      </div>
      <div className="thanks-note enter-copy">
        <div className="font-mono text-sm tracking-wide uppercase compact:text-xs">
          {t('Order.collect', { town })} · {amount}
        </div>
        <Typography as="h1" variant="headingMd" className="mt-3 mb-2">
          {t('Order.success')}
        </Typography>
        <Typography
          as="p"
          variant="bodyMd"
          className="mx-auto mt-0 mb-6 max-w-[42ch] compact:text-base"
        >
          {t(preview ? 'Form.preview' : 'Order.followup')}
        </Typography>
        <TextLink href={`/${locale}/`} direction="left" className="text-base">
          {t('Form.home')}
        </TextLink>
      </div>
    </SubmissionNotice>
  );
};

export default OrderThanks;
