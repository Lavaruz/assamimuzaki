// WebMCP: registers this page's own actions as tools for an agent running in
// the browser (https://webmachinelearning.github.io/webmcp/). Every tool does
// something a visitor can already do with a click; nothing is sent without the
// visitor pressing a button. A browser without WebMCP skips all of this.

const SEARCH = "/.well-known/search";

export function registerWebMcp(page) {
  const mc = document.modelContext || navigator.modelContext;
  if (!mc || typeof mc.registerTool !== "function") return null;

  const ok = (text, data) => ({ content: [{ type: "text", text }], ...(data ? { structuredContent: data } : {}) });
  const fail = (text) => ({ content: [{ type: "text", text }], isError: true });

  const tools = [
    {
      name: "set_mode",
      description: "Switch the portfolio between its two modes: 'builder' (product work: Gatera, projects, process) and 'creator' (YouTube channel and media kit).",
      inputSchema: {
        type: "object",
        properties: { mode: { type: "string", enum: ["builder", "creator"], description: "builder or creator" } },
        required: ["mode"],
      },
      annotations: { readOnlyHint: false },
      execute: async ({ mode }) => {
        await page.setMode(mode);
        return ok(`Mode is now ${page.getState().mode}.`, page.getState());
      },
    },
    {
      name: "set_language",
      description: "Switch the page language between English ('en') and Indonesian ('id').",
      inputSchema: {
        type: "object",
        properties: { language: { type: "string", enum: ["en", "id"], description: "en or id" } },
        required: ["language"],
      },
      annotations: { readOnlyHint: false },
      execute: ({ language }) => {
        page.setLang(language);
        return ok(`Language is now ${page.getState().lang}.`, page.getState());
      },
    },
    {
      name: "search_site",
      description: "Search Assami Muzaki's portfolio (projects, Gatera, YouTube channel, media kit, rate card, contact) and return the matching sections as Markdown.",
      inputSchema: {
        type: "object",
        properties: { query: { type: "string", description: "Keywords or a natural-language question" } },
        required: ["query"],
      },
      annotations: { readOnlyHint: true },
      execute: async ({ query }) => {
        const res = await fetch(`${SEARCH}?q=${encodeURIComponent(query || "")}`);
        if (!res.ok) return fail(`Search is unavailable (${res.status}). The whole site is at /index.md.`);
        return ok(await res.text());
      },
    },
    {
      name: "get_channel_stats",
      description: "Get the latest public numbers for the @AssamiMuzaki YouTube channel: subscribers, lifetime views and the most-watched videos.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      execute: async () => {
        const res = await fetch("/data/youtube.json", { cache: "no-cache" });
        if (!res.ok) return fail("Channel data is unavailable right now.");
        const data = await res.json();
        return ok(JSON.stringify(data, null, 2), data);
      },
    },
    {
      name: "draft_message",
      description: "Fill in the contact form for the visitor and scroll to it. It does not send anything: the visitor reviews the message and presses 'Send via email'. In creator mode the message goes to the brand-partnership address.",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string", description: "The visitor's name" },
          email: { type: "string", description: "The visitor's email address" },
          message: { type: "string", description: "What the visitor wants to say or ask" },
        },
        required: ["message"],
      },
      annotations: { readOnlyHint: false },
      execute: (args) => {
        const to = page.draftMessage(args);
        return ok(`The contact form is filled in and addressed to ${to}. Ask the visitor to review it and press Send.`);
      },
    },
  ];

  const controller = new AbortController();
  for (const tool of tools) {
    try {
      mc.registerTool(tool, { signal: controller.signal });
    } catch (err) {
      console.warn("WebMCP:", tool.name, err);
    }
  }
  addEventListener("pagehide", () => controller.abort(), { once: true });
  return controller;
}
