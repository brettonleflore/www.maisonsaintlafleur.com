# Booking System Setup

This site now has a real booking calendar, an admin panel, Airbnb/VRBO
calendar sync, and Stripe payment processing. None of it works until you
provide five things: a database, an admin password, Stripe keys, and (once
you have Airbnb/VRBO calendar links) those pasted into the admin panel.
Nothing here requires touching code again after this one-time setup.

## 1. Database (Postgres)

Any standard Postgres works. The easiest path if you're deploying to
Vercel: **Vercel Dashboard → your project → Storage → Create Database →
Postgres**. Neon and Supabase both work too, and are free to start.

Once you have a connection string, copy it into `DATABASE_URL`.

Then run the schema once, using whichever tool your provider gives you
(a web SQL editor, or `psql`):

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

This creates the tables and sets a starter price ($650/night, $200
cleaning fee, 2-night minimum) — change those anytime in `/admin`.

## 2. Admin password

Pick a password, then generate its hash:

```bash
npm run hash-password -- "your-password-here"
```

Copy the output into `ADMIN_PASSWORD_HASH`. Also set `SESSION_SECRET` to
any long random string, e.g.:

```bash
openssl rand -base64 32
```

Once deployed, sign in at `/admin`.

## 3. Stripe

1. Create a Stripe account at stripe.com if you don't have one.
2. Dashboard → Developers → API keys → copy the **Secret key** into
   `STRIPE_SECRET_KEY`.
3. Dashboard → Developers → Webhooks → **Add endpoint**:
   - URL: `https://www.maisonsaintlafleur.com/api/webhooks/stripe`
   - Event: `checkout.session.completed`
   - Copy the **Signing secret** into `STRIPE_WEBHOOK_SECRET`.

Start in Stripe's **test mode** first (toggle in the dashboard) and use
[Stripe's test card `4242 4242 4242 4242`](https://docs.stripe.com/testing)
to confirm a full booking end-to-end before switching to live keys.

## 4. Cron secret (for automatic Airbnb/VRBO sync)

```bash
openssl rand -base64 24
```

Set that as `CRON_SECRET`. The schedule itself is already configured in
`vercel.json` (syncs every 3 hours) — Vercel automatically sends this
secret as the request's `Authorization` header, which the sync endpoint
checks.

## 5. Deploy

Set all the variables above in your hosting provider's environment
variables (e.g. Vercel Project Settings → Environment Variables), then
deploy.

## 6. Connect Airbnb and VRBO calendars

No code changes needed for this part — do it from the live site:

1. Log in at `/admin`.
2. In your Airbnb host dashboard: **Calendar → Availability settings →
   Export calendar** → copy the link.
3. In your VRBO/Vrbo owner dashboard: **Calendar → Import/Export
   calendar** → copy the iCal link.
4. Paste each into the "Synced Calendars" section of `/admin`, with a
   label ("Airbnb", "VRBO").
5. Click **Sync Now** once to pull existing bookings immediately. After
   that, it syncs automatically every 3 hours.

## What guests experience

- `/book` shows a live calendar — blocked dates (from Airbnb, VRBO, or
  manual blocks you set in `/admin`) can't be selected.
- Picking dates shows the exact total (nightly rate × nights + cleaning
  fee) before they enter any payment info.
- "Pay & Book" sends them to Stripe's hosted checkout. On success, the
  dates are marked paid and blocked everywhere (including for Airbnb
  guests — this site's own bookings don't currently push back *to*
  Airbnb/VRBO, only pull *from* them; block the same dates manually on
  those platforms once you get a direct booking, to avoid a double-book).

## What you manage in `/admin`

- **Pricing** — base nightly rate, cleaning fee, minimum nights, and
  date-specific overrides (Mardi Gras, Jazz Fest, etc.).
- **Blocked Dates** — manually block dates for personal use or a
  phone/email booking; synced Airbnb/VRBO dates show here too
  (read-only — they clear automatically when that reservation is
  canceled on the source platform).
- **Synced Calendars** — add/remove Airbnb & VRBO iCal links, and
  trigger an immediate sync.
- **Direct Bookings** — every booking made and paid for through this
  site, with guest contact info.
