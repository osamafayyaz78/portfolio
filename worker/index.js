// Cloudflare Worker: serves the static site and handles POST /api/contact.
// Every other request goes straight to the static assets built by Astro.
import { buildEmail, isAllowedOrigin, LIMITS, validate } from "./contact.js";

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

async function verifyTurnstile(token, ip, env, allowedHosts) {
  if (!env.TURNSTILE_SECRET) return { ok: false, reason: "missing-secret" };
  if (!token) return { ok: false, reason: "missing-token" };
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip ?? "" }),
  });
  const out = await res.json();
  if (!out.success) return { ok: false, reason: (out["error-codes"] ?? []).join(",") || "failed" };
  if (out.action && out.action !== "contact") return { ok: false, reason: "wrong-action" };
  if (out.hostname && !allowedHosts.includes(out.hostname) && out.hostname !== "localhost") return { ok: false, reason: "wrong-host" };
  return { ok: true };
}

async function handleContact(request, env) {
  const allowedHosts = String(env.ALLOWED_HOSTS ?? "").split(",").map((h) => h.trim()).filter(Boolean);

  // Only the site's own pages may post here.
  if (!isAllowedOrigin(request.headers.get("Origin"), allowedHosts)) {
    return json(403, { ok: false, error: "This form only works from osamafayyaz.dev." });
  }

  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";

  // At most a few messages per visitor per minute.
  if (env.CONTACT_LIMITER) {
    const { success } = await env.CONTACT_LIMITER.limit({ key: `contact:${ip}` });
    if (!success) return json(429, { ok: false, error: "Too many messages in a short time. Wait a minute and try again." });
  }

  const length = Number(request.headers.get("Content-Length") ?? 0);
  if (length > LIMITS.bodyBytes) return json(413, { ok: false, error: "That message is too long to send." });

  let form;
  try {
    form = Object.fromEntries(await request.formData());
  } catch {
    return json(400, { ok: false, error: "The form data couldn't be read. Refresh the page and try again." });
  }

  const checked = validate(form);
  if (!checked.ok) return json(400, checked);
  if (checked.spam) return json(200, { ok: true });

  const human = await verifyTurnstile(form["cf-turnstile-response"], ip, env, allowedHosts);
  if (!human.ok) {
    console.warn("turnstile rejected", human.reason);
    return json(400, { ok: false, error: "The spam check didn't pass. Refresh the page and send again." });
  }

  const mail = buildEmail(checked.data, { country: request.cf?.country });
  try {
    await env.EMAIL.send({
      from: { email: env.CONTACT_FROM, name: "osamafayyaz.dev contact form" },
      to: env.CONTACT_TO,
      replyTo: { email: checked.data.email, name: checked.data.name },
      subject: mail.subject,
      text: mail.text,
    });
  } catch (err) {
    console.error("email send failed", err?.code ?? "", err?.message ?? err);
    return json(502, { ok: false, error: `The message didn't send. Email me directly at ${env.CONTACT_TO}.` });
  }

  return json(200, { ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") return json(405, { ok: false, error: "Use POST." });
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
