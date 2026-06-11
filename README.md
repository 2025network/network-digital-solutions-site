# Network Digital Solutions Website

Production-ready marketing, portfolio, lead capture, and admin dashboard website for Network Digital Solutions.

## Run locally

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Open:

`http://localhost:3000`

## Build for production

```powershell
npm.cmd run build
```

## Start production server

After building:

```powershell
npm.cmd start
```

## Environment variables

Create `.env.local` for local development, and add the same variables on your hosting platform:

```env
ADMIN_USERNAME=
ADMIN_PASSWORD=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
LEAD_RECEIVER_EMAIL=networkdigitalsolution2026@gmail.com
```

`ADMIN_USERNAME` and `ADMIN_PASSWORD` protect `/admin` and `/admin/leads`.

SMTP variables are used only on the server to send lead notifications. If SMTP is not configured, lead forms still save enquiries successfully, but email notification is skipped.

## Test admin login

1. Set `ADMIN_USERNAME` and `ADMIN_PASSWORD`.
2. Run `npm run dev`.
3. Open `http://localhost:3000/admin`.
4. Log in with the configured credentials.
5. Confirm you can view `/admin/leads`.

Admin pages are not linked in the public navigation. They are accessed manually by typing `/admin`.

## Test lead forms

1. Run `npm run dev`.
2. Submit a form on the homepage, contact page, services page, or packages page.
3. Check `data/leads.json`.
4. If SMTP is configured, confirm the notification email arrives at `LEAD_RECEIVER_EMAIL`.

Saved leads include form type, date, name, business name, phone, email, service needed, preferred date, preferred time, and message.

## Data storage note

Lead enquiries are saved to `data/leads.json`.

This is suitable for simple self-hosted deployments where the server filesystem is persistent. If the site is deployed to a hosting platform where file storage is temporary or reset during deploys, use a database later for permanent lead storage.

## Deploy

1. Add the environment variables listed above on the hosting platform.
2. Use this build command:

```powershell
npm.cmd run build
```

3. Use this start command:

```powershell
npm.cmd start
```

4. After deployment, test:
   - Public pages
   - Lead form submission
   - Admin login at `/admin`
   - Admin leads dashboard at `/admin/leads`

## Portfolio updates

See `README-portfolio.md` for adding project screenshots, live website links, testimonials, and future client work.
