export function calculateEMI(amount, annualRate, months) {
  const monthlyRate = annualRate / 1200;

  let emi;

  if (monthlyRate === 0) {
    emi = amount / months;
  } else {
    const denominator = -Math.expm1(
      -months * Math.log1p(monthlyRate)
    );

    emi = (amount * monthlyRate) / denominator;
  }

  const totalPayment = emi * months;
  const totalInterest = Math.max(0, totalPayment - amount);

  return {
    emi,
    totalInterest,
    totalPayment,
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}