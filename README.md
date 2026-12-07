# VibeBill

Fast, print-ready billing and Statement of Account portal for VA Level III trainers—with split-tranche tracking, multi-batch cohorts, EWT calculation, tax-free reimbursements, and QR Ph remittance.

**Live URL:** [https://billing.webvi.be](https://billing.webvi.be)

## Features

- **18-Day Split & Staggered Cohort Tranches:** Switch globally or per batch between 1st Half (Days 1–9, `-A`), 2nd Half (Days 10–18, `-B`), and Full Term (Days 1–18, `-FULL`), with automatic `-MIX` invoice numbering and per-cohort 18-day progress bars when cohorts overlap.
- **Multi-Batch Support (Up to 4 Batches):** Add up to 4 `VA-L3-2026-B` batches on a single statement, each with its own tranche, interactive From/To calendar date picker, editable competency coverage description, and optional price overwrite.
- **Rate per Half, Payment Terms & Tax-Exempt Reimbursements:** Calculate fees using **Rate per Half** (9 days / 27 hours), set Payment Terms / Due Dates (`Due on Receipt`, `Net 7`, `Net 15`, `Net 30`, or Custom), apply `0%`, `5%`, or `10%` EWT strictly to taxable fees, and itemize tax-free reimbursements.
- **Optional E-Signature & Single-Page Print Export:** Upload a transparent PNG signature above the Trainer signatory line and export cleanly to a single-page US Letter PDF with automatic dense-print spacing and page-break protection.
- **Invoice History & One-Click Clone to 2nd Half:** Store statements locally with `Draft / Sent / Paid` status tracking, JSON backup export/import, and one-click **Clone → 2nd Half** conversion.
- **Multi-Bank Remittance, Smart QR Ph Cropper & Theme Switching:** Supports MariBank, Wise, GoTyme, GCash, Maya, BPI, BDO, UnionBank, and Custom Banks, paired with an interactive canvas cropper and System / Light / Dark theme switching.

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

## Scripts

- `npm run dev` — Start development server on port 3000
- `npm test` — Run unit tests (`node:test` via `tsx`)
- `npm run lint` — TypeScript typecheck (`tsc --noEmit`)
- `npm run build` — Build static production bundle into `./dist`

## Deployment

The included `.github/workflows/deploy.yml` workflow automatically installs dependencies, runs unit tests and typechecks, builds `./dist`, and deploys on pushes to `main`.

---

Powered by [WebVibe](https://webvi.be)
