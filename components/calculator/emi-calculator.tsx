"use client";

import { useMemo, useState } from "react";

import {
  buildAmortizationSchedule,
  buildShareSummary,
  calculateEmi,
  DEFAULT_EMI_INPUTS,
  formatCompactCurrency,
  formatCurrency,
  formatNumber,
  getAffordabilityHint,
  getBreakdownPercentages,
  getValidationMessage,
  PRESET_LOANS,
  type EmiInputs,
  type TenureUnit,
} from "@/lib/emi";
import { InputField } from "@/components/calculator/input-field";
import { LoanAmountField } from "@/components/calculator/loan-amount-field";
import { PresetChip } from "@/components/calculator/preset-chip";

const MAX_ROWS = 12;

function BreakdownRing({
  principal,
  totalInterest,
  totalPayable,
}: {
  principal: number;
  totalInterest: number;
  totalPayable: number;
}) {
  const { principalSharePercentage, interestSharePercentage } =
    getBreakdownPercentages(totalInterest, totalPayable);

  return (
    <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
      <div
        className="relative h-36 w-36 shrink-0 rounded-full transition-all duration-200 ease-in-out"
        style={{
          background: `conic-gradient(#38bdf8 0 ${principalSharePercentage}%, rgba(168,85,247,0.95) ${principalSharePercentage}% 100%)`,
        }}
      >
        <div className="absolute inset-4 rounded-full bg-[#07111f]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xs uppercase tracking-[0.22em] text-slate-400">
            Split
          </span>
          <span className="mt-1 text-lg font-semibold tabular-nums text-white">
            {principalSharePercentage}%
          </span>
          <span className="text-xs text-slate-400">Principal</span>
        </div>
      </div>

      <div className="min-w-0 space-y-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 shrink-0 rounded-full bg-sky-400" />
          <div className="min-w-0">
            <p className="text-slate-300">Principal</p>
            <p className="truncate font-medium tabular-nums text-white">
              {formatCurrency(principal)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 shrink-0 rounded-full bg-fuchsia-500" />
          <div className="min-w-0">
            <p className="text-slate-300">Interest</p>
            <p className="truncate font-medium tabular-nums text-white">
              {formatCurrency(totalInterest)}
            </p>
          </div>
        </div>
        <p className="tabular-nums text-slate-400">
          Interest share: {interestSharePercentage}%
        </p>
      </div>
    </div>
  );
}

export function EmiCalculator() {
  const [inputs, setInputs] = useState<EmiInputs>(DEFAULT_EMI_INPUTS);
  const [shareMessage, setShareMessage] = useState("");

  const validationMessage = getValidationMessage(inputs);

  const results = useMemo(() => {
    if (validationMessage) {
      return null;
    }

    return calculateEmi(inputs);
  }, [inputs, validationMessage]);

  const schedule = useMemo(() => {
    if (validationMessage) {
      return [];
    }

    return buildAmortizationSchedule(inputs).slice(0, MAX_ROWS);
  }, [inputs, validationMessage]);

  const handleInputChange = <K extends keyof EmiInputs>(
    key: K,
    value: EmiInputs[K],
  ) => {
    setShareMessage("");
    setInputs((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleUnitChange = (unit: TenureUnit) => {
    setShareMessage("");
    setInputs((current) => {
      if (current.tenureUnit === unit) {
        return current;
      }

      return {
        ...current,
        tenureUnit: unit,
        tenure:
          unit === "years" ? current.tenure / 12 : current.tenure * 12,
      };
    });
  };

  const handleReset = () => {
    setInputs({ ...DEFAULT_EMI_INPUTS });
    setShareMessage("");
  };

  const handleCalculateClick = () => {
    const resultPanel = document.getElementById("results-panel");
    resultPanel?.scrollIntoView({ behavior: "smooth", block: "start" });
    setShareMessage(
      validationMessage
        ? validationMessage
        : "Results update instantly as you adjust the inputs.",
    );
  };

  const handleShare = async () => {
    if (!results) {
      return;
    }

    const summary = buildShareSummary(inputs, results);

    try {
      if (navigator.share) {
        await navigator.share({
          title: "EMI Summary",
          text: summary,
        });
        setShareMessage("Summary shared successfully.");
        return;
      }

      await navigator.clipboard.writeText(summary);
      setShareMessage("Summary copied to clipboard.");
    } catch {
      setShareMessage("Sharing was cancelled. You can try again anytime.");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="rounded-[2rem] border border-white/10 bg-white/6 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.4)] backdrop-blur-xl sm:p-8">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300">
            Smart Loan Planning
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
            EMI Calculator
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Plan your financial future with absolute precision. Compute your
            monthly installments, total interest outflow, and visual amortization
            schedules instantly.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {PRESET_LOANS.map((preset) => (
            <PresetChip
              key={preset.label}
              label={preset.label}
              description={preset.description}
              onClick={() => {
                setShareMessage("");
                setInputs({ ...preset.values });
              }}
            />
          ))}
        </div>

        <div className="mt-8 grid gap-6">
          <LoanAmountField
            value={inputs.principal}
            onChange={(value) => handleInputChange("principal", value)}
          />

          <InputField
            label="Annual interest rate"
            value={inputs.annualRate}
            min={0}
            max={30}
            step={0.05}
            onChange={(value) => handleInputChange("annualRate", value)}
            helperText="Typical bank rates"
            suffix="%"
            textInput
          />

          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <InputField
              label="Loan tenure"
              value={inputs.tenure}
              min={1}
              max={inputs.tenureUnit === "years" ? 35 : 420}
              step={inputs.tenureUnit === "years" ? 0.5 : 1}
              onChange={(value) => handleInputChange("tenure", value)}
              helperText="Flexible duration"
              suffix={inputs.tenureUnit === "years" ? "yrs" : "mos"}
            />

            <div className="grid h-[5.75rem] grid-cols-2 content-end rounded-2xl border border-white/10 bg-white/5 p-1">
              {(["years", "months"] as const).map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => handleUnitChange(unit)}
                  className={`rounded-xl px-5 py-3 text-sm font-medium capitalize transition-colors duration-200 ease-in-out ${
                    inputs.tenureUnit === unit
                      ? "bg-cyan-400 text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex min-h-12 flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCalculateClick}
            className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_16px_30px_rgba(56,189,248,0.35)] transition-colors duration-200 ease-in-out hover:brightness-110"
          >
            Calculate
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-200 ease-in-out hover:border-rose-400/40 hover:bg-rose-400/10 hover:text-white"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-slate-100 transition-colors duration-200 ease-in-out hover:border-cyan-400/40 hover:bg-white/8"
          >
            Share summary
          </button>
        </div>

        <div className="mt-5 min-h-[3.25rem]">
          {validationMessage ? (
            <p className="rounded-2xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
              {validationMessage}
            </p>
          ) : null}

          {shareMessage ? (
            <p className="mt-4 text-sm text-cyan-200">{shareMessage}</p>
          ) : null}
        </div>
      </section>

      <section className="space-y-6">
        <div
          id="results-panel"
          className="rounded-[2rem] border border-white/10 bg-slate-950/55 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.38)] backdrop-blur-xl sm:p-8"
        >
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            Result overview
          </p>
          <h3 className="mt-3 text-lg font-medium text-slate-200">
            Monthly EMI
          </h3>
          <div className="mt-3 min-h-[3.5rem] overflow-hidden sm:min-h-[4.5rem]">
            <p className="break-words text-3xl font-semibold tracking-tight text-white tabular-nums sm:text-4xl md:text-5xl">
              {results ? formatCurrency(results.emi) : "--"}
            </p>
          </div>
          <p className="mt-3 min-h-[2.5rem] text-sm leading-6 text-slate-400">
            {results
              ? `Across ${results.months} months, your total repayment becomes ${formatCompactCurrency(
                  results.totalPayable,
                )}.`
              : "Enter valid values to see instant repayment insights."}
          </p>

          <div className="mt-4 grid w-full grid-cols-3 gap-2 md:gap-4">
            <div className="flex flex-col justify-between rounded-xl border border-slate-700/50 bg-slate-800/50 p-3 md:p-4">
              <span className="mb-1 text-xs font-medium text-slate-400 md:text-sm">
                Loan principal
              </span>
              <span className="text-xs font-semibold tracking-tight whitespace-nowrap text-white tabular-nums sm:text-sm md:text-base lg:text-lg xl:text-xl">
                ₹{formatNumber(inputs.principal || 0)}
              </span>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-700/50 bg-slate-800/50 p-3 md:p-4">
              <span className="mb-1 text-xs font-medium text-slate-400 md:text-sm">
                Total interest
              </span>
              <span className="text-xs font-semibold tracking-tight whitespace-nowrap text-white tabular-nums sm:text-sm md:text-base lg:text-lg xl:text-xl">
                {results ? `₹${formatNumber(results.totalInterest)}` : "--"}
              </span>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-700/50 bg-slate-800/50 p-3 md:p-4">
              <span className="mb-1 text-xs font-medium text-slate-400 md:text-sm">
                Total payable
              </span>
              <span className="text-xs font-bold tracking-tight whitespace-nowrap text-blue-400 tabular-nums sm:text-sm md:text-base lg:text-lg xl:text-xl">
                {results ? `₹${formatNumber(results.totalPayable)}` : "--"}
              </span>
            </div>
          </div>

          {results ? (
            <div className="mt-8 rounded-3xl border border-white/10 bg-[#07111f]/80 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white">
                    EMI breakdown chart
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Understand how much goes toward principal versus interest.
                  </p>
                </div>
                <p className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                  Auto-updated
                </p>
              </div>
              <div className="mt-5 overflow-hidden">
                <BreakdownRing
                  principal={inputs.principal}
                  totalInterest={results.totalInterest}
                  totalPayable={results.totalPayable}
                />
              </div>
            </div>
          ) : null}

          {results ? (
            <div className="mt-6 rounded-3xl border border-emerald-400/20 bg-emerald-400/8 p-5">
              <p className="text-sm font-medium text-emerald-200">
                Affordability hint
              </p>
              <p className="mt-2 text-sm leading-6 text-emerald-50/90">
                {getAffordabilityHint(results)}
              </p>
            </div>
          ) : null}
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.32)] backdrop-blur-xl sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Amortization preview
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                First {MAX_ROWS} months for quick planning clarity.
              </p>
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-3xl border border-white/10">
            <div className="max-h-[28rem] overflow-auto">
              <table className="min-w-full table-fixed divide-y divide-white/10 text-left text-sm">
                <thead className="sticky top-0 bg-slate-950/95 backdrop-blur">
                  <tr className="text-slate-300">
                    <th className="w-16 px-3 py-3 font-medium">Month</th>
                    <th className="px-3 py-3 font-medium">EMI</th>
                    <th className="px-3 py-3 font-medium">Principal</th>
                    <th className="px-3 py-3 font-medium">Interest</th>
                    <th className="px-3 py-3 font-medium">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 bg-slate-950/40">
                  {schedule.length > 0 ? (
                    schedule.map((row) => (
                      <tr key={row.month} className="text-slate-200">
                        <td className="px-3 py-3 tabular-nums">{row.month}</td>
                        <td className="truncate px-3 py-3 tabular-nums">
                          {formatCurrency(row.emi)}
                        </td>
                        <td className="truncate px-3 py-3 tabular-nums">
                          {formatCurrency(row.principalPaid)}
                        </td>
                        <td className="truncate px-3 py-3 tabular-nums">
                          {formatCurrency(row.interestPaid)}
                        </td>
                        <td className="truncate px-3 py-3 tabular-nums">
                          {formatCurrency(row.balance)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        className="px-4 py-6 text-center text-slate-400"
                        colSpan={5}
                      >
                        Valid inputs will show your amortization schedule here.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
