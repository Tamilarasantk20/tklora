export type BillingPeriod = "month" | "3month" | "12month";

export type TierId = "solo" | "pro" | "agency" | "enterprise";

/** Base monthly list (before any commitment discount) */
const TIER_LIST_MONTHLY: Record<TierId, { price: number; list: number }> = {
  solo: { price: 9.99, list: 19 },
  pro: { price: 29.99, list: 49 },
  agency: { price: 69.99, list: 89 },
  enterprise: { price: 99.99, list: 189 },
};

const DISCOUNT: Record<BillingPeriod, number> = {
  month: 0,
  "3month": 0.15,
  "12month": 0.3,
};

export type TierPriceDisplay = {
  /** Shown as main price */
  current: number;
  /** Shown struck through (prior / list anchor) */
  strikethrough: number;
};

/**
 * Monthly-equivalent price after billing-period discount.
 * Month plan: published monthly vs original list.
 * 3-month / 12-month: discounted monthly vs standard monthly.
 */
export function getTierPrice(tier: TierId, period: BillingPeriod): TierPriceDisplay {
  const { price, list } = TIER_LIST_MONTHLY[tier];
  const d = DISCOUNT[period];

  if (period === "month") {
    return { current: price, strikethrough: list };
  }

  const discounted = Math.round(price * (1 - d) * 100) / 100;
  return { current: discounted, strikethrough: price };
}

export function formatUsd(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export const BILLING_OPTIONS: {
  id: BillingPeriod;
  label: string;
  badge?: string;
}[] = [
  { id: "month", label: "Month plan" },
  { id: "12month", label: "12-month plan", badge: "Save 30%" },
  { id: "3month", label: "3-month plan", badge: "Save 15%" },
];
