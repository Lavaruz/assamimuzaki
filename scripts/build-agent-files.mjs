// Builds the agent-facing files from the same content the page renders:
//   index.md  — the whole site as Markdown (served for Accept: text/markdown)
//   llms.txt  — a short map of the site for language models (llmstxt.org)
//   .well-known/agent-skills/index.json — Agent Skills discovery index (digests)
//   .well-known/ai-catalog.json — ARD catalog of what an agent can use here
// Run: node scripts/build-agent-files.mjs
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { T, PROFILE } from "../js/content.js";

const root = new URL("../", import.meta.url);
const SITE = `https://${PROFILE.domain}`;
const en = (o) => (o == null ? "" : typeof o === "string" ? o : o.en);
const N = (x) => x.en_n || x.n;

let yt = null;
try {
  yt = JSON.parse(await readFile(new URL("data/youtube.json", root), "utf8"));
  if (!yt.updatedAt) yt = null;
} catch {}

const compact = (v) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v);
const subs = T.creator.kpis[0].v;
const lifetime = yt?.totalViews ? compact(yt.totalViews) : T.creator.kit.life[0].en_n;
const popular = yt?.popular?.length
  ? yt.popular.slice(0, 5).map((v) => ({ title: v.title, views: v.views, url: `https://www.youtube.com/watch?v=${v.id}` }))
  : T.creator.popular.items.map((v) => ({ title: v.title, views: v.views, url: `${PROFILE.youtube}/search?query=${encodeURIComponent(v.q)}` }));

const p = T.projects;
const m = T.more;
const c = T.creator;
const k = c.kit;
const list = (items) => items.map((x) => `- ${x}`).join("\n");

const FRONT = `---
title: ${PROFILE.name}
url: ${SITE}/
agent:
  instructions: Search this site with GET ${SITE}/.well-known/search?q={query}; results are Markdown sections.
  endpoint: ${SITE}/.well-known/search?q={query}
  method: GET
  documentation: ${SITE}/llms.txt
  mcp: ${SITE}/mcp
---

`;

const md = FRONT + `# ${PROFILE.name}

> ${en(T.seo.builder.desc)}

${PROFILE.name} (${PROFILE.title}) is an Indonesian product builder and the founder of Gatera, and a gaming YouTuber. The site has two modes: **Product Builder** (${SITE}/?mode=builder) and **Content Creator** (${SITE}/?mode=creator). The page is also available in Indonesian through its EN/ID switch.

- Product work: ${PROFILE.email}
- Brand partnerships: ${PROFILE.businessEmail}
- YouTube: ${PROFILE.youtube}
- LinkedIn: ${PROFILE.linkedin}
- Instagram: ${PROFILE.instagram}

## Product Builder

${en(T.hero.builder.lead)}

${T.builder.about.body.map(en).join("\n\n")}

### ${p.featured.name}: ${en(p.title).replace(/^Gatera, /, "")}

${en(p.featured.desc)}

Website: ${PROFILE.gateraWeb} · Instagram: ${PROFILE.gateraIg}

Stack: ${p.featured.stack.join(", ")}

${en(p.flow.d)}

${list(p.flow.stages.map((s) => `**${en(s.k)}**: ${en(s.v)}`))}

What sets it apart:

${list(p.flow.edge.map((s) => `**${en(s.k)}**: ${en(s.v)}`))}

### ${en(m.eyebrow)}

${m.items
  .filter((x) => !x.hidden)
  .map(
    (x) => `#### ${en(x.name)}

*${en(x.kind)}*

${en(x.pitch)}

${x.facts.length ? `${x.facts.map((f) => `${N(f)} ${en(f)}`).join(" · ")}\n\n` : ""}${x.detail.map(en).join("\n\n")}

Stack: ${x.stack.join(", ")}${x.links.length ? `\n\n${x.links.map((l) => `[${en(l.t)}](${l.u})`).join(" · ")}` : ""}`,
  )
  .join("\n\n")}

### ${en(T.builder.process.title)}

${T.builder.process.steps.map((s, i) => `${i + 1}. **${en(s.k)}**: ${en(s.v)}`).join("\n")}

### ${en(T.builder.toolkit.title)}

${list(T.builder.toolkit.groups.map((g) => `**${en(g.k)}**: ${g.items.join(", ")}`))}

## Content Creator

${en(T.hero.creator.lead)}

Channel: ${PROFILE.youtube} · On YouTube since 2016

- ${subs.toLocaleString("en-US")} subscribers
- ${lifetime} lifetime views
${c.kpis
  .slice(1)
  .map((x) => `- ${compact(x.v)} ${en(x.k)} (${en(x.d)})`)
  .join("\n")}

${en(c.asOf)}${yt ? `. Subscribers, lifetime views and top videos last refreshed ${yt.updatedAt}.` : "."}

### ${en(c.who.t)}

${list([...c.who.big.map((b) => `${b.en_v || b.v} ${en(b.k)}`), ...c.who.ages.map(([a, v]) => `Age ${a}: ${v}%`)])}

### ${en(c.formats.title)}

${list(c.formats.items.map((f) => `**${en(f.k)}**: ${en(f.v)} (${en(f.n)})`))}

### ${en(c.popular.t)}

${popular.map((v, i) => `${i + 1}. [${v.title}](${v.url}): ${v.views.toLocaleString("en-US")} views`).join("\n")}

### Media kit

**${en(k.series.k)}: ${k.series.t}.** ${en(k.series.d)}

**${en(k.reach.k)}:** ${k.reach.items.map((x) => `${en(x.k)} ${x.v}%`).join(", ")}. ${en(k.reach.note)}

**${en(k.rate.k)}:** ${en(k.rate.from).toLowerCase()} ${k.rate.price} ${en(k.rate.per)}. ${en(k.rate.note)}

${en(k.rate.incl.t)}:

${list(k.rate.incl.items.map(en))}

${en(c.offers.t)}:

${list(c.offers.items.map((o) => `**${en(o.k)}**: ${en(o.v)}`))}

**${en(k.first.t)}.** ${en(k.first.d)}

Brief: ${PROFILE.businessEmail}

## Contact

- ${en(T.contact.builder.title)} ${PROFILE.email}
- ${en(T.contact.creator.title)} ${PROFILE.businessEmail}
`;

const llms = `# ${PROFILE.name}

> ${en(T.seo.builder.desc)}

Portfolio of ${PROFILE.name}, an Indonesian product builder (founder of Gatera, an operating system for wedding organizers) and a gaming YouTuber with ${Math.floor(subs / 1000)}K+ subscribers. The site is bilingual (English by default, Indonesian through its EN/ID switch) and has two modes.

## Pages

- [Full site as Markdown](${SITE}/index.md): every section of both modes in one document
- [Product Builder](${SITE}/?mode=builder): Gatera, other projects, process and toolkit
- [Content Creator and media kit](${SITE}/?mode=creator): channel numbers, audience, top videos and rate card

## Projects

- [Gatera](${PROFILE.gateraWeb}): ${en(p.featured.desc)}
${m.items
  .filter((x) => !x.hidden)
  .map((x) => `- [${en(x.name)}](${(x.links[0] || {}).u || SITE}): ${en(x.pitch)}`)
  .join("\n")}

## Data

- [YouTube channel data](${SITE}/data/youtube.json): JSON, refreshed every 6 hours (subscribers, lifetime views, top videos)
- [API catalog](${SITE}/.well-known/api-catalog): RFC 9727 linkset describing the data feed

## For agents

- [Search](${SITE}/.well-known/search?q=gatera): \`GET /.well-known/search?q={query}\` returns matching sections as Markdown
- [MCP server](${SITE}/.well-known/mcp/server-card.json): Streamable HTTP at ${SITE}/mcp, no auth, read-only tools (search_site, get_profile, get_channel_stats, get_contact)
- [Agent skills](${SITE}/.well-known/agent-skills/index.json): portfolio-qa and brand-collab-brief
- [AI catalog](${SITE}/.well-known/ai-catalog.json): every agent-usable resource on this site
- The page itself registers WebMCP tools (switch mode or language, search, read channel numbers, start an email)

## Contact

- Product work: ${PROFILE.email}
- Brand partnerships: ${PROFILE.businessEmail}
- [YouTube](${PROFILE.youtube}) · [LinkedIn](${PROFILE.linkedin}) · [Instagram](${PROFILE.instagram})
`;

const tidy = (s) => s.replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
await writeFile(new URL("index.md", root), tidy(md));
await writeFile(new URL("llms.txt", root), tidy(llms));
/* ---------- Agent Skills index (sha256 of each SKILL.md) ---------- */
const SKILLS = ["portfolio-qa", "brand-collab-brief"];
const skills = [];
for (const name of SKILLS) {
  const body = await readFile(new URL(`.well-known/agent-skills/${name}/SKILL.md`, root));
  const description = /^description:\s*(.+)$/m.exec(body.toString())[1].trim();
  skills.push({
    name,
    type: "skill-md",
    description,
    url: `${SITE}/.well-known/agent-skills/${name}/SKILL.md`,
    digest: `sha256:${createHash("sha256").update(body).digest("hex")}`,
  });
}
const skillIndex = { $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json", skills };
await writeFile(new URL(".well-known/agent-skills/index.json", root), JSON.stringify(skillIndex, null, 2) + "\n");

/* ---------- ARD catalog ---------- */
const urn = (ns, name) => `urn:air:${PROFILE.domain}:${ns}:${name}`;
const catalog = {
  specVersion: "1.0",
  host: { displayName: `${PROFILE.name} portfolio`, identifier: `did:web:${PROFILE.domain}`, url: `${SITE}/` },
  entries: [
    {
      identifier: urn("mcp", "portfolio"),
      displayName: "Portfolio MCP server",
      description: "Read-only MCP tools over the portfolio: search_site, get_profile, get_channel_stats, get_contact.",
      type: "application/mcp-server-card+json",
      url: `${SITE}/.well-known/mcp/server-card.json`,
      representativeQueries: ["What has Assami Muzaki built?", "How many subscribers does @AssamiMuzaki have?", "How do I contact Assami for a brand deal?"],
    },
    {
      identifier: urn("skills", "index"),
      displayName: "Agent skills",
      description: "Skills for answering questions about Assami and drafting a brand-collaboration brief.",
      type: "application/agent-skills+json",
      url: `${SITE}/.well-known/agent-skills/index.json`,
      representativeQueries: ["Draft a sponsorship brief for a gaming YouTuber in Indonesia", "Answer questions about Assami Muzaki's projects"],
    },
    {
      identifier: urn("search", "site"),
      displayName: "Site search",
      description: "GET /.well-known/search?q={query} returns matching sections of the site as Markdown.",
      type: "text/markdown",
      url: `${SITE}/.well-known/search?q={query}`,
      representativeQueries: ["What is Gatera?", "What is the YouTube rate card?", "Which projects did Assami work on?"],
    },
    {
      identifier: urn("api", "youtube-data"),
      displayName: "YouTube channel data",
      description: "JSON feed of subscribers, lifetime views and top videos, refreshed every 6 hours. Described by OpenAPI.",
      type: "application/vnd.oai.openapi+json",
      url: `${SITE}/openapi.json`,
      representativeQueries: ["Latest subscriber count of @AssamiMuzaki", "Most-watched videos on Assami Muzaki's channel"],
    },
    {
      identifier: urn("doc", "site"),
      displayName: "Whole site as Markdown",
      description: "The complete portfolio in English, both modes, in one document.",
      type: "text/markdown",
      url: `${SITE}/index.md`,
      representativeQueries: ["Summarize Assami Muzaki's portfolio", "Who is Assami Muzaki?"],
    },
  ],
};
await writeFile(new URL(".well-known/ai-catalog.json", root), JSON.stringify(catalog, null, 2) + "\n");

console.log(`index.md ${tidy(md).length} chars, llms.txt ${tidy(llms).length} chars`);
