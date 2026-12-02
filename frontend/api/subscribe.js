// GeoRace — serverless proxy for /api/subscribe
// Forwards the beta signup POST to the VPS backend.
// The backend URL must be set as NGROK_BACKEND_URL in the Vercel project env
// (Vercel dashboard → Settings → Environment Variables). It is never committed.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method_not_allowed" });
  }

  const backendUrl = process.env.NGROK_BACKEND_URL;
  if (!backendUrl) {
    console.error("NGROK_BACKEND_URL env var is not set on Vercel");
    return res.status(500).json({ ok: false, error: "server_error" });
  }

  const body = req.body || {};

  try {
    const backendRes = await fetch(
      `${backendUrl.replace(/\/+$/, "")}/api/subscribe`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    const data = await backendRes.json();
    return res.status(backendRes.status).json(data);
  } catch (err) {
    console.error("proxy to backend failed:", err.message);
    return res.status(502).json({ ok: false, error: "server_error" });
  }
}
