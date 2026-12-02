import { useState } from "react";
import {
  calculateEMI,
  formatCurrency,
} from "./utils/calculateEMI";

export default function LoanCalculator() {
  const [amount, setAmount] = useState("500000");
  const [interestRate, setInterestRate] = useState("10");
  const [tenure, setTenure] = useState("5");
  const [tenureUnit, setTenureUnit] = useState("years");

  const principal = Number(amount);
  const rate = Number(interestRate);

  const months =
    tenureUnit === "years"
      ? Number(tenure) * 12
      : Number(tenure);

  // Input validation
  const errors = {};

  if (
    amount.trim() === "" ||
    !Number.isFinite(principal) ||
    principal < 1 ||
    principal > 1000000000000
  ) {
    errors.amount = "Enter a valid loan amount.";
  }

  if (
    interestRate.trim() === "" ||
    !Number.isFinite(rate) ||
    rate < 0 ||
    rate > 100
  ) {
    errors.interestRate =
      "Interest rate must be between 0 and 100%.";
  }

  if (
    tenure.trim() === "" ||
    !Number.isInteger(Number(tenure)) ||
    months < 1 ||
    months > 600
  ) {
    errors.tenure =
      "Enter a valid whole-number tenure (maximum 50 years).";
  }

  const isValid = Object.keys(errors).length === 0;

  // Automatically calculate EMI on every input change
  const result = isValid
    ? calculateEMI(principal, rate, months)
    : null;

  const principalPercentage = result
    ? Math.min(100, (principal / result.totalPayment) * 100)
    : 0;

  function handleReset() {
    setAmount("500000");
    setInterestRate("10");
    setTenure("5");
    setTenureUnit("years");
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white " +
    "px-4 py-3 text-slate-800 outline-none transition " +
    "focus:border-teal-600 focus:ring-2 focus:ring-teal-100 " +
    "aria-[invalid=true]:border-red-500";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4 sm:p-8">
      <div className="w-full max-w-4xl rounded-2xl bg-white p-5 shadow-lg sm:p-8">

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Loan EMI Calculator
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Calculate your monthly loan repayments.
          </p>
        </header>

        {/* Main layout */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

          {/* Input section */}
          <section className="flex flex-col gap-6">

            {/* Loan amount */}
            <div className="space-y-2">
              <label
                htmlFor="amount"
                className="block text-sm font-semibold text-slate-700"
              >
                Loan Amount (₹)
              </label>

              <input
                id="amount"
                type="number"
                min="1"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter loan amount"
                className={inputClass}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={
                  errors.amount ? "amount-error" : undefined
                }
              />

              {errors.amount && (
                <p id="amount-error" className="text-xs text-red-600">
                  {errors.amount}
                </p>
              )}
            </div>

            {/* Interest rate */}
            <div className="space-y-2">
              <label
                htmlFor="interestRate"
                className="block text-sm font-semibold text-slate-700"
              >
                Annual Interest Rate (%)
              </label>

              <input
                id="interestRate"
                type="number"
                min="0"
                max="100"
                step="any"
                value={interestRate}
                onChange={(e) =>
                  setInterestRate(e.target.value)
                }
                placeholder="Enter interest rate"
                className={inputClass}
                aria-invalid={Boolean(errors.interestRate)}
                aria-describedby={
                  errors.interestRate
                    ? "interest-error"
                    : undefined
                }
              />

              {errors.interestRate && (
                <p id="interest-error" className="text-xs text-red-600">
                  {errors.interestRate}
                </p>
              )}
            </div>

            {/* Loan tenure */}
            <div className="space-y-2">
              <label
                htmlFor="tenure"
                className="block text-sm font-semibold text-slate-700"
              >
                Loan Tenure
              </label>

              <div className="flex gap-3">
                <input
                  id="tenure"
                  type="number"
                  min="1"
                  step="1"
                  max={tenureUnit === "years" ? 50 : 600}
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                  placeholder="Enter tenure"
                  className={`${inputClass} min-w-0 flex-1`}
                  aria-invalid={Boolean(errors.tenure)}
                  aria-describedby={
                    errors.tenure ? "tenure-error" : undefined
                  }
                />

                <select
                  aria-label="Tenure unit"
                  value={tenureUnit}
                  onChange={(e) =>
                    setTenureUnit(e.target.value)
                  }
                  className="w-28 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>

              {errors.tenure && (
                <p id="tenure-error" className="text-xs text-red-600">
                  {errors.tenure}
                </p>
              )}
            </div>

            {/* Reset button */}
            <button
              type="button"
              onClick={handleReset}
              className="w-full cursor-pointer rounded-lg border border-teal-700 px-4 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-50 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
            >
              Reset Calculator
            </button>
          </section>

          {/* Result section */}
          <section
            aria-live="polite"
            className="min-w-0 rounded-xl bg-teal-950 p-5 text-white sm:p-7"
          >

            {/* Monthly EMI */}
            <div className="border-b border-teal-800 pb-6">
              <p className="text-sm text-teal-200">
                Monthly EMI
              </p>

              <h2 className="mt-3 break-all text-3xl font-bold sm:text-4xl">
                {result
                  ? formatCurrency(result.emi)
                  : "—"}
              </h2>
            </div>

            {/* Payment details */}
            <div className="space-y-5 py-6">

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-teal-200">
                  Principal Amount
                </span>

                <span className="break-all font-semibold">
                  {result
                    ? formatCurrency(principal)
                    : "—"}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-teal-200">
                  Total Interest
                </span>

                <span className="break-all font-semibold">
                  {result
                    ? formatCurrency(result.totalInterest)
                    : "—"}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-teal-800 pt-5">
                <span className="text-sm text-teal-200">
                  Total Repayment
                </span>

                <span className="break-all text-lg font-bold">
                  {result
                    ? formatCurrency(result.totalPayment)
                    : "—"}
                </span>
              </div>
            </div>

            {/* Payment breakdown */}
            {result && (
              <div className="mt-3">
                <div
                  className="flex h-3 w-full overflow-hidden rounded-full"
                  role="img"
                  aria-label={`Principal ${principalPercentage.toFixed(1)} percent, interest ${(100 - principalPercentage).toFixed(1)} percent`}
                >
                  <div
                    className="bg-teal-300 transition-all duration-300 motion-reduce:transition-none"
                    style={{
                      width: `${principalPercentage}%`,
                    }}
                  />

                  <div
                    className="bg-amber-400 transition-all duration-300 motion-reduce:transition-none"
                    style={{
                      width: `${100 - principalPercentage}%`,
                    }}
                  />
                </div>

                {/* Legend */}
                <div className="mt-4 flex flex-wrap gap-5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-teal-300" />

                    <span className="text-xs text-teal-100">
                      Principal
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />

                    <span className="text-xs text-teal-100">
                      Interest
                    </span>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-6 text-xs leading-relaxed text-slate-500">
          Calculations assume a fixed annual interest rate
          and exclude additional loan charges.
        </footer>
      </div>
    </main>
  );
}