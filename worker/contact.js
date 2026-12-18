// Pure helpers for the contact endpoint. No Cloudflare APIs here, so they run under `node --test`.

export const TOPICS = ["A role on my team", "A product to build", "Something else"];

export const LIMITS = {
  bodyBytes: 16_000,
  name: 100,
  email: 254,
  messageMin: 10,
  messageMax: 5000,
};

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

// Removes line breaks and control characters so a value can't add email headers or fake lines.
const oneLine = (v) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

/**
 * Validates a contact submission.
 * Returns { ok: true, data } or { ok: false, error } with a message safe to show the visitor.
 * A filled honeypot returns { ok: true, spam: true } so bots get no signal.
 */
export function validate(input) {
  if (oneLine(input.website)) return { ok: true, spam: true };

  const name = oneLine(input.name);
  const email = oneLine(input.email).toLowerCase();
  const topic = oneLine(input.topic);
  const message = String(input.message ?? "").replace(/\r\n?/g, "\n").trim();

  if (!name || name.length > LIMITS.name) return { ok: false, error: "Add your name (up to 100 characters)." };
  if (email.length > LIMITS.email || !EMAIL_RE.test(email)) return { ok: false, error: "Add a valid email address so I can reply." };
  if (!TOPICS.includes(topic)) return { ok: false, error: "Pick what the message is about." };
  if (message.length < LIMITS.messageMin) return { ok: false, error: "Write a little more: at least 10 characters." };
  if (message.length > LIMITS.messageMax) return { ok: false, error: "Keep the message under 5,000 characters." };

  return { ok: true, data: { name, email, topic, message } };
}

/** True when the request comes from one of the site's own pages. */
export function isAllowedOrigin(origin, allowed) {
  if (!origin) return false;
  try {
    const { hostname, protocol } = new URL(origin);
    if (protocol === "http:" && hostname === "localhost") return true;
    return protocol === "https:" && allowed.includes(hostname);
  } catch {
    return false;
  }
}

/** Plain-text email body. Text only: nothing the visitor typed is ever rendered as HTML. */
export function buildEmail({ name, email, topic, message }, meta = {}) {
  return {
    subject: `Portfolio: ${topic} from ${name}`.slice(0, 160),
    text: [
      `From: ${name} <${email}>`,
      `Topic: ${topic}`,
      meta.country ? `Country: ${meta.country}` : null,
      "",
      message,
      "",
      "Sent from the contact form on osamafayyaz.dev. Reply to this email to answer them directly.",
    ]
      .filter((l) => l !== null)
      .join("\n"),
  };
}
