# GeoRace — landing page + waitlist backend

A small Node server that serves the landing page and stores beta sign-up emails in a SQLite file.

## Run it

```bash
npm install
cp .env.example .env      # then edit it (set ADMIN_TOKEN at least)
npm start                 # http://localhost:3000
```

Requires Node 20.12 or newer.

## Where the emails go

Sign-ups are saved in `data/subscribers.db` (created automatically). Addresses are lower-cased and
de-duplicated. Look at them with:

```bash
npm run subscribers -- count
npm run subscribers -- list
npm run subscribers -- csv > subscribers.csv
npm run subscribers -- remove someone@example.com
```

Or over HTTP (only works when `ADMIN_TOKEN` is set):

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" https://your-site/api/admin/subscribers
curl -H "Authorization: Bearer $ADMIN_TOKEN" "https://your-site/api/admin/subscribers?format=csv"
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

## Welcome emails

Each new subscriber receives a welcome email from `georaceeip@gmail.com` (thank-you message + Discord link
https://discord.gg/J5MkJ6cCFZ), in English or French depending on their browser language. The email is sent
after sign-up and never blocks the response: if SMTP isn't configured, sign-up still works and a warning is
logged instead.

Configure outgoing mail in `.env`:

```ini
# For Gmail: host smtp.gmail.com, port 587, and an App Password (not your account password) as SMTP_PASS
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=

FROM_EMAIL=georaceeip@gmail.com
FROM_NAME=GeoRace
```

## Deploying

- The SQLite file must live on **persistent storage**. On Render, Railway, Fly.io or a VPS, mount a disk/volume
  and point `DB_PATH` at it (for example `/data/subscribers.db`). Set `TRUST_PROXY=1` on those platforms.
- Serverless hosts (Vercel, Netlify Functions…) have no persistent filesystem, so this SQLite setup will **not**
  keep data there. Use a hosted database instead (Postgres, Supabase, etc.), or host this server somewhere
  with a disk. Only `db.js` needs to change.
- If the HTML is hosted on a different domain than this server, set `SUBSCRIBE_ENDPOINT` at the top of the
  form code in `assets/js/script.js` to the full URL and set `ALLOWED_ORIGIN` on the server.
- Back up `data/subscribers.db` regularly.

## Privacy (GDPR)

You are collecting personal data from people in the EU. Publish a privacy notice that says what you collect
(email), why (beta announcements), how long you keep it, and how to ask for removal, and only email people about
what they signed up for. Use `npm run subscribers -- remove <email>` to honour deletion requests.

## Files

```
server.js              Express server, /api/subscribe, admin export, security headers
db.js                  SQLite storage
scripts/subscribers.js CLI to count / list / export / remove
index.html, assets/    The website (the server only exposes these)
```
