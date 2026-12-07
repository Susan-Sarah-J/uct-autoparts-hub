# AutoParts Hub — Full-Stack Automotive Parts E-Commerce Website

## 1. About the Company (UCT)
**Uptricks Services Pvt. Ltd. (UCT)** is an IT solutions and software development company that bridges academic learning with industrial software engineering through structured Full Stack Internship programs.

## 2. Background of the Project
The automotive aftermarket is rapidly transitioning toward online retail. Vehicle owners, DIY enthusiasts, and repair shops require a reliable platform to find exact-fit parts—such as brake pads, batteries, LED lighting, and engine components—quickly and accurately.

## 3. Problem Statement & Relevance
Ordering automotive parts online often leads to compatibility issues and poor user experience when platforms lack vehicle make/model filtering and clear part specifications. **AutoParts Hub** addresses this by providing a MERN stack e-commerce application with vehicle fitment filtering, live search, persistent cart state, demo checkout with tracking, and an admin management portal.

## 4. System Design
- **Frontend (`client/`):** React + Vite storefront with responsive CSS, vehicle make/category filters, persistent cart (`localStorage`), demo Stripe-style checkout, customer order history, and an Admin Panel.
- **Backend (`server/`):** Node.js + Express REST API serving product catalogs, order creation, and admin inventory management, backed by MongoDB (with an automatic in-memory fallback so you can run it immediately even without MongoDB installed locally).

## 5. Implementation Details
- **Tech Stack:** MongoDB, Express.js, React (Vite), Node.js.
- **Core Features:**
  - Browse and filter parts by **Vehicle Make** (Toyota, Honda, Ford) and **Category** (Brakes, Batteries, Lighting, Engine).
  - Live keyword search across titles and technical specifications.
  - Persistent shopping cart across browser reloads.
  - Demo checkout generating Order IDs and shipment tracking numbers.
  - Admin dashboard to monitor revenue/orders and add new automotive parts.

## 6. How to Run in VS Code
1. Open the `autoparts-hub` folder in **VS Code**.
2. Open the integrated terminal (`Ctrl + ~`).
3. Install dependencies:
   ```bash
   npm run install-all
   ```
4. Start both the Express backend and React frontend:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser.

## 7. Results & Key Learnings
- Built a complete 16-file MERN stack project structure ready for GitHub deployment.
- Learned RESTful API design with Express, Mongoose schema modeling, React state management, and full-stack project organization.
