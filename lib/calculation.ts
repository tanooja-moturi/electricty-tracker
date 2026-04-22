export type Slab = {
  upTo: number | null;
  rate: number;
};

export type SlabBreakdownItem = {
  units: number;
  rate: number;
  cost: number;
};

export type BillBreakdown = {
  units: number;
  energyCost: number;
  fixedCharge: number;
  meterRent: number;
  duty: number;
  facCharge: number;
  totalBill: number;
  slabBreakdown: SlabBreakdownItem[];
};

/**
 * Calculate electricity bill based on slab tariff.
 *
 * @param units       - Total units consumed
 * @param slabs       - Slab tariff structure
 * @param fixedCharge - Fixed monthly charge (₹)
 * @param meterRent   - Monthly meter rent (₹)
 * @param dutyRate    - Electricity duty as a fraction (e.g. 0.05 for 5%)
 * @param fac         - Fuel Adjustment Charge per unit (₹)
 */
export function calculateBill(
  units: number,
  slabs: Slab[],
  fixedCharge: number,
  meterRent: number,
  dutyRate: number,
  fac: number
): BillBreakdown {
  const slabBreakdown: SlabBreakdownItem[] = [];
  let remaining = units;
  let energyCost = 0;
  let prevLimit = 0;

  for (const slab of slabs) {
    if (remaining <= 0) break;

    const slabCapacity =
      slab.upTo !== null ? slab.upTo - prevLimit : remaining;
    const consumed = Math.min(remaining, slabCapacity);

    if (consumed > 0) {
      const cost = consumed * slab.rate;
      slabBreakdown.push({ units: consumed, rate: slab.rate, cost });
      energyCost += cost;
      remaining -= consumed;
    }

    if (slab.upTo !== null) {
      prevLimit = slab.upTo;
    }
  }

  const facCharge = units * fac;
  const subtotal = energyCost + fixedCharge + meterRent + facCharge;
  const duty = subtotal * dutyRate;
  const totalBill = subtotal + duty;

  return {
    units,
    energyCost,
    fixedCharge,
    meterRent,
    duty,
    facCharge,
    totalBill,
    slabBreakdown,
  };
}
