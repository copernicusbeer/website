import { IconMinus, IconPlus } from '@tabler/icons-react';
import { useFormatter, useTranslations } from 'next-intl';

import packs from '@/app/_order/data/packs';
import NumberField from '@/app/_ui/components/NumberField/NumberField';
import NumberInput from '@/app/_ui/components/NumberField/NumberInput';
import NumberStep from '@/app/_ui/components/NumberField/NumberStep';

interface Props {
  value: string;
  setValue: (value: string) => void;
  pack: (typeof packs)[number];
}

const Quantity = ({ pack, value, setValue }: Props) => {
  const t = useTranslations('Order');
  const format = useFormatter();
  const currency = { style: 'currency', currency: 'EUR' } as const;
  const description = t(pack.id === 'zero' ? 'zeroBottles' : pack.unit);
  const label = pack.name + ' · ' + description;

  return (
    <div
      id={pack.id}
      className="flex items-center justify-between gap-2 border-0 border-b border-solid border-ink/25 py-5 target:border-cap"
    >
      <label
        htmlFor={pack.id + '-count'}
        className="text-xl font-bold tracking-tight compact:text-lg"
      >
        {pack.name}
        <span className="ml-2 inline-block text-base font-semibold tabular-nums">
          {format.number((pack.cents + pack.deposit) / 100, currency)}
        </span>
        <span className="mt-1 block text-sm font-medium">{description}</span>
        {pack.deposit > 0 && (
          <span className="block text-sm font-medium">
            {format.number(pack.cents / 100, currency)} +{' '}
            {format.number(pack.deposit / 100, currency)}{' '}
            {t('deposit').toLowerCase()}
          </span>
        )}
      </label>
      <NumberField
        id={pack.id + '-count'}
        name={pack.id}
        min={0}
        max={100}
        step={1}
        smallStep={1}
        format={{ maximumFractionDigits: 0 }}
        value={value === '' ? null : Number(value)}
        onValueChange={(count) => setValue(count === null ? '' : String(count))}
      >
        <NumberStep direction="decrement" aria-label={t('less') + ' ' + label}>
          <IconMinus size={18} />
        </NumberStep>
        <NumberInput
          inputMode="numeric"

          onBlur={() => {
            if (!value) setValue('0');
          }}
        />
        <NumberStep direction="increment" aria-label={t('more') + ' ' + label}>
          <IconPlus size={18} />
        </NumberStep>
      </NumberField>
    </div>
  );
};

export default Quantity;
