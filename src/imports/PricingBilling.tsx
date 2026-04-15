import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  BILLING_OPTIONS,
  formatUsd,
  getTierPrice,
  type BillingPeriod,
  type TierId,
} from "./pricingData";

type BillingContextValue = {
  period: BillingPeriod;
  setPeriod: (p: BillingPeriod) => void;
};

const BillingContext = createContext<BillingContextValue | null>(null);

export function useBilling(): BillingContextValue {
  const ctx = useContext(BillingContext);
  if (!ctx) throw new Error("useBilling must be used within BillingProvider");
  return ctx;
}

export function BillingProvider({ children }: { children: ReactNode }) {
  const [period, setPeriod] = useState<BillingPeriod>("month");
  const value = useMemo(() => ({ period, setPeriod }), [period]);
  return <BillingContext.Provider value={value}>{children}</BillingContext.Provider>;
}

/** Segmented control: Month | 12-month + Save 30% | 3-month + Save 15% */
export function BillingSegmenter() {
  const { period, setPeriod } = useBilling();

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2 p-2 rounded-full bg-zinc-950 ring-1 ring-white/10"
      role="tablist"
      aria-label="Billing period"
    >
      {BILLING_OPTIONS.map((opt) => {
        const active = period === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setPeriod(opt.id)}
            className={[
              "relative flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 min-h-[44px] transition-colors",
              active
                ? "bg-[#1f2937] text-white shadow-sm"
                : "bg-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/5",
            ].join(" ")}
          >
            <span className="font-['Satoshi:Bold',sans-serif] text-[13px] sm:text-[14px] tracking-[0.02em]">
              {opt.label}
            </span>
            {opt.badge ? (
              <span
                className={[
                  "ml-0.5 rounded-full border px-2 py-0.5 font-['Satoshi:Bold',sans-serif] text-[10px] sm:text-[11px] tracking-[0.3px]",
                  active
                    ? "border-[rgba(213,165,91,0.45)] bg-[#151109] text-[#d5a55b]"
                    : "border-[rgba(213,165,91,0.25)] text-[#d5a55b]/90",
                ].join(" ")}
              >
                {opt.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const TIER_LABEL: Record<TierId, string> = {
  solo: "Solo",
  pro: "Pro",
  agency: "Agency",
  enterprise: "Enterprise",
};

export function TierPriceBlock({ tier }: { tier: TierId }) {
  const { period } = useBilling();
  const { current, strikethrough } = getTierPrice(tier, period);

  return (
    <div className="content-stretch flex flex-col gap-4 items-start relative shrink-0 w-full" data-name="Pricing Details">
      <div className="flex w-full items-center justify-between gap-2">
        <p className="font-['Satoshi:Bold',sans-serif] text-[15px] sm:text-base text-white tracking-[0.02em]">
          {TIER_LABEL[tier]}
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-2">
          <span
            className="font-['Satoshi:Bold',sans-serif] text-[20px] text-white tabular-nums"
            aria-label={`${formatUsd(current)} per month`}
          >
            {formatUsd(current)}
          </span>
          <span className="font-['General_Sans:Medium',sans-serif] text-[12px] text-[#6b7280] tracking-[0.06em]">
            /mo
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-['Satoshi:Bold',sans-serif] text-[18px] sm:text-[20px] text-[#6b7280] line-through tabular-nums decoration-[#6b7280]/80">
            {formatUsd(strikethrough)}
          </span>
          <span className="font-['General_Sans:Medium',sans-serif] text-[11px] text-zinc-500">
            {period === "month" ? "List price" : "Was"}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Drop-in replacement for Pricing / Pricing1 / Pricing2 / Pricing3 price + CTA block */
export function TierPricingColumn({ tier }: { tier: TierId }) {
  return (
    <div className="content-stretch flex flex-col gap-6 items-start relative shrink-0 w-full" data-name="Pricing">
      <TierPriceBlock tier={tier} />
      <div className="h-[40px] relative rounded-[120px] shrink-0 w-full" data-name="Button">
        <div
          aria-hidden="true"
          className="absolute border border-[#374151] border-solid inset-0 pointer-events-none rounded-[120px]"
        />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-1 items-center justify-center px-3 relative size-full">
            <p className="font-['Satoshi:Bold',sans-serif] leading-[20px] text-[14px] text-white whitespace-nowrap">
              Get Loraloop
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProTierPricingColumn() {
  return (
    <div className="content-stretch flex flex-col gap-6 items-start relative shrink-0 w-full" data-name="Pricing">
      <TierPriceBlock tier="pro" />
      <div className="bg-[#4a8df5] h-[40px] relative rounded-[120px] shrink-0 w-full" data-name="Button">
        <div
          aria-hidden="true"
          className="absolute border border-[#374151] border-solid inset-0 pointer-events-none rounded-[120px]"
        />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-1 items-center justify-center px-3 relative size-full">
            <p className="font-['Satoshi:Bold',sans-serif] leading-[20px] text-[14px] text-white whitespace-nowrap">
              Get Loraloop
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
