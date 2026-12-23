# GodEyeHacker

Production-oriented Next.js application for an authorized digital recovery and cybersecurity agency. It includes a responsive public site, secure contact intake, MySQL/MariaDB persistence, Auth.js admin authentication, role-aware operations dashboard, case management, activity logs, internal notes, blog publishing, SEO routes, email abstraction, and seed data.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, MySQL/MariaDB, Prisma, Auth.js, Zod, React Hook Form, bcrypt, and Lucide icons.

## Local setup

1. Install dependencies: `npm install`
2. Create a MySQL/MariaDB database and user in the hosting control panel or phpMyAdmin.
3. Copy `.env.example` to `.env` and configure `DATABASE_URL` plus a long `AUTH_SECRET`.
4. Apply the schema: `npx prisma migrate deploy`, or `npx prisma db push` when migrations are unavailable.
5. Seed development data if required: `npm run db:seed`
6. Start: `npm run dev`

The seed creates the admin using `ADMIN_EMAIL` and `ADMIN_PASSWORD`. If omitted, development-only defaults are used; never use those defaults in production.

## Production

Run `npm run build` and `npm start`. The shared host must support Node.js applications and allow a persistent Next.js process; phpMyAdmin only manages the database and cannot execute Next.js. Set `DATABASE_URL` as `mysql://USER:PASSWORD@HOST:3306/DATABASE`. Many shared hosts use `localhost`, but use the exact database host shown in the hosting panel. Configure `EMAIL_PROVIDER=resend` with credentials to enable email; otherwise submissions remain fully functional without email delivery.

### phpMyAdmin deployment

Prisma creates the tables, so they do not need to be designed manually in phpMyAdmin. From a terminal connected to the production database, run `npx prisma migrate deploy` when migrations are committed, or `npx prisma db push`. If the shared host provides no SSH or Node.js terminal, run `npx prisma db push` locally while temporarily pointing `DATABASE_URL` at the remote MySQL database. The host must permit remote database connections for that approach.

## cPanel deployment (without the Prisma CLI)

1. Run `npm run cpanel:package` on the build machine. It creates `godeyehacker-cpanel-ready.zip` with the standalone Next.js server and the Prisma Linux query engine.
2. In phpMyAdmin, select the production database and import `schema.sql` from the archive. Import it only for a new/empty database.
3. Extract the archive into the cPanel Node.js application's application root. Do not place it only in `public_html`; cPanel must run it as a Node.js application.
4. In **Setup Node.js App**, use Node.js 20 or newer, set the application startup file to `app.js`, and configure `DATABASE_URL`, `AUTH_SECRET`, `AUTH_TRUST_HOST=true`, `NEXTAUTH_URL=https://your-domain.example`, `NEXT_PUBLIC_SITE_URL=https://your-domain.example`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
5. Click **Run NPM Install** in cPanel. This is required because cPanel may replace uploaded `node_modules` with its virtual-environment link. The install also regenerates Prisma for the host's Linux runtime.
6. Restart the Node.js application. If the host provides a terminal, run `node seed.js` once to create the administrator, categories, and published posts. The public `/blog` page requires the imported tables and at least one `PUBLISHED` post.

The root `.htaccess` forces HTTPS at Apache with a permanent `308` redirect. Application middleware also enforces HTTPS when Passenger supplies `X-Forwarded-Proto`, so both public pages and admin/auth routes use the secure origin.

If the blog still returns an error, verify the database name and user include the cPanel account prefix, URL-encode special characters in the database password, grant the user **ALL PRIVILEGES** on the selected database, and use the MySQL host shown by cPanel (commonly `localhost`).

## Security

Admin routes are protected server-side. Credentials are hashed with bcrypt, validation runs on the server, Prisma parameterizes database queries, submissions use a honeypot and rate limiting, cookies are managed by Auth.js, and security headers are configured globally. Replace in-memory rate limiting with a shared Redis-compatible store for multi-region production. Never collect passwords, OTPs, recovery codes, PINs, private keys, seed phrases, or full card data.
