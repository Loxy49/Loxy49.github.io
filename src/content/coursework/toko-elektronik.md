---
title: "Toko Elektronik"
course: "Pemrograman Web (Web Programming)"
date: "2026"
link: "https://github.com/Loxy49/toko-elektronik"
summary: "A sales management web app for an electronics store in native PHP and MySQL, with product CRUD, live search, and a public API panel. Built on my own."
tags: ["PHP", "MySQL", "JavaScript"]
detail: true
tagline: "Sales management for an electronics store."
tint: "#E6EEF8"
role: "Designed and built the whole app on my own"
stack: ["PHP (native)", "MySQL", "JavaScript", "DummyJSON API"]
shots:
  - src: "/images/coursework/toko-elektronik-dashboard.webp"
    alt: "Toko Elektronik dashboard with totals for products, categories, stock, and inventory value, and a table of the latest products."
    caption: "Dashboard: totals for products, categories, stock, and inventory value, plus the latest products."
  - src: "/images/coursework/toko-elektronik-products.webp"
    alt: "Toko Elektronik product table with a search box and Ubah and Hapus buttons for each product."
    caption: "Product management: live search, and add, edit, or delete products."
  - src: "/images/coursework/toko-elektronik-api.webp"
    alt: "Toko Elektronik external catalog showing smartphones and laptops loaded from the DummyJSON API."
    caption: "External catalog: smartphones and laptops loaded from the DummyJSON API."
---

## About the project

Toko Elektronik is a web app for managing the sales side of an electronics store. The owner can manage products such as laptops, smartphones, and tablets, keep an eye on stock, and see current product data from a public API.

It was built with native PHP and MySQL for the Web Programming course, semester 4B of the 2025/2026 academic year.

## What it does

- A dashboard with totals for products, categories, stock, and inventory value
- Full CRUD for products: add, view, edit, and delete
- Input validation: required fields, unique product codes, and number checks
- Live search that filters the product table right in the browser
- An API panel that lists smartphones and laptops from the public DummyJSON API
- Success and error notifications after every operation
- A responsive layout for desktop and mobile

## How it's built

A single `produk` table in MySQL holds the data: a unique product code, name, category, brand, price, stock, and a short description. Form requests go through a PHP handler that validates the input before it touches the database, while JavaScript takes care of page navigation, live search, and fetching products from the API.

## My part

I designed and built this one on my own, from the database and the PHP handlers to the interface and the API panel.
