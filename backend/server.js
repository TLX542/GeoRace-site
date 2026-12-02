// GeoRace — serves the landing page and stores beta sign-ups.
import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { addSubscriber, listSubscribers, toCsv } from "./db.js";
import nodemailer from "nodemailer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "";
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || ""; // only needed if the page is hosted on another domain

// ---- Outgoing mail: welcome email sent to new subscribers ----
const FROM_EMAIL = process.env.FROM_EMAIL || "georaceeip@gmail.com";
const FROM_NAME = process.env.FROM_NAME || "GeoRace";
const DISCORD_LINK = "https://discord.gg/J5MkJ6cCFZ";

let transporter;
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
} else {
  console.warn("Welcome emails are disabled: set SMTP_HOST, SMTP_USER and SMTP_PASS to enable them.");
}

const WELCOME_SUBJECT = {
  en: "Welcome to GeoRace",
  fr: "Bienvenue sur GeoRace",
};

function welcomeText(email, lang) {
  const isFr = lang === "fr";
  return [
    isFr ? "Salut," : "Hi,",
    "",
    isFr ? "Merci de t'etre inscrit a la bêta GeoRace !" : "Thanks for signing up for the GeoRace beta!",
    "",
    isFr ? "Nous t'avons ajoute a la liste d'attente et on te previendra des que l'acces a la bêta sera ouvert." : "We've added you to the waitlist and will let you know as soon as beta access opens.",
    "",
    isFr ? "En attendant, tu peux rejoindre la communaute sur Discord :" : "In the meantime, you can join the community on Discord:",
    DISCORD_LINK,
    "",
    isFr ? "A bientot sur les parcours," : "See you on the tracks,",
    "The GeoRace team",
    FROM_EMAIL,
  ].join("\n");
}

function welcomeHtml(email, lang) {
  const isFr = lang === "fr";
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#1a1a1a;background:#f4f4f4;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
        <tr>
          <td style="padding:32px 24px;text-align:left;">
            <h1 style="margin:0 0 16px 0;font-size:22px;font-weight:700;color:#0a0d10;">${isFr ? "Bienvenue sur GeoRace" : "Welcome to GeoRace"}</h1>
            <p style="margin:0 0 16px 0;font-size:15px;color:#333333;">${isFr ? "Merci de t'etre inscrit a la bêta GeoRace !" : "Thanks for signing up for the GeoRace beta!"}</p>
            <p style="margin:0 0 24px 0;font-size:15px;color:#333333;">${isFr ? "Nous t'avons ajoute a la liste d'attente et on te previendra des que l'acces a la bêta sera ouvert." : "We've added you to the waitlist and will let you know as soon as beta access opens."}</p>
            <p style="margin:0 0 16px 0;font-size:15px;color:#333333;">${isFr ? "En attendant, tu peux rejoindre la communaute sur Discord :" : "In the meantime, you can join the community on Discord:"}</p>
            <p style="margin:0 0 24px 0;">
              <a href="${DISCORD_LINK}" style="display:inline-block;background:#5865f2;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;font-size:15px;">Join the Discord</a>
            </p>
            <p style="margin:0 0 8px 0;font-size:15px;color:#333333;">${isFr ? "A bientot sur les parcours," : "See you on the tracks,"}</p>
            <p style="margin:0;font-size:15px;font-weight:600;color:#0a0d10;">The GeoRace team</p>
            <p style="margin:16px 0 0 0;font-size:13px;color:#666666;"><a href="mailto:${FROM_EMAIL}" style="color:#5865f2;text-decoration:none;">${FROM_EMAIL}</a></p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>
`;
}

/** Sends the welcome email to a brand-new subscriber. Never throws. */
export async function sendWelcomeEmail(email, acceptLanguage = "") {
  if (!transporter) return;
  const first = (acceptLanguage || "").split(",")[0].split(";")[0].split("-")[0].trim().toLowerCase();
  const lang = first === "fr" ? "fr" : "en";
  try {
    await transporter.sendMail({
      from: `"${FROM_NAME}" <${FROM_EMAIL}>`,
      to: email,
      subject: WELCOME_SUBJECT[lang],
      text: welcomeText(email, lang),
      html: welcomeHtml(email, lang),
    });
  } catch (err) {
    console.error(`welcome email to ${email} failed:`, err.message);
  }
}
const app = express();
app.disable("x-powered-by");
// Behind a reverse proxy (Render, Railway, Nginx…) set TRUST_PROXY=1 so rate limiting sees real client IPs.
if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY));

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'"],
        "style-src": ["'self'", "https://fonts.googleapis.com"],
        "font-src": ["https://fonts.gstatic.com"],
        "img-src": ["'self'", "data:"],
        "connect-src": ["'self'"],
        "frame-ancestors": ["'none'"],
        "upgrade-insecure-requests": null, // keeps plain-http localhost working
      },
    },
  })
);

// ---- Static files: only the page and its assets (never server.js, .env or data/) ----
app.get("/", (_req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.use("/assets", express.static(path.join(__dirname, "assets"), { maxAge: "1h" }));

// ---- Sign-up ----
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const subscribeLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10, // 10 attempts per IP per hour
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { ok: false, error: "rate_limited" },
});

function cors(req, res, next) {
  if (ALLOWED_ORIGIN && req.headers.origin === ALLOWED_ORIGIN) {
    res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
}

app.post("/api/subscribe", cors, subscribeLimiter, express.json({ limit: "2kb" }), (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};

  // Honeypot: real visitors never see or fill this field. Pretend it worked.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return res.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: "invalid_email" });
  }

  try {
    const isNew = addSubscriber(email);
    // Same answer whether the address is new or already registered, so nobody can probe who signed up.
    if (isNew) {
      sendWelcomeEmail(email, req.headers["accept-language"] || "").catch((err) => {
        console.error("welcome email dispatch failed:", err.message);
      });
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error("subscribe failed:", err);
    return res.status(500).json({ ok: false, error: "server_error" });
  }
});
app.options("/api/subscribe", cors);

// ---- Admin export (disabled unless ADMIN_TOKEN is set) ----
const adminLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: "draft-7", legacyHeaders: false });

function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

app.get("/api/admin/subscribers", adminLimiter, (req, res) => {
  if (!ADMIN_TOKEN) return res.sendStatus(404);
  const header = req.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token || !safeEqual(token, ADMIN_TOKEN)) return res.sendStatus(401);

  const rows = listSubscribers();
  res.setHeader("Cache-Control", "no-store");
  if (req.query.format === "csv") {
    res.type("text/csv").send(toCsv(rows));
  } else {
    res.json({ count: rows.length, subscribers: rows });
  }
});

// ---- Fallbacks ----
app.use((_req, res) => res.status(404).type("text/plain").send("Not found"));
app.use((err, _req, res, _next) => {
  // e.g. malformed JSON
  if (err?.type === "entity.parse.failed" || err?.type === "entity.too.large") {
    return res.status(400).json({ ok: false, error: "invalid_email" });
  }
  console.error(err);
  res.status(500).json({ ok: false, error: "server_error" });
});

app.listen(PORT, () => console.log(`GeoRace running on http://localhost:${PORT}`));
