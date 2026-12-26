# Medico — UP Medical Shop Website Template

## 1. What This Project Is

**Medico** is a simple, affordable, reusable website template designed for **retail medical shops and pharmacies operating in Uttar Pradesh (UP)**.

The **Uttar Pradesh Food Safety and Drug Administration (UP FSDA)** has mandated that medical stores maintain a public website displaying their licensing details, registered pharmacist credentials, premises address, and weekly-updated medicine stock list — accessible via a QR code/URL at the store billing counter.

This repo is the **demo template** used to show local medical shop owners how their compliant website will look and gather feedback before customizing for individual shops.

---

## 2. Business Model & Constraints

- **Target Audience**: Local retail chemists, medical stores, and small pharmacy owners in UP (Lucknow, Kanpur, Noida, Varanasi, Agra, Prayagraj, etc.).
- **Pricing Target**:
  - **One-time setup**: ₹2,000 – ₹5,000 max
  - **Annual maintenance**: ₹1,000 / year (domain/hosting/minor updates)
- **Design Philosophy**:
  - Simple, clean, trustworthy **green healthcare theme** (matching medical/pharmacy trust).
  - Single-page landing layout by default (with optional `/terms`, `/privacy`, and `/contact` pages if needed).
  - **Easy to rebrand per shop**: All shop info, licenses, pharmacist details, categories, stock list, and contact details live in centralized config (`src/config/site.ts` and `src/metadata/`).

### What This Project Is NOT (Non-Goals)

- **No Sign-Up / Sign-In / Auth**
- **No Full E-Commerce** (no cart, no checkout, no payment gateway, no order dashboard)
- **No Complex Backend / Database** required for the base template

### Customer Action Flow

- Visitors browse the shop's credentials, license info, medicine categories, and stock list.
- Clicking **Order / Enquire** on a medicine or category opens a simple **WhatsApp / Call dialog** (or direct `wa.me` / `tel:` link) so the customer can message or call the shop owner directly.

---

## 3. UP FSDA Mandatory Website Compliance Checklist

Based on UP Food Safety and Drug Administration (UP FSDA) directives and the Drugs & Cosmetics Act, 1940:

### Mandatory for All Retail Medical Shops in UP

| Requirement                  | Details to Display                                                                                  |
| :--------------------------- | :-------------------------------------------------------------------------------------------------- |
| **Firm / Shop Name**         | Exact registered name matching the Drug License                                                     |
| **License Holder Name**      | Full name of the proprietor / license holder                                                        |
| **Drug License Numbers**     | **Form 20** (general retail drugs) and **Form 21** (Schedules C & C1 drugs)                         |
| **Premises Address**         | Complete physical address of the licensed shop (with city & PIN)                                    |
| **Registered Pharmacist**    | Full name, **UP Pharmacy Council (UPPC)** registration number, and recent photograph                |
| **Medicine Stock Inventory** | Available medicines list, **updated at least once a week** with a visible **Last Updated** date     |
| **Counter QR Code / URL**    | Website URL or QR code displayed prominently at the billing counter for customer/inspector scanning |

### Additional for Hospital / In-Patient Pharmacies

- Manufacturer name, brand name, and generic name
- **PTR** (Price to Retailer / Purchase Price)
- **PTC** (Price to Consumer / Selling Price)

### General Pharmacy Disclosure Best Practices

- **Prescription Policy**: Clear notice that Schedule H / H1 medicines are dispensed only against a valid doctor's prescription.
- **Prohibited Drugs Notice**: Statement that NDPS / Schedule X restricted drugs are not sold online.
- **Contact / Grievance Details**: Shop phone number, WhatsApp number, email, and opening hours.

---

## 4. Technical Stack & Architecture

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + `shadcn/ui` (`@base-ui/react`) + Hugeicons
- **Package Manager**: `bun`
- **Tooling**: Biome (lint & import sort), Prettier (formatting), Husky + `lint-staged`
- **Structure**:
  - `src/app/` — thin route adapters (`/`, `/privacy`, `/terms`)
  - `src/modules/` — feature modules (`Home/Folds/`, `Privacy/`, `Terms/`)
  - `src/shared/` — universal brand blocks (`Section`, `Logo`, `BrandButton`, `HeaderText`, `DescriptionText`, `Breadcrumb`, `Loader`, `ErrorPage`, `Icons`)
  - `src/metadata/` — decoupled SEO metadata & JSON-LD structured data
  - `src/config/site.ts` — single source of truth for shop content, licenses, stock list, and contact info

---

## 5. Note on Compliance Verification

Store owners should always confirm the exact format of their drug license disclosure and weekly stock list with their regional **District Drug Inspector** or the official **UP FSDA portal** before going live.
