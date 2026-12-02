# GeoRace — landing page + waitlist backend

GeoRace is an asynchronous running challenge app. This repository contains:

- **`frontend/`** — the landing page (HTML/CSS/JS), deployed to **Vercel**
- **`backend/`** — the Node/Express API that stores beta sign-ups in SQLite and sends welcome emails, deployed to your **VPS**

## Project structure

```
frontend/                  → deploys to Vercel
├── index.html
├── assets/                (css, img, js)
├── api/subscribe.js       → Vercel serverless function proxy
├── vercel.json            → routes /api/subscribe to the function
└── .vercelignore

backend/                   → runs on your VPS
├── server.js              Express server, /api/subscribe, admin export, security headers
├── db.js                  SQLite storage
├── scripts/subscribers.js CLI to count / list / export / remove
├── package.json / package-lock.json / node_modules
├── .env                   (kept on the VPS, never committed)
└── data/                  subscribers.db (SQLite)
```

## Backend setup (VPS)

```bash
cd backend
npm install
# create .env (see below)
npm start                  # http://localhost:3000
```

Requires Node 20.12 or newer.

### `backend/.env`

Create this on the VPS (it's gitignored, never committed):

```ini
PORT=3000

# Secret for GET /api/admin/subscribers (leave empty to disable that endpoint)
ADMIN_TOKEN=

# Where SQLite lives
DB_PATH=./data/subscribers.db

# Set to 1 when behind a reverse proxy (Render, Railway, Nginx…)
TRUST_PROXY=

# Your Vercel frontend URL (for CORS)
ALLOWED_ORIGIN=https://georace-site.vercel.app

# Google Apps Script webhook URL for welcome emails
WELCOME_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
```

Generate an `ADMIN_TOKEN` with:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Welcome emails

Each new subscriber receives a welcome email from `georaceeip@gmail.com` (thank-you message + Discord link
https://discord.gg/J5MkJ6cCFZ), in English or French depending on their browser language. The email is sent
via a Google Apps Script webhook over HTTPS (no SMTP port needed).

Set up the webhook:

1. Go to [script.google.com](https://script.google.com)
2. New project, paste the `doPost` function that calls `GmailApp.sendEmail`
3. Deploy → New deployment → Web app → Execute as: Me, Who has access: **Anyone**
4. Copy the deployment URL into `WELCOME_WEBHOOK_URL` above

If `WELCOME_WEBHOOK_URL` is empty, sign-ups still work — the welcome email is just skipped.

## Where the emails go

Sign-ups are saved in `backend/data/subscribers.db` (created automatically). Addresses are lower-cased and
de-duplicated. Look at them with:

```bash
cd backend
npm run subscribers -- count
npm run subscribers -- list
npm run subscribers -- csv > subscribers.csv
npm run subscribers -- remove someone@example.com
```

Or over HTTP (only works when `ADMIN_TOKEN` is set):

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" https://your-vps/api/admin/subscribers
curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://your-vps/api/admin/subscribers?format=csv"
```

## API

`POST /api/subscribe` with JSON `{ "email": "name@example.com" }`

| Status | Body | Meaning |
|---|---|---|
| 200 | `{ "ok": true }` | Saved (also returned for an address that was already registered) |
| 400 | `{ "ok": false, "error": "invalid_email" }` | Missing or invalid address |
| 429 | `{ "ok": false, "error": "rate_limited" }` | More than 10 attempts from one IP in an hour |
| 500 | `{ "ok": false, "error": "server_error" }` | Something broke server-side |

Spam protection: rate limiting, strict validation, and a hidden honeypot field (`website`) that bots tend to fill.

## Frontend deployment (Vercel)

- Point your Vercel project's root directory to `frontend/`
- Add the env var `NGROK_BACKEND_URL` = `https://<your-ngrok-subdomain>.ngrok-free.dev` (Vercel dashboard → Settings → Environment Variables)
- The `/api/subscribe` route proxies to your VPS backend via `frontend/api/subscribe.js`

If ngrok restarts with a new subdomain, update `NGROK_BACKEND_URL` in Vercel and redeploy.

## Privacy

GeoRace lets you sign up to receive news about GeoRace and updates on beta access. When you subscribe, we only ask for your email address.

**What we collect**
Your email address. That's the only personal information we collect.

**Why we collect it**
To send you news about GeoRace and let you know when beta access opens. We only send emails related to GeoRace.

**How long we keep it**
We keep your email address until you ask us to delete it. You can unsubscribe at any time.

**Who receives it**
Your email address is used only by GeoRace to send you updates. It is not shared with or sold to any third parties.

**Your rights**
You can ask to see, update, or delete your email address at any time. To unsubscribe or request deletion, email [georaceeip@gmail.com](mailto:georaceeip@gmail.com) or use the unsubscribe link at the bottom of any welcome email you receive.
