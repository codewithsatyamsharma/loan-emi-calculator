# Loan EMI Calculator

A responsive loan EMI calculator built using React,
Tailwind CSS v4 and Vite.

## Features

- Real-time EMI calculation
- Loan amount, interest rate and tenure inputs
- Input validation with error messages
- Monthly EMI and total interest calculation
- Total repayment calculation
- Zero-interest loan support
- Principal and interest breakdown
- Responsive design
- Reset functionality

## Tech Stack

- React
- JavaScript
- Tailwind CSS v4
- Vite

## Installation

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## EMI Formula

EMI = P × r × (1+r)^n / ((1+r)^n - 1)

- P: Principal loan amount
- r: Monthly interest rate
- n: Loan tenure in months

Total Interest = (EMI × n) - P

## Assumptions

Fixed interest rate with no additional loan charges.
