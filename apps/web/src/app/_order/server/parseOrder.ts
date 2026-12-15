import parseSender from '@/app/_mail/server/parseSender';
import packs from '@/app/_order/data/packs';
import pickups from '@/app/_order/data/pickups';
import totals from '@/app/_order/utils/totals';

/**
 * Validate the form and compose a plain text order.
 *
 * @param data - Submitted fields.
 * @returns The email content or null for an invalid order.
 */
const parseOrder = (data: unknown) => {
  const sender = parseSender(data);

  if (!sender) return null;

  const { name, email, fields } = sender;
  const { adult, pickup, comments } = fields;

  if (
    adult !== 'on' ||
    typeof pickup !== 'string' ||
    !pickups.includes(pickup) ||
    typeof comments !== 'string' ||
    comments.length > 1000
  )
    return null;

  const items: string[] = [];

  for (const pack of packs) {
    const quantity = fields[pack.id];

    if (
      typeof quantity !== 'string' ||
      !/^\d{1,3}$/.test(quantity) ||
      Number(quantity) > 100
    )
      return null;

    if (Number(quantity) > 0)
      items.push(
        `${Number(quantity)} × ${pack.name} (${pack.size} ${pack.unit === 'single' ? 'bottle' : pack.unit})`
      );
  }

  if (!items.length) return null;

  const { total, deposit } = totals(fields);

  return {
    replyTo: email,
    text: [
      ...items,
      `Total: EUR ${(total / 100).toFixed(2)} (includes EUR ${(deposit / 100).toFixed(2)} deposit)`,
      '',
      `Pickup: ${pickup}`,
      `Name: ${name.trim()}`,
      `Email: ${email}`,
      '18+ confirmed',
      '',
      comments.trim()
    ].join('\n')
  };
};

export default parseOrder;
