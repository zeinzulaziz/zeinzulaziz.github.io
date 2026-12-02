---
title: 'Building InvoiceMu: From Quote to Follow-Up in One Place'
date: 2026-11-28
type: article
description: Why I built a private invoice workspace for small service businesses, and what it actually does.
tags:
  - invoice
  - firebase
  - case study
draft: false
---

## The problem

Small service businesses lose time at the edge of the work: quoting, sending the invoice, following up, and remembering who paid. Makeup artists and similar sole traders often handle that with a spreadsheet, a chat thread, and memory. InvoiceMu was built for that gap.

## What I built

A browser-based workspace that takes an invoice from the first line item to a PDF sent over WhatsApp. It runs on vanilla JavaScript and Firebase with no build step, and installs on phones as a PWA.

![InvoiceMu invoice dashboard](/assets/img/invoice.webp)

The main flow covers:

- A multi-step form for client, line items, and payment, with inline validation
- Auto-incrementing invoice numbers and dynamic service rows
- Totals for discounts, down payments, and remaining balance
- Five PDF templates, a custom accent color, and separate logo uploads
- Loyalty discounts that appear as a voucher for returning clients
- WhatsApp sharing with a formatted summary, plus PDF export through jsPDF
- Payment status, client search, month filter, and pagination
- Analytics for best-selling services, monthly revenue, and top clients

## Technical contribution

The app uses Firebase Auth for per-user accounts and Cloud Firestore for records, with offline persistence on the device. Every invoice change writes a field-by-field audit log that can be searched and exported. An admin panel can create accounts, set roles, reset passwords by email, export JSON or CSV, and import invoices from CSV with a preview before anything is written.

Output is escaped with `escapeHtml`, and storage calls are wrapped in try-catch. The layout is mobile-first, with a sidebar on desktop and bottom navigation on phones.

## What is true today

The workspace is private. Each user signs in with their own account, and access details are available on request. The full feature list and the current state of the project live on the [InvoiceMu project page](/project/invoice/).
