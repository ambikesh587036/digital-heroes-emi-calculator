export type TenureUnit = "years" | "months";

export type EmiInputs = {
  principal: number;
  annualRate: number;
  tenure: number;
  tenureUnit: TenureUnit;
};

export type EmiResults = {
  emi: number;
  totalPayable: number;
  totalInterest: number;
  months: number;
  monthlyRate: number;
};

export type AmortizationRow = {
  month: number;
  emi: number;
  principalPaid: number;
  interestPaid: number;
  balance: number;
};

export const MAX_LOAN_AMOUNT = 10_000_000_000;
export const MIN_LOAN_AMOUNT = 10_000;

export const DEFAULT_EMI_INPUTS: EmiInputs = {
  principal: 2500000,
  annualRate: 25,
  tenure: 20,
  tenureUnit: "years",
};

export const PRESET_LOANS: Array<{
  label: string;
  description: string;
  values: EmiInputs;
}> = [
  {
    label: "Home Loan",
    description: "Long tenure, balanced rate",
    values: {
      principal: 4500000,
      annualRate: 8.35,
      tenure: 25,
      tenureUnit: "years",
    },
  },
  {
    label: "Car Loan",
    description: "Fast-moving monthly planning",
    values: {
      principal: 850000,
      annualRate: 9.1,
      tenure: 7,
      tenureUnit: "years",
    },
  },
  {
    label: "Education Loan",
    description: "Career-first financing",
    values: {
      principal: 1200000,
      annualRate: 10.25,
      tenure: 10,
      tenureUnit: "years",
    },
  },
];

/** Round to nearest rupee — use only at display / summary boundaries. */
export function roundCurrency(value: number) {
  return Math.round(value);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(roundCurrency(value));
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(roundCurrency(value));
}

export function formatIndianInputNumber(value: number) {
  if (!value) {
    return "";
  }

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value);
}

export function parseIndianInputNumber(
  raw: string,
  max: number = MAX_LOAN_AMOUNT,
) {
  const digitsOnly = raw.replace(/[^\d]/g, "");

  if (!digitsOnly) {
    return 0;
  }

  const parsed = parseInt(digitsOnly, 10);

  if (Number.isNaN(parsed)) {
    return 0;
  }

  return Math.min(parsed, max);
}

export function formatCompactCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(roundCurrency(value));
}

export function getBreakdownPercentages(
  totalInterest: number,
  totalPayable: number,
) {
  if (totalPayable <= 0) {
    return {
      principalSharePercentage: 0,
      interestSharePercentage: 0,
    };
  }

  const interestSharePercentage = Math.round(
    (totalInterest / totalPayable) * 100,
  );
  const principalSharePercentage = 100 - interestSharePercentage;

  return { principalSharePercentage, interestSharePercentage };
}

export function getValidationMessage({
  principal,
  annualRate,
  tenure,
}: EmiInputs) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(tenure)
  ) {
    return "Please enter valid numeric values for all fields.";
  }

  if (principal <= 0) {
    return "Loan amount must be greater than zero.";
  }

  if (principal > MAX_LOAN_AMOUNT) {
    return `Loan amount cannot exceed ${formatCurrency(MAX_LOAN_AMOUNT)}.`;
  }

  if (annualRate < 0) {
    return "Interest rate cannot be negative.";
  }

  if (tenure <= 0) {
    return "Loan tenure must be greater than zero.";
  }

  return "";
}

export function getLoanMonths(tenure: number, tenureUnit: TenureUnit) {
  const tenureInMonths = tenureUnit === "years" ? tenure * 12 : tenure;
  return parseInt(String(tenureInMonths), 10);
}

export function calculateEmi(inputs: EmiInputs): EmiResults {
  const p = parseFloat(String(inputs.principal));
  const r = parseFloat(String(inputs.annualRate)) / 12 / 100;
  const n = getLoanMonths(inputs.tenure, inputs.tenureUnit);

  if (r === 0) {
    const exactEmi = p / n;
    const monthlyEMI = Math.round(exactEmi);
    const totalPayable = monthlyEMI * n;
    const totalInterest = totalPayable - p;

    return {
      emi: monthlyEMI,
      totalPayable,
      totalInterest,
      months: n,
      monthlyRate: r,
    };
  }

  const exactEmi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const monthlyEMI = Math.round(exactEmi);
  const totalPayable = monthlyEMI * n;
  const totalInterest = totalPayable - p;

  return {
    emi: monthlyEMI,
    totalPayable,
    totalInterest,
    months: n,
    monthlyRate: r,
  };
}

export function buildAmortizationSchedule(inputs: EmiInputs) {
  const results = calculateEmi(inputs);
  const rows: AmortizationRow[] = [];
  let balance = parseFloat(String(inputs.principal));
  const monthlyEMI = results.emi;

  for (let month = 1; month <= results.months; month += 1) {
    const isLastMonth = month === results.months;
    const interestPaid =
      results.monthlyRate === 0 ? 0 : balance * results.monthlyRate;

    let principalPaid =
      results.monthlyRate === 0 ? monthlyEMI : monthlyEMI - interestPaid;

    if (isLastMonth) {
      principalPaid = balance;
    } else {
      principalPaid = Math.min(principalPaid, balance);
    }

    balance = Math.max(balance - principalPaid, 0);

    rows.push({
      month,
      emi: monthlyEMI,
      principalPaid,
      interestPaid: isLastMonth ? monthlyEMI - principalPaid : interestPaid,
      balance,
    });
  }

  return rows;
}

export function getAffordabilityHint(results: EmiResults) {
  const recommendedMonthlyIncome = results.emi / 0.35;
  return `A safe planning rule is to keep EMIs under 35% of your monthly income. Recommended income: ${formatCurrency(
    recommendedMonthlyIncome,
  )}/month.`;
}

export function buildShareSummary(inputs: EmiInputs, results: EmiResults) {
  const tenureLabel =
    inputs.tenureUnit === "years"
      ? `${inputs.tenure} year${inputs.tenure > 1 ? "s" : ""}`
      : `${inputs.tenure} month${inputs.tenure > 1 ? "s" : ""}`;

  return [
    "EMI Summary",
    `Loan Amount: ${formatCurrency(inputs.principal)}`,
    `Interest Rate: ${inputs.annualRate}% p.a.`,
    `Tenure: ${tenureLabel}`,
    `Monthly EMI: ${formatCurrency(results.emi)}`,
    `Total Interest: ${formatCurrency(results.totalInterest)}`,
    `Total Payable: ${formatCurrency(results.totalPayable)}`,
  ].join("\n");
}
