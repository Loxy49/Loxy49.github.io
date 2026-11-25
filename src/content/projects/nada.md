---
title: "NADA"
tagline: "Receipts in, clean monthly recaps out."
summary: "A web system for recording expense receipts and exporting monthly recaps for accounting."
category: "Accounting web app"
tint: "#E4EEE6"
tags: ["PHP", "Web app"]
year: 2026
order: 1
website: "https://nada.chew.my.id"
github: "https://github.com/Loxy49/project-nada"
cover: "/images/projects/nada-overview.webp"
coverBare: true
shots:
  - src: "/images/projects/nada-overview.webp"
    alt: "Overview of NADA: dashboard, receipt form, receipt detail, and printable receipt."
    caption: "Overview: monthly recap, itemized receipts, printing, soft delete, and change history."
    bare: true
stack: ["PHP"]
---

## The idea

NADA, short for Nota Arsip Digital Akuntansi, keeps expense receipts in one digital archive. Employees record receipts as they happen, and the accounting team gets a monthly recap to use for archiving and reconciliation.

## The implementation

- Employees create itemized receipts, each item with a category, description, price, and quantity, plus an optional proof photo, and browse a searchable receipt list.
- The dashboard summarizes spending for the month, breaks it down by category in a donut chart, and shows a six-month trend line alongside the latest receipts.
- Monthly recaps export to Excel or PDF for the accounting team.
- Receipts can be printed in a formal A4 layout or as a compact receipt.
- Deleting a receipt requires a reason. Deleted receipts can be restored, and every change is recorded in an activity log.
- Admins manage categories, users, and receipt templates, and can lock accounting periods. Light and dark themes are built in.

## About the preview

The screenshots in this overview show sample data. NADA sits behind a login, so the overview stands in for a live demo.
