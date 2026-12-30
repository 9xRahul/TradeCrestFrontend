/**
 * Pure calculation and formatting helpers for the Rule of 72, 114, and 144
 * compounding multiple calculators.
 */

export const COMPOUNDING_RULES = [
  {
    n: 72,
    k: 2,
    title: 'Rule of 72',
    verb: 'double',
    label: 'Doubling time',
    formula: 'Years ≈ 72 ÷ yearly return %',
    example: 'At 8% a year, about 9 years.',
  },
  {
    n: 114,
    k: 3,
    title: 'Rule of 114',
    verb: 'triple',
    label: 'Tripling time',
    formula: 'Years ≈ 114 ÷ yearly return %',
    example: 'At 8% a year, about 14.3 years.',
  },
  {
    n: 144,
    k: 4,
    title: 'Rule of 144',
    verb: 'quadruple',
    label: 'Quadrupling time',
    formula: 'Years ≈ 144 ÷ yearly return %',
    example: 'At 8% a year, about 18 years.',
  },
];

export const REFERENCE_RATES = [4, 6, 8, 10, 12, 15, 18, 20, 24];

export const LADDER_YEARS = [5, 10, 15, 20, 25, 30];

export const CURRENCY_OPTIONS = [
  { code: 'INR', symbol: '₹' },
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
];

export function exactYears(multiple, yearlyRatePercent) {
  return Math.log(multiple) / Math.log(1 + yearlyRatePercent / 100);
}

export function exactRate(multiple, years) {
  return (Math.pow(multiple, 1 / years) - 1) * 100;
}

export function formatOneDecimal(value) {
  if (!Number.isFinite(value)) return '–';
  return (Math.round(value * 10) / 10).toLocaleString('en-IN', {
    maximumFractionDigits: 1,
  });
}

export function formatCurrency(amount, currencyCode = 'INR') {
  try {
    return new Intl.NumberFormat(currencyCode === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return String(Math.round(amount));
  }
}
