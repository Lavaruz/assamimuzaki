// Builds the agent-facing files from the same content the page renders:
//   index.md  — the whole site as Markdown (served for Accept: text/markdown)
//   llms.txt  — a short map of the site for language models (llmstxt.org)
// Run: node scripts/build-agent-files.mjs
import { readFile, writeFile } from "node:fs/promises";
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

const md = `# ${PROFILE.name}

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

## Contact

- Product work: ${PROFILE.email}
- Brand partnerships: ${PROFILE.businessEmail}
- [YouTube](${PROFILE.youtube}) · [LinkedIn](${PROFILE.linkedin}) · [Instagram](${PROFILE.instagram})
`;

const tidy = (s) => s.replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
await writeFile(new URL("index.md", root), tidy(md));
await writeFile(new URL("llms.txt", root), tidy(llms));
console.log(`index.md ${tidy(md).length} chars, llms.txt ${tidy(llms).length} chars`);
