# Eyre Gorilla Adventures Ltd

Marketing and booking site for Eyre Gorilla Adventures Ltd, a Uganda safari company offering gorilla trekking, wildlife safaris, bird watching, chimpanzee tracking, cultural tours, and adventure activities across East Africa.

## Stack

React 19 + Vite + TypeScript + Tailwind CSS + React Router. Maps via Leaflet, contact/booking forms via EmailJS, icons via Hugeicons.

## Develop

```sh
npm install
npm run dev
```

The site runs at http://localhost:5173/.

## Build

```sh
npm run build
```

Output goes to `dist/`. Deploy the contents of `dist/` to static hosting.

## Configuration

Copy `.env.example` to `.env` and fill in your EmailJS credentials. See `EMAILJS_SETUP.md` for the contact form and `BOOKING_EMAIL_TEMPLATE.md` for the booking form template.

## Deployment (CI/CD to cPanel)

Pushes to `main` automatically build `dist/` and deploy to cPanel via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

Configure the following in GitHub **Settings → Secrets and variables → Actions**:

**Repository Secrets (required):**
- `FTP_SERVER` — cPanel FTP hostname (e.g. `ftp.yourdomain.com`)
- `FTP_USERNAME` — cPanel FTP username
- `FTP_PASSWORD` — cPanel FTP password
- `VITE_EMAILJS_SERVICE_ID` — EmailJS service ID
- `VITE_EMAILJS_TEMPLATE_ID` — EmailJS contact form template ID
- `VITE_EMAILJS_BOOKING_TEMPLATE_ID` — EmailJS booking form template ID
- `VITE_EMAILJS_PUBLIC_KEY` — EmailJS public key

**Repository Variables (optional overrides):**
- `FTP_SERVER_DIR` — Remote deploy path (defaults to `/public_html/`; set to `/` if your FTP account is already scoped to `public_html`)
- `FTP_PROTOCOL` — `ftps` (default) or `ftp`
- `FTP_PORT` — `21` (default)
