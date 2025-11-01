Product Listing Page (PLP) — Appscrip Task

This project contains a Product Listing Page built in two versions:

✅ Static HTML + CSS → (basic version)

✅ Next.js (SSR) + React → (main assignment)

Both match the design and requirements from the assignment.

 Project Structure
Appscrip-task-YourName/
├─ static-plp/          # HTML & CSS version
├─ components/          # Reusable React UI components
├─ pages/               # Next.js pages (SSR PLP in index.js)
└─ public/assets        # Product images

 Getting Started

Requirements: Node.js 18 or higher

npm install
npm run dev


Open: http://localhost:3000

This will show the PLP (Server-Side Rendered).

 Features

Fully responsive layout (desktop/tablet/mobile)

Filters: category, price range, rating

Search: keyword filter

Sorting: price and rating

Pagination: client-side

SSR data fetching using FakeStore API
→ Fallback local data if API is down

SEO ready
→ Title, meta description, alt tags, semantic HTML

 Additional Notes

Static HTML version available in static-plp/ folder

Images are optimized and stored locally

Clean folder structure and minimal dependencies

 Deployment Options

Vercel 