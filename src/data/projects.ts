export interface Shot { src: string; alt: string; caption?: string; bare?: boolean }
export interface Project {
  slug: string; title: string; tagline: string; summary: string;
  tags: string[]; year: number; website?: string; github?: string; cover?: string; coverBare?: boolean; team?: string; role?: string; category: string; tint?: string;
  shots: Shot[]; stack: string[]; idea: string; implementation: string[]; note?: string;
}
// Add real screenshots to /public/images/projects/ and set `src` (e.g. '/images/projects/nada-dashboard.webp').
export const projects: Project[] = [
  {
    slug: 'nada',
    category: 'Accounting web app',
    tint: '#E4EEE6',
    title: 'NADA',
    tagline: 'Receipts in, clean monthly recaps out.',
    summary: 'A web system for recording expense receipts and exporting monthly recaps for accounting.',
    tags: ['PHP', 'Web app'],
    year: 2026,
    website: 'https://nada.chew.my.id',
    github: 'https://github.com/Loxy49/project-nada',
    cover: '/images/projects/nada-overview.webp',
    coverBare: true,
    shots: [
      { src: '/images/projects/nada-overview.webp', alt: 'Overview of NADA: dashboard, receipt form, receipt detail, and printable receipt.', caption: 'Overview: monthly recap, itemized receipts, printing, soft delete, and change history.', bare: true }
    ],
    stack: ['PHP'], // edit: add the framework, database, and chart library you actually used
    idea: 'NADA, short for Nota Arsip Digital Akuntansi, keeps expense receipts in one digital archive. Employees record receipts as they happen, and the accounting team gets a monthly recap to use for archiving and reconciliation.',
    implementation: [
      'Employees create itemized receipts, each item with a category, description, price, and quantity, plus an optional proof photo, and browse a searchable receipt list.',
      'The dashboard summarizes spending for the month, breaks it down by category in a donut chart, and shows a six-month trend line alongside the latest receipts.',
      'Monthly recaps export to Excel or PDF for the accounting team.',
      'Receipts can be printed in a formal A4 layout or as a compact receipt.',
      'Deleting a receipt requires a reason. Deleted receipts can be restored, and every change is recorded in an activity log.',
      'Admins manage categories, users, and receipt templates, and can lock accounting periods. Light and dark themes are built in.'
    ],
    note: 'The screenshots in this overview show sample data. NADA sits behind a login, so the overview stands in for a live demo.'
  },
  {
    slug: 'jats-scholar',
    category: 'Research platform',
    tint: '#E3ECF2',
    title: 'JATS Scholar',
    tagline: 'Open research from verified journals, in one place.',
    summary: 'A discovery platform for open research: browse abstracts, export citations, and jump to the original article.',
    tags: ['Team project', 'Astro / Svelte'],
    year: 2026,
    team: 'Open Journal Theme',
    role: 'Interface design and feature development',
    website: 'https://scholar.jatseditor.com',
    github: 'https://github.com/openjournalteam/jats-scholar',
    cover: '/images/projects/jats-scholar-home.webp',
    shots: [
      { src: '/images/projects/jats-scholar-home.webp', alt: 'JATS Scholar home page with a search box, publication statistics, and the latest publications.', caption: 'Public home page: search, publication statistics, and the latest publications.' },
      { src: '/images/projects/jats-scholar-publications.webp', alt: 'JATS Scholar publication catalog with filters by institution, journal, year, and type.', caption: 'Browse publications: filter by institution, journal, year, and type.' },
      { src: '/images/projects/jats-scholar-article.webp', alt: 'JATS Scholar article page with abstract, authors, keywords, and publication details.', caption: 'Article page: abstract, authors and affiliations, keywords, and publication details.' }
    ],
    stack: ['Astro', 'Svelte 5', 'TypeScript', 'Node.js', 'MariaDB', 'JATS XML'],
    idea: 'JATS Scholar brings articles from verified journals into one searchable place. Readers browse abstracts and export citations, then go straight to the original article, while the records stay with their original publishers.',
    implementation: [
      'Astro renders the public catalog on the server: publication lists, article pages, browse pages for journals and institutions, and a sitemap.',
      'A Node.js backend with MariaDB stores the catalog, with migrations and seed data for setting up the database. Svelte 5 powers the interactive parts of the admin area.',
      'Editors can import JATS XML files by upload or by URL and preview them before publishing.',
      'Admin login is protected with sessions, CSRF protection, and login rate limiting.',
      'Readers can search publications, filter them by institution, journal, year, and type, read article details, and export citations.',
      'I contributed to the interface design and built features alongside the team. [Name one or two specific features or screens you worked on.]'
    ],
    note: 'The screenshots show the public site at scholar.jatseditor.com.'
  }
];
export interface Coursework { title: string; course: string; date: string; link: string }
export const coursework: Coursework[] = [
  { title: 'Sample Assignment', course: '[Course name]', date: '2026-11-01', link: '#' }
];
