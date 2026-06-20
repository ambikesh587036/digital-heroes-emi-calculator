"use client";

import {
  formatIndianInputNumber,
  MAX_LOAN_AMOUNT,
  MIN_LOAN_AMOUNT,
  parseIndianInputNumber,
} from "@/lib/emi";

type LoanAmountFieldProps = {
  value: number;
  onChange: (value: number) => void;
};

export function LoanAmountField({ value, onChange }: LoanAmountFieldProps) {
  const handleChange = (rawValue: string) => {
    onChange(parseIndianInputNumber(rawValue, MAX_LOAN_AMOUNT));
  };

  return (
    <label className="block min-w-0 space-y-3">
      <div className="flex min-h-5 items-center justify-between gap-3">
        <span className="text-sm font-medium text-white/90">Loan amount</span>
        <span className="shrink-0 text-xs text-slate-400">
          Max ₹1,000 Cr
        </span>
      </div>

      <div className="relative h-14 min-w-0 overflow-hidden">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex w-8 items-center text-sm text-slate-400">
          Rs
        </span>

        <input
          type="text"
          inputMode="numeric"
          placeholder="0"
          value={formatIndianInputNumber(value)}
          onChange={(event) => handleChange(event.target.value)}
          className="h-14 w-full min-w-0 rounded-2xl border border-white/10 bg-white/5 py-0 pr-4 pl-11 text-sm text-white tabular-nums outline-none transition-colors duration-200 ease-in-out focus:border-cyan-400/70 focus:bg-white/8 sm:text-base md:text-lg"
          style={{ fontSize: value >= 1_000_000_000 ? "0.875rem" : undefined }}
        />
      </div>

      <div className="h-2">
        <input
          type="range"
          min={MIN_LOAN_AMOUNT}
          max={MAX_LOAN_AMOUNT}
          step={100_000}
          value={value || MIN_LOAN_AMOUNT}
          onChange={(event) =>
            onChange(
              Math.min(Number(event.target.value), MAX_LOAN_AMOUNT),
            )
          }
          className="range-input h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 transition-all duration-200 ease-in-out"
        />
      </div>
    </label>
  );
}
