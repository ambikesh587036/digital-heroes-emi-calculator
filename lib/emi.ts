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

export const DEFAULT_EMI_INPUTS: EmiInputs = {
  principal: 2500000,
  annualRate: 8.5,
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

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCompactCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export function getValidationMessage({
  principal,
  annualRate,
  tenure,
}: EmiInputs) {
  if (!Number.isFinite(principal) || !Number.isFinite(annualRate) || !Number.isFinite(tenure)) {
    return "Please enter valid numeric values for all fields.";
  }

  if (principal <= 0) {
    return "Loan amount must be greater than zero.";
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
  const months = tenureUnit === "years" ? tenure * 12 : tenure;
  return Math.round(months);
}

export function calculateEmi(inputs: EmiInputs): EmiResults {
  const months = getLoanMonths(inputs.tenure, inputs.tenureUnit);
  const monthlyRate = inputs.annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emi = inputs.principal / months;
    const totalPayable = emi * months;

    return {
      emi,
      totalPayable,
      totalInterest: totalPayable - inputs.principal,
      months,
      monthlyRate,
    };
  }

  const growthFactor = Math.pow(1 + monthlyRate, months);
  const emi =
    (inputs.principal * monthlyRate * growthFactor) / (growthFactor - 1);
  const totalPayable = emi * months;
  const totalInterest = totalPayable - inputs.principal;

  return {
    emi,
    totalPayable,
    totalInterest,
    months,
    monthlyRate,
  };
}

export function buildAmortizationSchedule(inputs: EmiInputs) {
  const results = calculateEmi(inputs);
  const rows: AmortizationRow[] = [];
  let balance = inputs.principal;

  for (let month = 1; month <= results.months; month += 1) {
    const interestPaid = results.monthlyRate === 0 ? 0 : balance * results.monthlyRate;
    const principalPaid = Math.min(results.emi - interestPaid, balance);
    balance = Math.max(balance - principalPaid, 0);

    rows.push({
      month,
      emi: results.emi,
      principalPaid,
      interestPaid,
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
