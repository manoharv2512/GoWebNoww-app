# Knectaa / GoWebNow — Backend Setup, API Integration & Hostinger Deployment Guide

This reference guide explains:
1. How the **Node.js + Express + TypeScript + Prisma + MySQL** backend is structured and configured.
2. How each **API endpoint** is implemented and validated using shared Zod schemas.
3. How the APIs are **integrated into the Knectaa Home Screen** (`http://localhost:5173/`) and Admin Dashboard.
4. Step-by-step instructions to **deploy to Hostinger Premium Web Hosting** (with MySQL).

---

## 1. Monorepo Architecture

The repository uses **npm workspaces** with three packages:

```text
GoWebNow-app/
├── apps/
│   ├── api/                 # Node.js + Express + TypeScript + Prisma (MySQL) backend
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── seed.ts
│   │   ├── src/
│   │   │   ├── config/env.ts
│   │   │   ├── features/
│   │   │   │   ├── auth/
│   │   │   │   ├── contactLeads/
│   │   │   │   ├── demoRequests/
│   │   │   │   ├── home/
│   │   │   │   └── newsletter/
│   │   │   ├── lib/
│   │   │   ├── middleware/
│   │   │   ├── routes/health.routes.ts
│   │   │   ├── app.ts
│   │   │   └── server.ts
│   │   ├── .env.example
│   │   └── package.json
│   └── web/                 # React + TypeScript + Vite frontend
│       ├── public/.htaccess
│       ├── src/lib/api.ts
│       ├── src/Pages/knectaa3/
│       ├── src/Pages/AdminLeads/
│       └── vite.config.ts
├── packages/
│   └── shared/              # @gowebnow/shared — shared Zod schemas & TypeScript DTOs
│       └── src/
│           ├── home.ts
│           ├── leads.ts
│           └── index.ts
└── package.json             # Root scripts coordinating all workspaces
```

### Why `@gowebnow/shared`?
`packages/shared` holds the **single source of truth** for request validation (`zod`) and TypeScript DTO types (`DemoRequestDto`, `NewsletterSubscriberDto`, `ContactLead`, `HomeDataResponse`). Both `apps/api` and `apps/web` import from `@gowebnow/shared`, so request/response shapes stay strictly aligned.

---

## 2. Backend Setup (Step-by-Step)

### Tech Stack
- **Runtime:** Node.js + TypeScript (`tsx` for local watch mode, `tsc` for production build)
- **Web Framework:** Express (`apps/api/src/app.ts`)
- **Database:** MySQL via **Prisma ORM** (`apps/api/prisma/schema.prisma`)
- **Validation:** Zod (`apps/api/src/middleware/validate.ts` + `@gowebnow/shared`)
- **Auth:** JWT (`jsonwebtoken`) + `bcryptjs` password hashing (`ADMIN` role)
- **Security & Ops:** `helmet`, `cors`, `express-rate-limit`, `pino` + `pino-http`

### Database Models (`apps/api/prisma/schema.prisma`)
Using `provider = "mysql"`:
- `User`: Admin accounts (`id`, `email`, `passwordHash`, `role`).
- `DemoRequest`: Home screen "Get Free Demo" & Pricing plan requests (`id`, `name`, `businessName`, `phone`, `businessType`, `plan`, `billingCycle`, `source`, `status`, `notes`, timestamps).
- `NewsletterSubscriber`: Footer email subscriptions (`id`, `email`, `source`, `createdAt`).
- `ContactLead`: Contact form inquiries from `GetInTouch` (`id`, `name`, `email`, `phone`, `message`, `status`, timestamps).
- `PricingPlan` & `FaqItem`: Dynamic pricing cards and FAQs served on `/api/home` (seeded by `prisma/seed.ts`, with automatic fallback to built-in defaults if DB is empty or unavailable).

### Environment Configuration (`apps/api/.env`)
Copy `apps/api/.env.example` to `apps/api/.env` and set your MySQL connection string:

```env
NODE_ENV=development
PORT=4000
WEB_ORIGIN=http://localhost:5173
SERVE_WEB=false
DATABASE_URL=mysql://root:your_password@localhost:3306/knectaa
JWT_SECRET=change-this-to-a-long-random-secret-at-least-32-characters
ADMIN_EMAIL=admin@knectaa.in
ADMIN_PASSWORD=ChangeMe123!
WHATSAPP_NUMBER=919225193354
```

### Local Commands (Run from Repository Root)
1. **Install dependencies & build shared types:**
   ```bash
   npm install
   npm run build:shared
   ```
2. **Generate Prisma Client & push schema to local MySQL:**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```
3. **Start the backend API (`http://localhost:4000`):**
   ```bash
   npm run dev:api
   ```
4. **Start the frontend (`http://localhost:5173`) in another terminal:**
   ```bash
   npm run dev:web
   ```

---

## 3. Created APIs Reference

### Health Check
- **`GET /health`** (also mounted at **`GET /api/health`**)
  - Checks Express server and runs `SELECT 1` against MySQL.
  - Response:
    ```json
    {
      "ok": true,
      "status": "ok",
      "database": "connected",
      "timestamp": "2026-12-16T00:00:00.000Z"
    }
    ```

### Home Screen Data (Public)
- **`GET /api/home`**
  - Returns hero stats (with live shop counter `100 + demoCount`), pricing plans, FAQs, customer stories, and WhatsApp contact number.
  - Reads `PricingPlan` and `FaqItem` from MySQL when available, and gracefully falls back to default Knectaa content if unseeded or offline.

### Demo Requests (Home Screen Modal & Pricing Cards)
- **`POST /api/demo-requests`** (Public)
  - Request body:
    ```json
    {
      "name": "Ramesh Patel",
      "businessName": "Patel Kirana Store",
      "phone": "9876543210",
      "businessType": "Retail / Kirana Store",
      "plan": "Gold",
      "billingCycle": "annual",
      "source": "pricing-card"
    }
    ```
  - Validates with `CreateDemoRequestSchema`, normalizes phone digits (10–15 digits), stores in `DemoRequest`, returns `201 Created`.
- **`GET /api/demo-requests`** (Admin JWT required) — Lists all demo requests newest-first.
- **`PATCH /api/demo-requests/:id`** (Admin JWT required) — Updates `status` (`NEW` | `CONTACTED` | `CLOSED`) or `notes`.
- **`DELETE /api/demo-requests/:id`** (Admin JWT required) — Deletes a demo request.

### Newsletter Subscription (Home Screen Footer)
- **`POST /api/newsletter`** (Public)
  - Request body:
    ```json
    {
      "email": "owner@shop.in",
      "source": "home-footer"
    }
    ```
  - Validates email with `SubscribeNewsletterSchema`, checks duplicates cleanly, returns `{ "subscriber": ..., "alreadySubscribed": false }`.
- **`GET /api/newsletter`** (Admin JWT required) — Lists all subscribers.
- **`DELETE /api/newsletter/:id`** (Admin JWT required) — Removes a subscriber.

### Contact Leads (`GetInTouch` Form)
- **`POST /api/contact-leads`** (Public) — Validates with `CreateContactLeadSchema` and saves to `ContactLead`.
- **`GET /api/contact-leads`**, **`GET /api/contact-leads/:id`**, **`PATCH /api/contact-leads/:id`**, **`DELETE /api/contact-leads/:id`** (Admin JWT required).

### Admin Authentication
- **`POST /api/auth/login`** (Public)
  - Body: `{ "email": "admin@knectaa.in", "password": "ChangeMe123!" }`
  - Returns `{ "token": "<jwt>", "user": { "id", "email", "role" } }`.
  - Send `Authorization: Bearer <token>` header to access protected admin endpoints.

---

## 4. Frontend Integration Walkthrough

### 1) Vite Dev Proxy (`apps/web/vite.config.ts`)
During local development (`http://localhost:5173`), Vite proxies `/api/*` and `/health` requests directly to `http://localhost:4000`, preventing CORS issues without extra configuration.

### 2) Typed API Client (`apps/web/src/lib/api.ts`)
- Reads `import.meta.env.VITE_API_URL ?? ""`.
- When empty (local Vite dev proxy OR single-app production deployment on Hostinger), requests go to relative `/api/...` URLs.
- When set (split hosting), requests go to `${VITE_API_URL}/api/...`.
- Automatically attaches `Authorization: Bearer <token>` from `localStorage` (`knectaa_admin_token`) for admin calls.

### 3) Home Screen (`apps/web/src/Pages/knectaa3/`)
- **`index.tsx`**:
  - Calls `api.getHomeData()` on mount to hydrate Hero stats, Pricing plans, Stories, FAQs, and WhatsApp number.
  - **`submitDemo`**: Submits the "Set Up Your Shop / Free Demo" modal form to `POST /api/demo-requests` (including selected `plan` & `billingCycle` if opened from a Pricing card), shows loading & toast feedback, and opens WhatsApp with pre-filled business details.
  - **`subscribe`**: Submits the footer email form to `POST /api/newsletter`, updates UI to subscribed state, and handles duplicate/validation messages.
- **`Hero.tsx`**, **`Pricing.tsx`**, **`Stories.tsx`**, **`FAQFooter.tsx`**: Accept dynamic API props with seamless fallback to default content.

### 4) Contact Form & Admin Dashboard
- **`apps/web/src/components/GetInTouch/index.tsx`**: Submits to `POST /api/contact-leads` with loading state and success/error alert.
- **`apps/web/src/Pages/AdminLeads/index.tsx`** (route: `/admin/leads`): Admin login + tabbed dashboard to view, update status (`NEW` / `CONTACTED` / `CLOSED`), and delete Demo Requests, Newsletter Subscribers, and Contact Leads.

---

## 5. Step-by-Step Deployment on Hostinger Premium Web Hosting

Hostinger's modern hPanel supports **Node.js Web Apps** with GitHub integration and **MySQL databases**. Because `apps/api` automatically serves `apps/web/dist` when `NODE_ENV=production` (or `SERVE_WEB=true`), you can deploy both the React frontend and Express API together as **one unified application** on Hostinger.

### Option A (Recommended): Deploy Full-Stack Node.js + React App via Hostinger hPanel

#### Step 1: Create the MySQL Database in Hostinger hPanel
1. Log in to **Hostinger hPanel**.
2. Go to **Databases** → **Management** (MySQL Databases).
3. Create a new database, username, and strong password.
4. Copy your details:
   - **Database Host:** usually `localhost` (or `127.0.0.1` / the host shown in hPanel)
   - **Database Name:** e.g. `u123456789_knectaa`
   - **Username:** e.g. `u123456789_knectaa`
   - **Password:** your strong MySQL password
5. Build your Prisma connection string (URL-encode special characters in password if any, e.g. `@` → `%40`):
   ```text
   mysql://u123456789_knectaa:YOUR_PASSWORD@localhost:3306/u123456789_knectaa
   ```

#### Step 2: Push Your Latest Code to GitHub
Make sure `.env` is NOT committed (it is already in `.gitignore`):
```bash
git status
git add .
git commit -m "Complete Node.js Express MySQL backend and Knectaa home screen integration"
git push origin HEAD
```

#### Step 3: Create the Web App in Hostinger hPanel
1. In hPanel, go to **Websites** → **Add Website** (or **Create site**) → select **Web App** (Node.js).
2. Choose your domain (or temporary Hostinger subdomain).
3. Select **Import Git Repository** and connect your GitHub repository & branch.
4. Configure the build and start settings:
   - **Node.js Version:** `20.x` or `22.x` (LTS)
   - **Package Manager:** `npm`
   - **Build Command:**
     ```bash
     npm run build
     ```
     *(This builds `@gowebnow/shared`, builds the React Vite frontend into `apps/web/dist`, generates Prisma Client, and compiles Express into `apps/api/dist`.)*
   - **Start Command / Entry Point:**
     ```bash
     npm start
     ```
     *(Runs `node dist/server.js` inside `apps/api`.)*

#### Step 4: Set Environment Variables in Hostinger Web App Settings
Add these environment variables in hPanel's Web App dashboard:

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `SERVE_WEB` | `true` |
| `WEB_ORIGIN` | `https://yourdomain.com` |
| `DATABASE_URL` | `mysql://u123456789_knectaa:YOUR_PASSWORD@localhost:3306/u123456789_knectaa` |
| `JWT_SECRET` | A strong random 32+ character string |
| `ADMIN_EMAIL` | `admin@yourdomain.com` |
| `ADMIN_PASSWORD` | Strong admin password |
| `WHATSAPP_NUMBER` | `919225193354` |

*(Do not hardcode `PORT` if Hostinger injects `PORT` automatically; `apps/api` already reads `process.env.PORT`.)*

#### Step 5: Initialize MySQL Tables & Seed Admin User
Open Hostinger's **SSH / Terminal** (or run against the remote MySQL if remote MySQL access is enabled) in your project root and run:
```bash
npm run db:push
npm run db:seed
```
*(Alternatively, if SSH is unavailable, enable Remote MySQL temporarily in hPanel, set `DATABASE_URL` locally in `apps/api/.env` with Hostinger's MySQL hostname, run `npm run db:push` and `npm run db:seed` from your PC, then revert local `.env` and disable Remote MySQL.)*

#### Step 6: Deploy & Verify
1. Click **Deploy** in hPanel.
2. Visit:
   - `https://yourdomain.com/` → Knectaa Home Screen
   - `https://yourdomain.com/health` → Should return `{"ok":true,"status":"ok","database":"connected",...}`
   - `https://yourdomain.com/api/home` → Should return live home screen JSON
   - `https://yourdomain.com/admin/leads` → Log in with your seeded `ADMIN_EMAIL` and `ADMIN_PASSWORD` to view captured leads.

---

### Option B: Static Frontend on Hostinger `public_html` + External Node.js API
If you ever prefer hosting only the static Vite build in `public_html` and hosting the Node.js API on a separate Node host (e.g., Hostinger VPS, Render, or Railway):
1. Set `VITE_API_URL=https://api.yourdomain.com` in `apps/web/.env.production` before building.
2. Run `npm run build:web`.
3. Upload the contents of `apps/web/dist/` (which already includes `.htaccess` for React Router SPA fallback!) into `public_html/` via Hostinger File Manager.
4. Deploy `apps/api` + `packages/shared` to your Node host with `WEB_ORIGIN=https://yourdomain.com`.
