# AbachainLagos (React + Supabase)

The AbachainLagos menu site rebuilt with React + Vite. Customers browse the
menu by category and order directly on WhatsApp. The admin dashboard updates a
shared Supabase menu, so changes reach every customer.

## Stack

- React 19
- React Router 7
- Vite 8
- Supabase (Postgres, Auth, Storage, Realtime)
- Plain CSS (no UI framework)

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

The site works without Supabase credentials in **local demo mode** — the admin
saves to `localStorage`, which only affects that browser. Add Supabase to make
the menu shared across devices.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql).
   This creates the tables, row-level security, image bucket, and realtime
   publication.
3. Open **Authentication → Users → Add user** and create your admin account.
   Confirm the email if email confirmation is enabled.
4. Copy that user’s **UID** and grant menu access in the SQL editor:

   ```sql
   insert into public.menu_admins (user_id)
   values ('paste-the-user-uid-here')
   on conflict (user_id) do nothing;
   ```

   Only users in `menu_admins` can edit the menu or upload photos. Other
   signed-in accounts can read the menu but their writes are rejected.

5. Open **Project Settings → API** and copy:
   - Project URL
   - `anon` public key
6. In **Authentication → URL Configuration → Redirect URLs**, add
   `http://localhost:5173/admin/reset-password` and your production equivalent
   (e.g. `https://your-site.netlify.app/admin/reset-password`). This is where
   the **Forgot password?** email link returns.
7. Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

8. Restart the dev server. Log in at `/admin` with the user from step 3.
9. If the database is empty, use **Reset menu to original** in the admin footer
   to load the starter menu.

The `anon` key is safe to expose. Never put the `service_role` key in the
frontend. Row-level security allows public reads, while only users listed in
`menu_admins` can write.

If you see `permission denied for table categories`, re-run
`supabase/schema.sql` (it is safe to run again). It grants the `anon` and
`authenticated` roles access to the menu tables.

## Netlify

Set the same two variables in **Netlify → Site configuration → Environment
variables**, then redeploy:

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

Vite bakes these values into the build, so changing them requires a new deploy.
`public/_redirects` already includes the SPA fallback needed for `/admin` and
`/menu/:slug` routes.

## Routes

| Route             | Page             | What it shows                                   |
| ----------------- | ---------------- | ----------------------------------------------- |
| `/`               | `Home`           | Hero, categories, featured dishes, how it works |
| `/menu`           | `Menu`           | Full menu with category filter + search         |
| `/menu/:slug`     | `CategoryPage`   | A single category (e.g. `/menu/abacha`)         |
| `/admin/login`    | `AdminLogin`     | Supabase staff sign-in                          |
| `/admin`          | `AdminDashboard` | Prices, dishes, photos and categories           |

## Admin

Open `/admin` (or the “Staff login” link in the footer).

With Supabase configured:

- Sign in with the admin user created in Supabase Auth.
- Changes are saved to Postgres and broadcast to open customer tabs.
- Uploaded photos go to the public `menu-images` bucket in Supabase Storage.
- Use **Change password** in the dashboard header to update your Supabase
  account password without leaving the site.
- Use **Forgot password?** on the sign-in page to email yourself a reset link;
  it returns to `/admin/reset-password` where you set a new password.

Without Supabase configured:

- The login falls back to `admin@abachainlagos.com` / `abacha123`.
- Changes stay in that one browser via `localStorage`.

Admin features:

- Edit dish prices inline.
- Add or edit dishes, badges, descriptions, featured flags and photos.
- Upload a photo (resized in the browser) or paste an image URL.
- Add or edit categories with an icon and optional hero photo.
- Delete dishes/categories or reset the menu to the starter data.

## Project structure

```
src/
  data/menuData.js        # starter brand info, categories, dishes, helpers
  components/
    Navbar.jsx
    Footer.jsx
    MenuCard.jsx
    WhatsAppButton.jsx
    admin/ImageField.jsx
  context/
    AuthContext.jsx       # Supabase Auth (local fallback)
    MenuContext.jsx       # Supabase menu reads/writes/realtime
  lib/
    supabase.js           # client + Storage upload helper
    optimizeImage.js      # browser-side image resizing
  pages/
    Home.jsx
    Menu.jsx
    CategoryPage.jsx
    AdminLogin.jsx
    AdminDashboard.jsx
  App.jsx                 # routes, layout, scroll handling
  index.css               # all styles
public/
  abacha.jpg
  nkwobi.jpg
  abacha-fish.jpg
  _redirects
supabase/
  schema.sql
```

## Editing the starter menu

The starter menu lives in `src/data/menuData.js`. It seeds a new/local setup and
is also inserted when the admin chooses **Reset menu to original**. Normal menu
editing should happen in `/admin`, not in the source file.

## Order flow

Every “Order” button opens WhatsApp with a pre-filled message that includes the
dish name and price (`orderLink` in `menuData.js`). There is no cart.
