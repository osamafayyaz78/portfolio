import assert from "node:assert/strict";
import { test } from "node:test";
import { buildEmail, isAllowedOrigin, validate } from "./contact.js";

const good = { name: "Ada Lovelace", email: "Ada@Example.com", topic: "A role on my team", message: "We are hiring a senior engineer." };

test("accepts a valid submission and normalizes email", () => {
  const r = validate(good);
  assert.equal(r.ok, true);
  assert.equal(r.data.email, "ada@example.com");
});

test("flags honeypot as spam without an error", () => {
  assert.deepEqual(validate({ ...good, website: "http://spam" }), { ok: true, spam: true });
});

test("rejects bad fields with a visitor-safe message", () => {
  assert.equal(validate({ ...good, name: "" }).ok, false);
  assert.equal(validate({ ...good, email: "not-an-email" }).ok, false);
  assert.equal(validate({ ...good, topic: "Buy my SEO" }).ok, false);
  assert.equal(validate({ ...good, message: "hi" }).ok, false);
  assert.equal(validate({ ...good, message: "x".repeat(5001) }).ok, false);
});

test("strips line breaks from single-line fields", () => {
  const r = validate({ ...good, name: "Ada\r\nBcc: evil@x.com" });
  assert.equal(r.ok, true);
  assert.ok(!/[\r\n]/.test(r.data.name));
});

test("origin check allows only the site's hosts over https, and localhost", () => {
  const hosts = ["osamafayyaz.dev", "www.osamafayyaz.dev"];
  assert.equal(isAllowedOrigin("https://osamafayyaz.dev", hosts), true);
  assert.equal(isAllowedOrigin("http://localhost:4321", hosts), true);
  assert.equal(isAllowedOrigin("http://osamafayyaz.dev", hosts), false);
  assert.equal(isAllowedOrigin("https://evil.example", hosts), false);
  assert.equal(isAllowedOrigin(null, hosts), false);
});

test("email is plain text with the visitor's details", () => {
  const m = buildEmail(validate(good).data, { country: "GB" });
  assert.match(m.subject, /^Portfolio: A role on my team from Ada Lovelace$/);
  assert.match(m.text, /ada@example.com/);
  assert.match(m.text, /Country: GB/);
});
