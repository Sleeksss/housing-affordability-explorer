export function calculateAffordability(income, rent) {
  if (!Number.isFinite(income) || !Number.isFinite(rent) || income <= 0 || rent < 0) return null;
  const monthlyIncome = income / 12;
  return { monthlyIncome, afterRent: monthlyIncome - rent, ratio: rent / monthlyIncome * 100 };
}
export function describeRatio(ratio) {
  if (ratio < 30) return 'Below the 30% guideline. There may be more room for other expenses.';
  if (ratio < 50) return 'At or above the 30% guideline. Consider how other expenses fit your budget.';
  return 'At or above 50% of gross income. Rent may leave less room for other expenses.';
}
