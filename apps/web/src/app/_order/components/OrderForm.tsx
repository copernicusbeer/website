'use client';

import { IconArrowUpRight } from '@tabler/icons-react';
import { useFormatter, useTranslations } from 'next-intl';
import { type ReactNode, type SubmitEvent, useState } from 'react';

import SITE_LINKS from '@/app/_content/data/siteLinks';
import SenderFields from '@/app/_mail/components/SenderFields';
import useSubmission from '@/app/_mail/hooks/useSubmission';
import packs from '@/app/_order/data/packs';
import pickups from '@/app/_order/data/pickups';
import totals from '@/app/_order/utils/totals';
import Button from '@/app/_ui/components/Button/Button';
import ButtonContent from '@/app/_ui/components/Button/ButtonContent';
import Checkbox from '@/app/_ui/components/Checkbox/Checkbox';
import RadioGroup from '@/app/_ui/components/RadioGroup/RadioGroup';
import RadioItem from '@/app/_ui/components/RadioGroup/RadioItem';
import TextArea from '@/app/_ui/components/TextArea/TextArea';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';

import OrderThanks from './OrderThanks';
import Quantity from './Quantity';

interface Props {
  children: ReactNode;
}

const OrderForm = ({ children }: Props) => {
  const [town, setTown] = useState('');
  const t = useTranslations();
  const [counts, setCounts] = useState<Record<string, string>>({});
  const { subtotal, deposit, total } = totals(counts);
  const format = useFormatter();
  const money = (cents: number) =>
    format.number(cents / 100, { style: 'currency', currency: 'EUR' });

  const [empty, setEmpty] = useState(false);
  const { send, status, reset } = useSubmission('order');

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === 'pending') return;

    const fields = new FormData(event.currentTarget);

    if (!packs.some((pack) => Number(fields.get(pack.id)) > 0)) {
      reset();
      setEmpty(true);
      document.getElementById('ipa-beer-count')?.focus();

      return;
    }

    setTown(String(fields.get('pickup')));
    send(fields);
  };

  if (status === 'success' || status === 'preview')
    return (
      <OrderThanks
        preview={status === 'preview'}
        town={town}
        amount={money(total)}
      />
    );

  return (
    <>
      {children}
      <div
        id="packs"
        className="mt-[6vw] scroll-mt-28 border-0 border-y border-solid border-ink/30 py-12 compact:mt-10 compact:py-7"
      >
        <form
          onSubmit={submit}
          method="post"
          action="/api/order/"
          className="grid grid-cols-2 gap-section compact:grid-cols-1"
        >
          <div inert={status === 'pending'}>
            <Typography as="h2" variant="headingMd">
              {t('Order.beer')}
            </Typography>
            {packs.map((pack) => (
              <Quantity
                key={pack.id}
                pack={pack}
                value={counts[pack.id] ?? '0'}
                setValue={(value) => {
                  setCounts((current) => ({ ...current, [pack.id]: value }));
                  setEmpty(false);
                }}
              />
            ))}
            <div
              aria-live="polite"
              className="mt-5 grid gap-2 text-base tabular-nums"
            >
              {deposit > 0 && (
                <>
                  <div className="flex justify-between">
                    {t('Order.subtotal')}
                    <span>{money(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    {t('Order.deposit')}
                    <span>{money(deposit)}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between text-2xl font-bold tracking-tight">
                {t('Order.total')}
                <span>{money(total)}</span>
              </div>
            </div>
            {empty && <p role="alert">{t('Order.empty')}</p>}
          </div>
          <div
            inert={status === 'pending'}
            className="grid gap-5 text-base font-bold"
          >
            <Typography as="h2" variant="headingMd">
              {t('Order.details')}
            </Typography>
            <SenderFields name={t('Form.name')} email={t('Form.email')} />
            <fieldset className="m-0 flex min-w-0 flex-wrap gap-2 border-0 p-0">
              <legend id="pickup-label" className="mb-2 p-0">
                {t('Order.pickup')}
              </legend>
              <RadioGroup name="pickup" required aria-labelledby="pickup-label">
                {pickups.map((place) => (
                  <RadioItem key={place} value={place}>
                    {place}
                  </RadioItem>
                ))}
              </RadioGroup>
            </fieldset>
            <label>
              {t('Order.comments')}
              <TextArea name="comments" rows={3} maxLength={1000} />
            </label>
            <div>
              <label className="flex cursor-pointer items-center gap-3">
                <Checkbox name="adult" value="on" required />
                {t('Order.adult')}
              </label>
              <Typography as="p" variant="detail" className="mt-2 mb-0">
                {t('Order.pickupInfo')}
              </Typography>
            </div>
            <Button
              type="submit"
              className="w-fit"
              disabled={status === 'pending'}
            >
              <ButtonContent contentRight={<IconArrowUpRight size={20} />}>
                {t(status === 'pending' ? 'Form.pending' : 'Order.submit')}
                {total > 0 && status !== 'pending' && (
                  <span className="ml-3">{money(total)}</span>
                )}
              </ButtonContent>
            </Button>
            {(status === 'error' || status === 'invalid') && (
              <div role="alert">
                {t(`Order.${status}`)}{' '}
                {status === 'error' && (
                  <TextLink direction="mail" href={SITE_LINKS.email}>
                    info@copernicusbeer.xyz
                  </TextLink>
                )}
              </div>
            )}
          </div>
        </form>
      </div>
    </>
  );
};

export default OrderForm;
