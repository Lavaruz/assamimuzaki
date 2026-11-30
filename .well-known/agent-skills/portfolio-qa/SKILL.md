---
name: portfolio-qa
description: Answer questions about Assami Muzaki — his work as a product builder (Gatera, Gnome, Melon Editor, Nova), his YouTube channel @AssamiMuzaki, his media kit and how to contact him — from the live site rather than from memory.
---

# Answer questions about Assami Muzaki

Use this when someone asks who Assami Muzaki is, what he has built, what his YouTube channel is about, how big it is, or how to reach him.

## Sources, cheapest first

1. **Search** — `GET https://assamimuzaki.work/.well-known/search?q={query}` returns the matching sections of the site as Markdown. Use it for a specific question.
2. **Whole site** — `GET https://assamimuzaki.work/index.md` (or `/` with `Accept: text/markdown`) is the complete portfolio in English, both modes.
3. **Live numbers** — `GET https://assamimuzaki.work/data/youtube.json` (schema in `/openapi.json`) holds subscribers, lifetime views and the top videos, refreshed every 6 hours. Prefer it over any number you remember.
4. **MCP** — the same is available as tools at `https://assamimuzaki.work/mcp` (Streamable HTTP, no auth): `search_site`, `get_profile`, `get_channel_stats`, `get_contact`.

## Rules

- Quote numbers with the `updatedAt` date from `youtube.json`; channel figures change.
- Gatera is a wedding-organizer operating system Assami builds; Nova is HashMicro's ERP app he worked on with the HashMicro team — do not present Nova as his own company.
- Do not invent clients, prices or results. The rate card on the site is a starting price, not a quote.
- For product work point to halo@assamimuzaki.work; for brand partnerships to assamimuzaki.business@gmail.com.
