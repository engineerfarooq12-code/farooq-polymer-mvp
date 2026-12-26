# Muhammad Farooq Noor — Polymer Engineering Portfolio & AI Career Hub (MVP)

A full-stack Minimum Viable Product (MVP) web application showcasing the engineering portfolio, R&D formulations, blown film extrusion expertise, quality testing laboratory capabilities, and **OpenRouter-powered AI Career Assistant** of **Muhammad Farooq Noor, Polymer Engineer (B.E.)**.

- **Live Website URL:** https://farooq-polymer-portfolio.vercel.app/
- **GitHub Repository:** https://github.com/engineerfarooq12-code/farooq-polymer-mvp

---

## Key Features

- **Executive Spotlight Home (`/`):** Responsive hero with illuminated portrait spotlight, key metrics (16+ years R&D experience, 5 extruders, 5 China procurement visits including PVC Rigid/Soft Calender & Cast Extrusion lines, 3.08 GPA), core engineering pillars, and featured projects loaded from PostgreSQL.
- **Experience & Lab Matrix (`/experience`):** Career timeline (`Transworld Multipurpose Industries: May 2, 2010 – Present (2026)`, `Brother Industries (Dux)`, `Pelikan Pipe Internship`), education, certifications (`Lean Six Sigma White Belt`, `Engro Polymer & Chemicals`), and flexible packaging Quality Testing Lab matrix.
- **Filterable Projects Portfolio (`/projects`):** Live search and category filtering (`Formulation`, `R&D`, `Thesis`, `CAD`, `Procurement`, `Internship`) with expandable technical case-study modals backed by Supabase.
- **Context-Aware AI Chatbot (`/chat` + Floating Widget):** Powered by **OpenRouter** using **`nvidia/nemotron-3-ultra-550b-a55b:free`** (NVIDIA Nemotron 3 Ultra free tier). Injects verified CV context and live database projects into every prompt and saves conversation history in Supabase.
- **Persistent Contact Form (`/contact`):** Validated server-side inquiry submissions stored directly in Supabase PostgreSQL.
- **Authenticated Admin Dashboard (`/admin`):** Protected by Supabase Auth email/password login. Displays system health checks (`Supabase`, `Tables`, `OpenRouter`), full **Project CRUD** (Create / Edit / Delete), and **Inquiry Management** (review status updates & delete).

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend & Backend** | Next.js (App Router, TypeScript), React, Tailwind CSS |
| **Database & Auth** | Supabase (PostgreSQL + Row-Level Security + Auth) |
| **AI Chatbot** | OpenRouter API (`nvidia/nemotron-3-ultra-550b-a55b:free`) |
| **Source Control** | Git & GitHub (via GitHub Desktop) |
| **Hosting** | Vercel |

---

## System Architecture

```mermaid
flowchart LR
  User["Visitor / Recruiter Browser"] --> UI["Next.js Frontend Pages\n(/, /experience, /projects, /chat, /contact, /admin)"]
  UI --> API["Next.js Server API Routes\n(/api/projects, /api/experiences, /api/inquiries, /api/chat, /api/health)"]
  API --> DB[("Supabase PostgreSQL\nprojects, experiences, inquiries, chat_messages")]
  API --> Auth["Supabase Auth\n(Admin Session Verification)"]
  API --> AI["OpenRouter API\n(nvidia/nemotron-3-ultra-550b-a55b:free)"]
```

---

## Setup Instructions (Local Development)

### 1. Environment Variables
Create `.env.local` in the project root (ignored by `.gitignore`):

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
SUPABASE_SECRET_KEY=sb_secret_your_key_here
OPENROUTER_API_KEY=sk-or-v1-your_openrouter_key_here
OPENROUTER_MODEL=nvidia/nemotron-3-ultra-550b-a55b:free
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

*(Classic `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` names are also supported automatically.)*

### 2. Initialize Supabase Database
1. Open your Supabase project → **SQL Editor**.
2. Paste the full contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
3. Create an Admin login under **Authentication → Users → Add user** (email + password) so you can sign into `/admin`.

### 3. Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

### 4. Deploy to Vercel
1. Commit and push to GitHub using **GitHub Desktop** (verify `.env.local` is never committed).
2. Import the repository at [vercel.com](https://vercel.com).
3. Add the exact environment variables from `.env.local` in Vercel **Project Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your deployed `https://...vercel.app` URL).
4. Click **Deploy** and test CRUD (`/admin`), contact submissions (`/contact`), and the AI chatbot (`/chat`) on the live URL.

---

## Privacy Note
Sensitive personal identifiers (CNIC/NIC number, date of birth, and marital status) are intentionally excluded from the public website, seed database, AI system prompt, and repository.
