import packs from '@/app/_order/data/packs';

/**
 * Calculate the pickup price in euro cents.
 *
 * @param fields - Quantities indexed by pack ID.
 * @returns Beer subtotal, deposit and total in cents.
 */
const totals = (fields: Record<string, unknown>) => {
  let subtotal = 0,
    deposit = 0;

  for (const pack of packs) {
    const count = Number(fields[pack.id]);

    if (!Number.isInteger(count) || count < 1 || count > 100) continue;

    subtotal += count * pack.cents;
    deposit += count * pack.deposit;
  }

  return { subtotal, deposit, total: subtotal + deposit };
};

export default totals;
