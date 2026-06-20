# Digital Heroes EMI Calculator

A premium, production-ready EMI Calculator web app built with `Next.js`, `TypeScript`, and `Tailwind CSS` for the Digital Heroes trial task.

## Features

- Correct EMI calculation using the standard formula
- Monthly EMI, total interest, and total payable summary
- Default values for instant usability
- Validation for invalid, empty, zero, and negative values
- Responsive premium fintech UI with dark theme and glassmorphism styling
- Preset loan scenarios
- Slider-assisted inputs
- EMI breakdown chart
- Amortization table preview
- Shareable EMI summary
- Vercel Hobby plan compatible with no paid services or APIs

## Tech Stack

- `Next.js`
- `React`
- `TypeScript`
- `Tailwind CSS`

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open https://digital-heroes-emi-calculator-ecru.vercel.app/

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Keep the default framework detection as `Next.js`.
4. No environment variables are required.
5. Deploy on the free Hobby plan.

## Project Structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  calculator/
    emi-calculator.tsx
    input-field.tsx
    preset-chip.tsx
    result-card.tsx
lib/
  emi.ts
```

## Notes

- All EMI calculations are client-side.
- No paid dependencies, premium assets, or external APIs are used.
- The app includes the required Digital Heroes CTA, plus visible name and email for submission and portfolio use.
