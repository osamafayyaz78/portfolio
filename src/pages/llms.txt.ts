import type { APIRoute } from "astro";
import { experience, projects, site, stack } from "../data/site";

// A plain-text profile for AI assistants and recruiters' tools (see llmstxt.org).
export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.role}, ${site.roleLine}.`,
    "",
    site.intro,
    "",
    `- Location: ${site.location}`,
    `- Availability: ${site.availability}`,
    `- Email: ${site.email}`,
    `- GitHub: ${site.links.github}`,
    `- LinkedIn: ${site.links.linkedin}`,
    `- Resume (PDF): ${new URL(site.resume, site.url).href}`,
    "",
    "## Projects",
    ...projects.flatMap((p) => [
      "",
      `### ${p.name}: ${p.tagline}`,
      `Status: ${p.status}`,
      p.summary,
      `Stack: ${p.stack.join(", ")}`,
      ...p.links.map((l) => `- [${l.label}](${l.href})`),
    ]),
    "",
    "## Experience",
    ...experience.map((e) => `- ${e.period}: ${e.title}, ${e.org}. ${e.summary}`),
    "",
    "## Stack",
    ...stack.map((g) => `- ${g.group}: ${g.tools.map((t) => t.name).join(", ")}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
