// Bakes the rendered English page into index.html so crawlers and link
// previews read real text without running JavaScript. main.js re-renders the
// same nodes on load, so the baked copy is only ever a first paint.
//
//   npx -y http-server -p 8765 -s . &   (or: python3 -m http.server 8765)
//   node scripts/prerender.mjs
//
// Needs Playwright (npm i -D playwright). THREE_PATH may point at a local
// three.module.min.js when the CDN is unreachable.

import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const ORIGIN = process.env.ORIGIN || "http://localhost:8765";
const FILE = new URL("../index.html", import.meta.url);

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript(() => localStorage.setItem("lang-v2", "en"));
await page.route("**/*", (r) => {
  const u = r.request().url();
  if (process.env.THREE_PATH && u.includes("/npm/three@"))
    return r.fulfill({ path: process.env.THREE_PATH, contentType: "application/javascript" });
  if (u.startsWith(ORIGIN)) return r.continue();
  if (u.includes("/npm/three@")) return r.continue();
  return r.abort(); // fonts, YouTube data: not needed for the markup
});
await page.goto(`${ORIGIN}/?mode=builder`, { waitUntil: "load" });
await page.waitForFunction(() => document.querySelector("#yt-kpis li"));

const body = await page.evaluate(() => {
  const root = document.body.cloneNode(true);
  // runtime-only state
  for (const el of root.querySelectorAll(".in, .solid, .on")) el.classList.remove("in", "solid", "on");
  for (const el of root.querySelectorAll("[class='']")) el.removeAttribute("class");
  for (const c of root.querySelectorAll("canvas")) {
    c.removeAttribute("style");
    c.removeAttribute("width");
    c.removeAttribute("height");
    c.removeAttribute("data-engine");
  }
  for (const el of root.querySelectorAll(".portrait, .mascot, .portrait-card")) el.removeAttribute("style");
  root.querySelector("#mode-status").textContent = "";
  for (const el of root.querySelectorAll("[data-count]"))
    el.textContent = Number(el.dataset.count).toLocaleString(
      "en-US",
      el.dataset.fmt === "compact" ? { notation: "compact", maximumFractionDigits: 1 } : {},
    );
  return root.innerHTML;
});
await browser.close();

const html = await readFile(FILE, "utf8");
const start = html.indexOf("<body>") + "<body>".length;
const end = html.lastIndexOf("</body>");
await writeFile(FILE, `${html.slice(0, start)}\n${body.trim()}\n${html.slice(end)}`);
console.log(`prerendered ${body.length.toLocaleString()} chars into index.html`);
