# Development & deployment

How to run, structure and deploy the Mind3.ai website.
For the company overview, see [README.md](README.md).

```
mind3/
├── frontend/   React + Vite + TanStack Router + Tailwind — the website
└── backend/    Node + Express API — saves contact-form submissions to Supabase
```

## Run locally

Start the backend first, then the frontend, in two terminals.

```sh
# 1. Backend → http://localhost:4000
cd backend
cp .env.example .env      # then fill in SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY
npm install
npm run dev

# 2. Frontend → http://localhost:5173
cd frontend
npm install
npm run dev
```

In development the frontend forwards `/api/*` to the backend, so no extra setup is needed.

## Frontend (`frontend/`)

| Path | What it is |
| --- | --- |
| `src/routes/` | Pages, file-based routing (`index.tsx` → `/`, `about.tsx` → `/about`, …) |
| `src/components/` | Header, footer, animations, voice-agent section |
| `src/data/services.ts` | Services content shown on the site |
| `src/lib/api.ts` | Calls to the backend API |
| `src/styles.css` | Tailwind v4 theme and global styles |
| `public/` | Static files (favicon, robots.txt, logo) |

Scripts: `npm run dev`, `npm run build` (output in `dist/`), `npm run preview`, `npm test`, `npm run lint`.


## Backend (`backend/`)

| Path | What it is |
| --- | --- |
| `src/index.ts` | Express server setup |
| `src/routes/contact.ts` | `POST /api/contact`: validates and stores a submission |
| `src/routes/admin.ts` | `/api/admin/*`: login + list/update/delete leads for the admin portal |
| `src/routes/chat.ts` | `POST /api/chat`: chatbot "3" (Groq), with a per-IP rate limit |
| `src/lib/company.ts` | What "3" knows about the company: keep in sync with the services |
| `src/lib/supabase.ts` | Supabase client |
| `src/lib/database.types.ts` | Database types |
| `database/setup.sql` | Run once in a new Supabase project (SQL Editor): creates the leads table, security rules and admin fields |
| `database/migrations/` | The same changes as separate steps (history) |
| `supabase/config.toml` | Supabase project id |

Endpoints:

- `GET /api/health` returns `{ ok: true }`
- `POST /api/contact` takes `{ name, email, service?, message }` and returns `{ ok: true }` or `{ ok: false, error }`

Scripts: `npm run dev` (auto-reload), `npm run build`, `npm start` (runs the build in `dist/`).

# mind3


## Deploy to Vercel (one project, two services)

The repo deploys as **one Vercel project** using [Vercel Services](https://vercel.com/docs/services),
configured in [`vercel.json`](vercel.json):

| Service | Folder | Public path | What it is |
| --- | --- | --- | --- |
| `backend` | `backend/` | `/api/*` | Express API (receives the full path, e.g. `/api/contact`) |
| `frontend` | `frontend/` | everything else | Vite site; unknown paths fall back to `index.html` so `/about` etc. work on refresh |

Both are on the same domain, so the site calls `/api/...` directly: no API URL or CORS setup.

1. In Vercel: **Add New → Project**, import this GitHub repo.
2. **Root Directory:** leave empty (repo root, where `vercel.json` is). Leave build settings as they are.
3. Environment variables:

   | Name | Value |
   | --- | --- |
   | `SUPABASE_URL` | from `backend/.env` |
   | `SUPABASE_PUBLISHABLE_KEY` | from `backend/.env` |
   | `VITE_SITE_URL` | your site's public address, e.g. `https://mind3.ai` (used in the sitemap, robots.txt, canonical URLs and share previews; defaults to `https://mind3.ai`) |
   | `GROQ_API_KEY` | from `backend/.env` (powers chatbot "3") |
   | `GROQ_MODEL` | optional, defaults to `openai/gpt-oss-120b` |
   | `ADMIN_PASSWORD` | password for the admin portal at `/admin` |
   | `ADMIN_SECRET` | long random string that signs admin sessions (from `backend/.env`) |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API → `service_role` key (admin portal reads/manages leads) |

4. Deploy. Check `https://<your-site>.vercel.app/api/health` returns `{"ok":true}`,
   then send the contact form and look for the row in Supabase (`contact_submissions`).

To run both services together locally the way Vercel does: `vercel dev` from the repo root.

## SEO

- `robots.txt` and `sitemap.xml` are generated on every build by `frontend/seo-plugin.ts`, from the real list of pages and services, so new services appear automatically.
- Each page sets its own title, description, canonical URL and share tags through `frontend/src/lib/seo.ts`.
- `frontend/index.html` holds the business details as structured data (JSON-LD), and each service page adds `Service` + breadcrumb data.
- Share preview image: `frontend/public/og-image.png` (1200×630).
- After going live: add the site in Google Search Console, submit `https://<your-domain>/sitemap.xml`, and set up a Google Business Profile.
