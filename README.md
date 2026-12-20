# MoodFlow — Pre-Launch Marketing Site

Pre-launch marketing site and waitlist for **MoodFlow**, a private digital diary and mood journal for Android with optional, permission-based sharing with trusted people.

## Stack

- **Next.js (App Router)** + **TypeScript** + **Tailwind CSS**
- **Framer Motion** (component transitions, accordions, interactive previews)
- **GSAP + ScrollTrigger** (scroll-scrubbed statement, pinned 4-step story, flowing line draw)
- **Lenis** (smooth scrolling synced with ScrollTrigger)
- **Zod** (server-side schema validation)
- **React Markdown + remark-gfm** (build-time rendering for `assets/privacy-policy.md` and `assets/terms-and-conditions.md`)
- **Supabase** (`waitlist` and `contact_messages` tables via server-only Route Handlers)

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` from `.env.local.example` and add your Supabase project values (see **Supabase setup** below):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=
   SUPABASE_SERVICE_ROLE_KEY=
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Supabase setup

Use a **dedicated Supabase project** for this website only. Never expose `SUPABASE_SERVICE_ROLE_KEY` in browser code or commit `.env.local`.

1. **Create the Supabase project**
   - Sign in to [https://supabase.com/dashboard](https://supabase.com/dashboard), click **New project**, pick a name (e.g. `moodflow-web`), set a database password, and wait for provisioning.

2. **Run `supabase/schema.sql`**
   - Open **SQL Editor → New query** in your Supabase project.
   - Paste the entire contents of `supabase/schema.sql` (also mirrored in `supabase/manual-sql/01_initial_schema.sql`) and click **Run**.
   - This creates `public.waitlist` and `public.contact_messages`, enforces email format/length constraints and unique normalized emails, and enables Row Level Security with **no public policies** (so the anon key can read or write nothing).

3. **Copy your URL and service role key into `.env.local`**
   - In Supabase, go to **Project Settings → API**.
   - Copy **Project URL** into `NEXT_PUBLIC_SUPABASE_URL` in `.env.local`.
   - Copy the **service_role** secret key into `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.

4. **Test locally**
   - Start the dev server with `npm run dev`.
   - Confirm the waitlist works:
     - [ ] Submit a test email in the Hero, Nav modal, or Final CTA waitlist form.
     - [ ] Confirm you see `"You're in. Talk soon."`.
     - [ ] Open Supabase **Table Editor → waitlist** and verify the new row appears with `email`, `email_normalized`, `source`, `user_agent`, and `created_at`.
     - [ ] Submit the exact same email again (even with uppercase letters or extra spaces) and confirm the UI shows `"You're already on the list."` without creating a duplicate row.
     - [ ] Submit an invalid email like `not-an-email` and confirm an inline validation message appears in warm rust (`#B96E59`).
     - [ ] Submit a test message on `/contact` and confirm the row appears in **Table Editor → contact_messages**.

5. **Add the same environment variables in Vercel**
   - In Vercel **Project Settings → Environment Variables**, add:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `SUPABASE_SERVICE_ROLE_KEY` (server-side secret; do not expose as `NEXT_PUBLIC_*`)

---

## If the waitlist says not configured

1. Confirm `.env.local` is in the **project root** (next to `package.json`), named `.env.local` (not `.env.local.txt` or inside `src/`).
2. Confirm it contains both exact variable names without quotes or spaces around `=`:
   - `NEXT_PUBLIC_SUPABASE_URL` (your `https://<project-ref>.supabase.co` URL)
   - `SUPABASE_SERVICE_ROLE_KEY` (your **service_role / secret** key from Supabase **Project Settings → API**, **not** the `anon` or `sb_publishable_` key)
3. Run `npm run check:env` to verify both variables are detected and formatted cleanly (it prints only `yes`/`no`).
4. **Restart the dev server** (`Ctrl+C`, then `npm run dev`) after any edit to `.env.local` — Next.js only reads `.env.local` on startup.
5. On **Vercel**, add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` under **Project Settings → Environment Variables** and trigger a fresh **Redeploy**.

---

## Exporting the Waitlist as CSV

1. Open your Supabase project dashboard and go to **Table Editor → waitlist**.
2. Click the **Export** button (top toolbar of the table view) and select **Export to CSV** (or run `select email_normalized, source, created_at from public.waitlist order by created_at asc;` in the **SQL Editor** and click **Download CSV**).

---

## Deploying to Vercel

```bash
npm run lint
npm run build
```

Push the repository to GitHub/GitLab/Bitbucket, import the project in Vercel, add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`, and deploy.

---

## Remaining Asset Placeholders

1. **Founder Photo (`src/components/sections/FounderNoteSection.tsx`)**
   - Replace the `"Add your photo"` portrait frame with your photo (`next/image`) when ready.
2. **App Screenshots (`src/components/AppScreenshot.tsx`, `HeroSection.tsx`, `PinnedStorySection.tsx`)**
   - Follow the `TODO` comments in `src/components/AppScreenshot.tsx` when ready to swap the abstract brand visuals for real Android screenshots.
3. **Play Store Badge (`src/components/sections/HeroSection.tsx`, `src/components/Footer.tsx`)**
   - Replace `"Google Play, coming soon"` with the official Play Store badge once live.
