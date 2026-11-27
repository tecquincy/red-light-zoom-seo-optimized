# Red-light Zoom

Responsive Next.js 15 multi-page website for the Red-light Zoom business and school management platform.

## Requirements
- Node.js 20 or later
- npm
- PostgreSQL 14+ for storing form submissions

## Install and run
```bash
npm install
cp .env.example .env.local
```
Set the real `DATABASE_URL` in `.env.local` (never commit this file). Set `DATABASE_SSL=true` if your PostgreSQL host requires TLS.

Create the database using your PostgreSQL provider, then create the tables:
```bash
npm run db:setup
```
Start the website:
```bash
npm run dev
```
Open http://localhost:3000.

## Working interactions
- `/contact`: Contact form posts to `/api/contact`; server validates and saves messages to PostgreSQL.
- `/booking`: Consultation request posts to `/api/booking`; server validates and stores a pending request. This is a request only, not an instant confirmed booking.
- `/search`: Searches the website's curated page/content index using the `q` query parameter. It does not search private user records.
- Footer newsletter: Posts to `/api/newsletter`; server validates consent and stores subscriber email addresses in PostgreSQL.

All form endpoints validate input on the server with Zod, use parameterized SQL, apply basic per-process rate limits and return an error if the database is not configured or a write fails. Success messages are only shown after a successful database response. Form fields have labels, native validation, pending states and accessible status messages. Honeypot fields provide basic bot filtering.

## Database and deployment configuration
1. Provision a PostgreSQL database with your hosting provider (for example, a managed PostgreSQL service).
2. Set `DATABASE_URL` and, if required, `DATABASE_SSL=true` in the host's encrypted environment-variable settings.
3. Run `npm run db:setup` once against that database, or execute `db/schema.sql` using your provider's SQL console.
4. Deploy the Next.js app in a Node.js runtime. The API routes use the Node.js runtime and `pg` connection pooling.

Do not put database credentials in React components, browser code, public environment variables, or source control. The included `.env.example` contains placeholders only.

## External services and what is not connected
- **Email notifications:** Contact and booking submissions are saved in PostgreSQL, but no email is sent to staff or customers yet. To enable notifications, provide an email provider account (such as Resend or SMTP), verified sending domain, API key stored as a server-only environment variable, and the destination inbox.
- **Newsletter delivery:** Signup consent and addresses are stored only. No campaigns, welcome email, unsubscribe page, or mailing-list provider sync is connected. Before sending marketing emails, select a mailing provider and configure its API credentials, sender identity, unsubscribe handling and privacy notice.
- **Calendar availability:** Booking requests are stored as pending; there is no live calendar integration or automatic time-slot confirmation. For confirmed bookings, provide a calendar/booking provider and its credentials, timezone, business hours and availability rules.
- **Search:** Searches the public website content index only; it does not search the future app database or private records.
- **Authentication, payments and business/school dashboards:** Still planned, not implemented.

## Routes
- `/` — Homepage
- `/features` — Features overview
- `/how-it-works` — Workflow
- `/solutions` — Intended user groups
- `/contact` — Working contact form
- `/booking` — Consultation request form
- `/search` — Public website search
- `/login` — Sign-in information page (authentication not connected)
- `/get-started` — Workspace setup information (registration not connected)
- Unknown routes — Custom 404 page

## Security notes
- Server-side validation with Zod.
- Parameterized PostgreSQL queries.
- Database credentials are read only on the server from `DATABASE_URL`.
- Basic in-memory rate limiting is included. For production with multiple server instances, replace it with a shared limiter (for example Redis or a host-level WAF).
- Add a privacy policy, data retention rules, staff access controls and an unsubscribe workflow before production use.

## Technical SEO and performance
- Set `NEXT_PUBLIC_SITE_URL` to the exact production origin (for example, `https://your-real-domain.tld`) before deployment. The production domain has not yet been supplied, so canonical links, the sitemap host and `WebSite` JSON-LD are intentionally withheld until this value is configured.
- `app/sitemap.ts` publishes the public marketing routes only. Login and internal search are excluded.
- `app/robots.ts` allows public pages and disallows `/login` and `/search`; it advertises the sitemap only after the production URL is configured.
- Page-specific titles and descriptions, Open Graph metadata and Twitter summary metadata are configured. No social preview image is set because no approved brand/social image asset was provided.
- The homepage dashboard illustration is inline CSS/SVG, not a remote image. It has an accessible description and a reserved minimum-height area. There are currently no raster image assets to convert or lazy-load.
- The external Google Fonts CSS import was removed to avoid a render-blocking third-party font request. System font stacks are used instead.
- Structured data is limited to `WebSite` and is emitted only when a valid HTTPS `NEXT_PUBLIC_SITE_URL` is configured. No Organization, Product, Review or SoftwareApplication claims are added because verified company details, a public production URL and a live product offering have not been supplied.

### Before launch
1. Replace the pending domain setting with the verified production HTTPS origin.
2. Add an approved 1200×630 social-sharing image and configure `openGraph.images` after the asset exists.
3. Run a production build and inspect generated metadata, `/sitemap.xml` and `/robots.txt` on the deployed domain.
4. Measure Core Web Vitals and Lighthouse on the deployed site using representative mobile and desktop devices; no performance score is claimed by this source-only update.
