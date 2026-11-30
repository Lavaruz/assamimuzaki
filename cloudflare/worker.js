// Cloudflare Worker in front of GitHub Pages for assamimuzaki.work.
// GitHub Pages cannot set response headers or negotiate content, so this adds:
//   - Markdown for agents: Accept: text/markdown on "/" returns /index.md
//   - Link headers on the homepage (RFC 8288 / RFC 9727 section 3)
//   - application/linkset+json for /.well-known/api-catalog
//   - text/markdown for every .md file
// Everything else passes through untouched.

const LINKS = [
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</openapi.json>; rel="service-desc"; type="application/vnd.oai.openapi+json"',
  '</llms.txt>; rel="service-doc"; type="text/plain"',
  '</index.md>; rel="describedby"; type="text/markdown"',
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</sitemap.xml>; rel="sitemap"',
].join(", ");

const HOME = new Set(["/", "/index.html"]);

function wantsMarkdown(request) {
  const accept = request.headers.get("Accept") || "";
  return accept.split(",").some((part) => part.trim().toLowerCase().startsWith("text/markdown"));
}

function withHeaders(response, extra) {
  const res = new Response(response.body, response);
  for (const [k, v] of Object.entries(extra)) res.headers.set(k, v);
  return res;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") return fetch(request);

    if (url.pathname === "/.well-known/api-catalog") {
      const res = await fetch(request);
      return res.ok ? withHeaders(res, { "Content-Type": "application/linkset+json", "Access-Control-Allow-Origin": "*" }) : res;
    }

    if (HOME.has(url.pathname) && wantsMarkdown(request)) {
      const md = await fetch(new Request(new URL("/index.md", url), request));
      if (md.ok) {
        const text = await md.text();
        return new Response(request.method === "HEAD" ? null : text, {
          status: 200,
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Content-Location": "/index.md",
            Vary: "Accept",
            Link: LINKS,
            "x-markdown-tokens": String(Math.ceil(text.length / 4)),
            "Cache-Control": "public, max-age=600",
          },
        });
      }
    }

    const res = await fetch(request);

    if (url.pathname.endsWith(".md") && res.ok) {
      return withHeaders(res, { "Content-Type": "text/markdown; charset=utf-8" });
    }

    if (HOME.has(url.pathname)) {
      return withHeaders(res, { Link: LINKS, Vary: "Accept" });
    }

    return res;
  },
};
