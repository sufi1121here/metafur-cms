# metafur — Digital Marketing Agency & MERN CMS

A React + Vite + Tailwind CSS agency website paired with an Express + MongoDB (`server/`) CMS and single-role (`admin`) dashboard.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, React Router
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT Auth

## Setup & Running Locally

### 1. Backend (`server/`)
1. Copy `server/.env.example` to `server/.env` and configure your `MONGO_URI`, `JWT_SECRET`, and admin credentials (`ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`).
2. Install dependencies and start the API server:
   ```powershell
   cd server
   npm install
   npm run dev
   ```
   The API runs on `http://localhost:5000` and automatically seeds the `admin` user and initial site content.

### 2. Frontend (root)
1. Install dependencies and start the Vite dev server:
   ```powershell
   npm install
   npm run dev
   ```
2. Open `http://localhost:5173`.
3. Access the Admin CMS at `http://localhost:5173/admin/login` to manage **Leads**, **Services**, **Case Studies**, **Testimonials**, **Stats & Locations**, and **Site Settings** (logos, contact info, and admin account).
