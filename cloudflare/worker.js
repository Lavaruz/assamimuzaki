// Cloudflare Worker in front of GitHub Pages for assamimuzaki.work.
// GitHub Pages cannot set headers or run code, so this adds:
//   - Markdown for agents: Accept: text/markdown on "/" returns /index.md
//   - Link headers on the homepage (RFC 8288 / RFC 9727 section 3)
//   - application/linkset+json for /.well-known/api-catalog
//   - Search for Agents: GET /.well-known/search?q=… over the site's Markdown
//   - An MCP server (Streamable HTTP, stateless JSON) at /mcp
//   - CORS and JSON types for the agent discovery documents
// Everything else passes through untouched.

const SITE = "https://assamimuzaki.work";

const LINKS = [
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</openapi.json>; rel="service-desc"; type="application/vnd.oai.openapi+json"',
  '</llms.txt>; rel="service-doc"; type="text/plain"',
  '</index.md>; rel="describedby"; type="text/markdown"',
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json"',
  '</.well-known/agent-skills/index.json>; rel="agent-skills"; type="application/json"',
  '</.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
  '</sitemap.xml>; rel="sitemap"',
].join(", ");

const HOME = new Set(["/", "/index.html"]);
const CORS = { "Access-Control-Allow-Origin": "*" };
const JSON_DOCS = new Set([
  "/.well-known/ai-catalog.json",
  "/.well-known/agent-skills/index.json",
  "/.well-known/mcp/server-card.json",
  "/openapi.json",
  "/data/youtube.json",
]);

function wantsMarkdown(request) {
  const accept = request.headers.get("Accept") || "";
  return accept.split(",").some((part) => part.trim().toLowerCase().startsWith("text/markdown"));
}

function withHeaders(response, extra) {
  const res = new Response(response.body, response);
  for (const [k, v] of Object.entries(extra)) res.headers.set(k, v);
  return res;
}

const stripFrontMatter = (md) => md.replace(/^---\n[\s\S]*?\n---\n+/, "");

async function siteMarkdown(origin) {
  const res = await fetch(new URL("/index.md", origin), { cf: { cacheTtl: 600 } });
  if (!res.ok) return null;
  return stripFrontMatter(await res.text());
}

async function channelData(origin) {
  const res = await fetch(new URL("/data/youtube.json", origin), { cf: { cacheTtl: 600 } });
  return res.ok ? res.json() : null;
}

/* ---------- search over the site's Markdown ---------- */

function sections(md) {
  const out = [];
  const trail = [];
  let cur = null;
  for (const line of md.split("\n")) {
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      const level = h[1].length;
      trail.length = level - 1;
      trail[level - 1] = h[2].trim();
      cur = { path: trail.filter(Boolean).join(" › "), title: h[2].trim(), body: [] };
      out.push(cur);
    } else if (cur) cur.body.push(line);
  }
  return out.map((s) => ({ ...s, body: s.body.join("\n").trim() })).filter((s) => s.body);
}

const words = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);

function search(md, q, limit = 5) {
  const terms = [...new Set(words(q))];
  if (!terms.length) return [];
  return sections(md)
    .map((s) => {
      const title = words(s.path).join(" ");
      const body = words(s.body).join(" ");
      let score = 0;
      for (const t of terms) {
        if (title.includes(t)) score += 3;
        const hits = body.split(t).length - 1;
        score += Math.min(hits, 5);
      }
      if (body.includes(terms.join(" "))) score += 4;
      return { ...s, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function renderResults(q, hits) {
  const head = `# Search results for: "${q}"\n\nSource: ${SITE}/index.md\n`;
  if (!hits.length) return `${head}\nNo matching sections. Try broader keywords, or read the whole site at ${SITE}/index.md.\n`;
  return `${head}\n${hits.map((h, i) => `## ${i + 1}. ${h.path}\n\n${h.body}\n`).join("\n")}`;
}

async function handleSearch(request, url) {
  const q = (url.searchParams.get("q") || "").trim().slice(0, 200);
  const md = await siteMarkdown(url.origin);
  if (!md) return new Response("Search index unavailable", { status: 503, headers: { "Retry-After": "60", ...CORS } });
  if (!q)
    return new Response(`# Search for Agents\n\nUse \`GET ${SITE}/.well-known/search?q={query}\` with keywords or a natural-language question. Results are Markdown sections of the site.\n`, {
      status: 400,
      headers: { "Content-Type": "text/markdown; charset=utf-8", "Accept-Query": "q", ...CORS },
    });
  return new Response(renderResults(q, search(md, q)), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Accept-Query": "q", "Cache-Control": "public, max-age=300", ...CORS },
  });
}

/* ---------- MCP server (Streamable HTTP, stateless, JSON responses) ---------- */

const MCP_VERSION = "2025-06-18";
const TOOLS = [
  {
    name: "search_site",
    title: "Search the portfolio",
    description: "Search Assami Muzaki's portfolio (projects, Gatera, YouTube channel, media kit, rate card, contact) and return the matching sections as Markdown.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Keywords or a natural-language question" } },
      required: ["query"],
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_profile",
    title: "Get the whole portfolio",
    description: "Return the complete portfolio as one Markdown document: who Assami is, every project, the YouTube channel, the media kit and contact details.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_channel_stats",
    title: "Get YouTube channel numbers",
    description: "Return the latest public numbers for the @AssamiMuzaki YouTube channel: subscribers, lifetime views and the five most-watched videos. Refreshed every 6 hours.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_contact",
    title: "Get contact details",
    description: "Return how to reach Assami: the email for product work, the email for brand partnerships, and social links.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

const CONTACT = `# Contact Assami Muzaki

- Product work: halo@assamimuzaki.work
- Brand partnerships and YouTube collaborations: assamimuzaki.business@gmail.com
- YouTube: https://www.youtube.com/@assamimuzaki
- LinkedIn: https://www.linkedin.com/in/assami-muzaki-1b2003191
- Instagram: https://www.instagram.com/assamimuzaki

For a brand collaboration, send the product, the audience you want to reach, the format (brand integration, game review or collab series) and the timeline. Rates start from Rp 1.000.000 per video.
`;

const text = (t) => ({ content: [{ type: "text", text: t }] });

async function callTool(name, args, origin) {
  if (name === "search_site") {
    const q = String(args?.query || "").trim();
    if (!q) return { ...text("query is required"), isError: true };
    const md = await siteMarkdown(origin);
    if (!md) return { ...text("The site content is unavailable right now. Try again shortly."), isError: true };
    return text(renderResults(q, search(md, q)));
  }
  if (name === "get_profile") {
    const md = await siteMarkdown(origin);
    return md ? text(md) : { ...text("The site content is unavailable right now."), isError: true };
  }
  if (name === "get_channel_stats") {
    const d = await channelData(origin);
    if (!d) return { ...text("Channel data is unavailable right now."), isError: true };
    return { ...text(JSON.stringify(d, null, 2)), structuredContent: d };
  }
  if (name === "get_contact") return text(CONTACT);
  return null;
}

const rpc = (id, result) => ({ jsonrpc: "2.0", id, result });
const rpcError = (id, code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

async function handleRpc(msg, origin) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return rpcError(msg?.id, -32600, "Invalid Request");
  const isNotification = msg.id === undefined;
  switch (msg.method) {
    case "initialize":
      return rpc(msg.id, {
        protocolVersion: MCP_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "assamimuzaki-portfolio", title: "Assami Muzaki portfolio", version: "1.0.0" },
        instructions: "Read-only tools over Assami Muzaki's portfolio. Use search_site for specific questions, get_profile for everything at once.",
      });
    case "ping":
      return rpc(msg.id, {});
    case "tools/list":
      return rpc(msg.id, { tools: TOOLS });
    case "tools/call": {
      const out = await callTool(msg.params?.name, msg.params?.arguments, origin);
      return out ? rpc(msg.id, out) : rpcError(msg.id, -32602, `Unknown tool: ${msg.params?.name}`);
    }
    default:
      if (isNotification) return null;
      return rpcError(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}

async function handleMcp(request, url) {
  const cors = { ...CORS, "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version", "Access-Control-Allow-Methods": "POST, GET, OPTIONS" };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST, OPTIONS", ...cors } });
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(rpcError(null, -32700, "Parse error"), { status: 400, headers: cors });
  }
  const batch = Array.isArray(body);
  const replies = (await Promise.all((batch ? body : [body]).map((m) => handleRpc(m, url.origin)))).filter(Boolean);
  if (!replies.length) return new Response(null, { status: 202, headers: cors });
  return Response.json(batch ? replies : replies[0], { headers: { ...cors, "Mcp-Protocol-Version": MCP_VERSION } });
}

/* ---------- router ---------- */

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/mcp") return handleMcp(request, url);
    if (request.method !== "GET" && request.method !== "HEAD") return fetch(request);
    if (url.pathname === "/.well-known/search") return handleSearch(request, url);

    if (url.pathname === "/.well-known/api-catalog") {
      const res = await fetch(request);
      return res.ok ? withHeaders(res, { "Content-Type": "application/linkset+json", ...CORS }) : res;
    }

    if (HOME.has(url.pathname) && wantsMarkdown(request)) {
      const md = await fetch(new Request(new URL("/index.md", url), request));
      if (md.ok) {
        const body = await md.text();
        return new Response(request.method === "HEAD" ? null : body, {
          status: 200,
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Content-Location": "/index.md",
            Vary: "Accept",
            Link: LINKS,
            "x-markdown-tokens": String(Math.ceil(body.length / 4)),
            "Cache-Control": "public, max-age=600",
          },
        });
      }
    }

    const res = await fetch(request);
    if (!res.ok) return res;

    if (JSON_DOCS.has(url.pathname)) return withHeaders(res, { "Content-Type": "application/json; charset=utf-8", ...CORS });
    if (url.pathname.endsWith(".md")) return withHeaders(res, { "Content-Type": "text/markdown; charset=utf-8", ...CORS });
    if (url.pathname === "/llms.txt") return withHeaders(res, { "Content-Type": "text/plain; charset=utf-8", ...CORS });
    if (HOME.has(url.pathname)) return withHeaders(res, { Link: LINKS, Vary: "Accept" });
    return res;
  },
};
