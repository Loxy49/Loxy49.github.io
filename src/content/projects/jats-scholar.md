---
title: "JATS Scholar"
tagline: "Open research from verified journals, in one place."
summary: "A discovery platform for open research: browse abstracts, export citations, and jump to the original article."
category: "Research platform"
tint: "#E3ECF2"
tags: ["Team project", "Astro / Svelte"]
year: 2026
order: 2
team: "Open Journal Theme"
role: "Interface design and feature development"
website: "https://scholar.jatseditor.com"
github: "https://github.com/openjournalteam/jats-scholar"
cover: "/images/projects/jats-scholar-home.webp"
shots:
  - src: "/images/projects/jats-scholar-home.webp"
    alt: "JATS Scholar home page with a search box, publication statistics, and the latest publications."
    caption: "Public home page: search, publication statistics, and the latest publications."
  - src: "/images/projects/jats-scholar-publications.webp"
    alt: "JATS Scholar publication catalog with filters by institution, journal, year, and type."
    caption: "Browse publications: filter by institution, journal, year, and type."
  - src: "/images/projects/jats-scholar-article.webp"
    alt: "JATS Scholar article page with abstract, authors, keywords, and publication details."
    caption: "Article page: abstract, authors and affiliations, keywords, and publication details."
stack: ["Astro", "Svelte 5", "TypeScript", "Node.js", "MariaDB", "JATS XML"]
---

## The idea

JATS Scholar brings articles from verified journals into one searchable place. Readers browse abstracts and export citations, then go straight to the original article, while the records stay with their original publishers.

## The implementation

- Astro renders the public catalog on the server: publication lists, article pages, browse pages for journals and institutions, and a sitemap.
- A Node.js backend with MariaDB stores the catalog, with migrations and seed data for setting up the database. Svelte 5 powers the interactive parts of the admin area.
- Editors can import JATS XML files by upload or by URL and preview them before publishing.
- Admin login is protected with sessions, CSRF protection, and login rate limiting.
- Readers can search publications, filter them by institution, journal, year, and type, read article details, and export citations.
- I contributed to the interface design and built features alongside the team. [Name one or two specific features or screens you worked on.]

## About the preview

The screenshots show the public site at scholar.jatseditor.com.
