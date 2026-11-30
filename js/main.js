import { registerWebMcp } from "./webmcp.js";
import { T, PROFILE, DRAFT, MODES } from "./content.js";
import { initHero } from "./hero.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;

let lang = "en";
try {
  lang = localStorage.getItem("lang-v2") || "en";
} catch {}
if (lang !== "id") lang = "en";
let mode = MODES.includes(root.dataset.mode) ? root.dataset.mode : "builder";

const L = (o) => (o == null ? "" : typeof o === "string" ? o : (o[lang] ?? o.en ?? o.id));
const get = (path) =>
  path
    .replace("@", mode)
    .split(".")
    .reduce((o, k) => o?.[k], T);
const loc = () => (lang === "id" ? "id-ID" : "en-US");
const pct = (v) => `${v.toLocaleString(loc(), { maximumFractionDigits: 1 })}%`;
const numFmt = (v, kind) =>
  kind === "compact" ? new Intl.NumberFormat(loc(), { notation: "compact", maximumFractionDigits: 1 }).format(v) : v.toLocaleString(loc());
const V = (o) => (lang === "en" && o.en_v ? o.en_v : o.v);

const igIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
const likeIc =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v11H3V10h4Zm0 0 4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 21H7"/></svg>';
const chatIc =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/></svg>';
const mailFor = () => (mode === "creator" ? PROFILE.businessEmail : PROFILE.email);
const liIcon =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.8 13 12.8 14.3V19h-3V9.5h2.9v1.3a3.1 3.1 0 0 1 2.8-1.6c3 0 3.5 2 3.5 4.5V19Z"/></svg>';
const arrow =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const ytIcon =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z"/><path fill="var(--yt-play,#fff)" d="m9.6 15.6 6.3-3.6-6.3-3.6Z"/></svg>';

/* ---------- render ---------- */

function render() {
  root.lang = lang;
  document.body.classList.toggle("is-draft", DRAFT);
  for (const el of $$("[data-t]")) el.textContent = L(get(el.dataset.t));
  for (const b of $$("[data-lang]")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang));

  renderNav();
  renderHero();
  renderBuilder();
  renderMore();
  renderCreator();
  renderSwap();

  const soc = [
    ["YouTube", PROFILE.youtube],
    ["LinkedIn", PROFILE.linkedin],
    ["Gatera", PROFILE.gateraWeb],
    ["Instagram · Gatera", PROFILE.gateraIg],
  ];
  if (mode === "creator") soc.sort((a) => (a[0] === "YouTube" ? -1 : 0));
  else soc.sort((a) => (a[0].includes("Gatera") ? -1 : 0));
  $("#socials").innerHTML = soc.map(([n, u]) => `<li><a href="${esc(u)}" rel="noopener" target="_blank">${esc(n)} ${arrow}</a></li>`).join("");
  const mail = mailFor();
  $("#mail-link").href = `mailto:${mail}`;
  $("#mail-link").textContent = mail;
  $("#foot-social").innerHTML = [
    ["LinkedIn", PROFILE.linkedin, liIcon],
    ["Instagram @assamimuzaki", PROFILE.instagram, igIcon],
    ["YouTube @AssamiMuzaki", PROFILE.youtube, ytIcon],
  ]
    .map(([n, u, ic]) => `<li><a href="${esc(u)}" rel="noopener" target="_blank" aria-label="${esc(n)}">${ic}<span>${esc(n.split(" ")[0])}</span></a></li>`)
    .join("");
  const seo = T.seo[mode];
  document.title = seo.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", L(seo.desc));
  $("#year").textContent = new Date().getFullYear();
  observeReveals();
}

function renderNav() {
  $("#nav-links").innerHTML = T.nav[mode].map((l) => `<li><a href="${l.href}">${esc(L(l.t))}</a></li>`).join("");
  for (const b of $$(".mode-switch [data-mode]")) {
    const on = b.dataset.mode === mode;
    b.setAttribute("aria-checked", String(on));
    b.tabIndex = on ? 0 : -1;
  }
}

function renderHero() {
  for (const m of MODES) {
    const h = T.hero[m];
    const primary =
      m === "builder"
        ? `<a class="btn" href="#b-gatera">${esc(L(h.cta1))}</a><a class="btn btn-ghost" href="#contact">${esc(L(h.cta2))}</a>`
        : `<a class="btn btn-yt" href="${esc(PROFILE.youtube)}" rel="noopener" target="_blank">${ytIcon}${esc(L(h.cta1))}</a><a class="btn btn-ghost" href="#contact">${esc(L(h.cta2))}</a>`;
    $(`#hero-${m}`).innerHTML = `
      <p class="role">${esc(L(h.role))}</p>
      <p class="lead">${esc(L(h.lead))}</p>
      <div class="ctas">${primary}</div>
      <ul class="hero-stats">${h.stats.map((s) => `<li><b>${esc(lang === "en" && s.en_n ? s.en_n : s.n)}</b><span>${esc(L(s))}</span></li>`).join("")}</ul>`;
  }
  $("#hero-pill").innerHTML = `<span class="dot" aria-hidden="true"></span>${esc(L(T.hero[mode].status))}`;
  const tag = T.hero[mode].tag;
  $("#hero-tag").innerHTML = `<b>${esc(tag.k)}</b><span>${esc(L(tag.v))}</span>`;
  const words = mode === "builder" ? T.skills : T.creator.popular.items.map((v) => v.title.replace(/[…,.]+$/, "").replace(/\s+\S*…$/, ""));
  const tick = words.map((s) => `<span>${esc(s)}</span>`).join("");
  $("#ticker").innerHTML = tick + tick;
  $("#yt-subs-n").textContent = numFmt(T.creator.kpis[0].v, "full");
  $(".card-yt .yt-subs > span").textContent = L(T.creator.kpis[0].k);
}

function renderMore() {
  const m = T.more;
  const num = (f) => (lang === "en" && f.en_n ? f.en_n : f.n);
  $("#b-proj").innerHTML = m.items
    .filter((c) => !c.hidden)
    .map(
      (c) => `<li class="mini">
      <p class="pkind">${esc(L(c.kind))}</p>
      <h3>${esc(L(c.name))}</h3>
      <p class="mpitch">${esc(L(c.pitch))}</p>
      ${c.facts.length ? `<ul class="pfacts">${c.facts.map((f) => `<li><b>${esc(num(f))}</b> ${esc(L(f))}</li>`).join("")}</ul>` : ""}
      <details class="mmore"><summary>${esc(L(m.more))}</summary>${c.detail.map((d) => `<p>${esc(L(d))}</p>`).join("")}<ul class="stack">${c.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></details>
      ${c.links.length ? `<div class="plinks">${c.links.map((l) => `<a href="${esc(l.u)}" rel="noopener" target="_blank">${esc(L(l.t))} ${arrow}</a>`).join("")}</div>` : ""}
    </li>`,
    )
    .join("");
}

function renderBuilder() {
  const a = T.builder.about;
  $("#b-about-body").innerHTML = a.body.map((p) => `<p>${esc(L(p))}</p>`).join("");
  $("#b-pillars").innerHTML = a.pillars.map((p) => `<li><b>${esc(L(p.k))}</b><p>${esc(L(p.v))}</p></li>`).join("");

  const f = T.projects.featured;
  $("#feature").innerHTML = `
    <div style="position:relative">
      <p class="tag">${esc(L(f.tag))}</p>
      <h3>${esc(f.name)}</h3>
      <p class="org">${esc(f.org)}</p>
      <p class="desc">${esc(L(f.desc))}</p>
      <div class="ffacts">${f.facts.map((x) => `<div><b>${esc(x.n)}</b><span>${esc(L(x))}</span></div>`).join("")}</div>
      <ul class="stack">${f.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <div class="flinks">
        <a class="btn" href="${esc(PROFILE.gateraWeb)}" rel="noopener" target="_blank">${esc(L(f.web))} ${arrow}</a>
        <a class="btn btn-ghost" href="${esc(PROFILE.gateraIg)}" rel="noopener" target="_blank">${igIcon}${esc(L(f.ig))}</a>
      </div>
    </div>
    <div class="mock" aria-hidden="true">
      <div class="mock-doc">
        <div class="mock-top"><b>${lang === "id" ? "Penawaran · Rina & Dimas" : "Quotation · Rina & Dimas"}</b><span>${lang === "id" ? "Disetujui" : "Approved"}</span></div>
        <div class="mock-rows">
          <i data-v="Rp 45.000.000">${lang === "id" ? "Paket dekorasi" : "Decoration package"}</i>
          <i data-v="Rp 28.500.000">Catering · 400 pax</i>
          <i data-v="Rp 12.000.000">${lang === "id" ? "Dokumentasi" : "Photo & video"}</i>
          <i data-v="Rp 6.500.000">MC & entertainment</i>
        </div>
        <div class="mock-total"><span>Total</span><span>Rp 92.000.000</span></div>
      </div>
      <div class="mock-chip">✓ ${lang === "id" ? "Invoice terkirim" : "Invoice sent"}</div>
      <div class="mock-chip b">${lang === "id" ? "Run of show · 42 sesi" : "Run of show · 42 cues"}</div>
    </div>`;
  const fl = T.projects.flow;
  $("#gt-flow").innerHTML = fl.stages
    .map((x, i) => `<li><span class="gt-n">${i + 1}</span><b>${esc(L(x.k))}</b><p>${esc(L(x.v))}</p></li>`)
    .join("");
  $("#gt-edge").innerHTML = fl.edge.map((x) => `<li><b>${esc(L(x.k))}</b><p>${esc(L(x.v))}</p></li>`).join("");

  $("#b-steps").innerHTML = T.builder.process.steps
    .map(
      (s, i) =>
        `<li class="reveal" style="--d:${i * 80}ms"><span class="snum">${String(i + 1).padStart(2, "0")}</span><h3>${esc(L(s.k))}</h3><p>${esc(L(s.v))}</p></li>`,
    )
    .join("");
  $("#b-tools").innerHTML = T.builder.toolkit.groups
    .map((g) => `<div><dt>${esc(L(g.k))}</dt><dd><ul class="chips">${g.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></dd></div>`)
    .join("");
}

function renderSwap() {
  const other = mode === "builder" ? "creator" : "builder";
  const s = T.swap[mode];
  const img =
    other === "creator"
      ? `<img src="assets/yt-mascot.webp" alt="" width="900" height="900" loading="lazy">`
      : `<img src="assets/portrait-half.webp" alt="" width="900" height="1289" loading="lazy">`;
  const sw = $("#swap");
  sw.dataset.to = other;
  sw.innerHTML = `
    <span class="swap-copy">
      <span class="swap-k">${esc(L(s.k))}</span>
      <span class="swap-t">${esc(L(s.t))}</span>
      <span class="swap-d">${esc(L(s.d))}</span>
      <span class="swap-cta">${esc(L(s.cta))} ${arrow}</span>
    </span>
    <span class="swap-art" aria-hidden="true">${img}</span>`;
}

function renderCreator() {
  const c = T.creator;
  $("#yt-subs-n").textContent = numFmt(c.kpis[0].v, "full");
  $("#yt-kpis").innerHTML = c.kpis
    .map(
      (k) => `
    <li><b data-count="${k.v}" data-fmt="${k.fmt}">${esc(numFmt(k.v, k.fmt))}</b><span class="k">${esc(L(k.k))}</span><span class="d">${esc(L(k.d))}</span></li>`,
    )
    .join("");

  const w = c.who;
  const maxAge = Math.max(...w.ages.map((a) => a[1]));
  $("#yt-who").innerHTML = `
    <h3>${esc(L(w.t))}</h3>
    <div class="yt-big">${w.big.map((b) => `<div><b>${esc(V(b))}</b><span>${esc(L(b.k))}</span></div>`).join("")}</div>
    <p class="yt-sub">${esc(L(w.ageT))}</p>
    <ul class="yt-ages">${w.ages.map(([a, v]) => `<li class="${v === maxAge ? "top" : ""}"><span>${esc(a)}</span><i style="--w:${((v / maxAge) * 100).toFixed(1)}%"></i><b>${esc(pct(v))}</b></li>`).join("")}</ul>`;

  const h = c.how;
  const hours = Array.from({ length: 24 }, (_, i) => i);
  $("#yt-how").innerHTML = `
    <h3>${esc(L(h.t))}</h3>
    <div class="yt-stack" role="img" aria-label="${esc(h.devices.map((d) => `${L(d.k)} ${pct(d.v)}`).join(", "))}">${h.devices.map((d, i) => `<i class="s${i}" style="--w:${d.v}%"></i>`).join("")}</div>
    <ul class="yt-legend">${h.devices.map((d, i) => `<li><i class="s${i}"></i><span>${esc(L(d.k))}</span><b>${esc(pct(d.v))}</b></li>`).join("")}</ul>
    <p class="yt-sub">${esc(L(h.peakT))}</p>
    <div class="yt-clock" aria-hidden="true">${hours.map((x) => `<i class="${h.peakHours.includes(x) || x === 0 ? "hot" : x >= 12 && x < 18 ? "warm" : ""}"></i>`).join("")}</div>
    <div class="yt-clock-axis" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
    <p class="yt-peak">${esc(L(h.peak))}</p>`;

  const l = c.loyal;
  $("#yt-loyal").innerHTML = `
    <h3>${esc(L(l.t))}</h3>
    <div class="yt-stack loyal" role="img" aria-label="${esc(l.mix.map((d) => `${L(d.k)} ${pct(d.v)}`).join(", "))}">${l.mix.map((d, i) => `<i class="m${i}" style="--w:${d.v}%"></i>`).join("")}</div>
    <ul class="yt-legend">${l.mix.map((d, i) => `<li><i class="m${i}"></i><span>${esc(L(d.k))}</span><b>${esc(pct(d.v))}</b></li>`).join("")}</ul>
    <p class="yt-note">${esc(L(l.mixNote))}</p>
    <dl class="yt-facts">${l.facts.map((f) => `<div><dt>${esc(L(f.k))}</dt><dd>${esc(V(f))}</dd></div>`).join("")}</dl>`;

  const p = c.popular;
  $("#yt-pop").innerHTML = `
    <div class="yt-pop-head"><h3>${esc(L(p.t))}</h3><a class="yt-all" href="${esc(PROFILE.youtube)}/videos" rel="noopener">${esc(L(p.all))} ${arrow}</a></div>
    <ol class="yt-videos">${p.items
      .map(
        (x, i) => `
      <li><a href="${esc(x.href || `${PROFILE.youtube}/search?query=${encodeURIComponent(x.q)}`)}" rel="noopener" target="_blank">
        <span class="thumb"><img src="${esc(x.thumb)}" alt="" width="480" height="270" loading="lazy"><span class="rank">#${i + 1}</span>${x.href ? `<span class="dur">${esc(x.dur)}</span>` : ""}</span>
        <span class="vt">${esc(x.title)}</span>
        <span class="vm"><b>${esc(numFmt(x.views, "compact"))}</b> ${esc(L(p.views))} <span class="ic">${likeIc}${esc(x.likes)}</span><span class="ic">${chatIc}${esc(numFmt(x.comments, "full"))}</span></span>
      </a></li>`,
      )
      .join("")}</ol>`;

  const k = c.collab;
  const kit = c.kit;
  const N = (x) => (lang === "en" && x.en_n ? x.en_n : x.n);
  const mailto = `mailto:${PROFILE.businessEmail}?subject=${encodeURIComponent(L(k.subject))}`;
  $("#kit-life").innerHTML = kit.life.map((x) => `<li><b>${esc(N(x))}</b><span>${esc(L(x))}</span></li>`).join("");
  const se = kit.series;
  $("#kit-series").innerHTML = `
    <p class="kit-k">${esc(L(se.k))}</p>
    <h3>${esc(se.t)}</h3>
    <p class="kit-d">${esc(L(se.d))}</p>
    <dl class="kit-stats">${se.stats.map((x) => `<div><dd>${esc(N(x))}</dd><dt>${esc(L(x))}</dt></div>`).join("")}</dl>`;
  const re = kit.reach;
  $("#kit-reach").innerHTML = `
    <p class="kit-k">${esc(L(re.k))}</p>
    <ul class="yt-ages kit-bars">${re.items.map((x, i) => `<li class="${i === 0 ? "top" : ""}"><span>${esc(L(x.k))}</span><i style="--w:${x.v}%"></i><b>${esc(pct(x.v))}</b></li>`).join("")}</ul>
    <p class="yt-note">${esc(L(re.note))}</p>`;
  const ra = kit.rate;
  $("#kit-rate").innerHTML = `
    <p class="kit-k">${esc(L(ra.k))}</p>
    <p class="kit-from">${esc(L(ra.from))}</p>
    <p class="kit-price"><b>${esc(ra.price)}</b><span>${esc(L(ra.per))}</span></p>
    <p class="kit-note">${esc(L(ra.note))}</p>
    <p class="kit-it">${esc(L(ra.incl.t))}</p>
    <ul class="kit-incl">${ra.incl.items.map((x) => `<li>${esc(L(x))}</li>`).join("")}</ul>
    <a class="btn btn-light" href="${esc(mailto)}">${esc(L(ra.cta))} ${arrow}</a>`;
  $("#yt-collab").innerHTML = `
    <img src="assets/yt-avatar.webp" alt="" width="256" height="256" loading="lazy">
    <h3>${esc(L(kit.first.t))}</h3>
    <p>${esc(L(kit.first.d))}</p>
    <a class="btn btn-light" href="#contact">${esc(L(k.cta))} ${arrow}</a>`;

  const f = c.formats;
  $("#c-formats-list").innerHTML = f.items
    .map(
      (x, i) => `
    <li class="reveal"><span class="fnum">0${i + 1}</span><h3>${esc(L(x.k))}</h3><p>${esc(L(x.v))}</p><span class="fstat">${esc(L(x.n))}</span></li>`,
    )
    .join("");
  $("#c-offers").innerHTML = c.offers.items.map((x) => `<li><b>${esc(L(x.k))}</b><span>${esc(L(x.v))}</span></li>`).join("");
}

/* ---------- mode switch ---------- */

let hero;
function setMode(next, { scroll = true, focus = null } = {}) {
  if (!MODES.includes(next) || next === mode) return;
  const apply = () => {
    mode = next;
    root.dataset.mode = mode;
    try {
      localStorage.setItem("mode", mode);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set("mode", mode);
    url.hash = "";
    history.replaceState(null, "", url);
    render();
    hero?.setMode(mode);
    if (scroll) scrollTo({ top: 0, behavior: "instant" });
    $("#mode-status").textContent = L(T.ui.switched[mode]);
  };
  if (document.startViewTransition && !reduced) {
    const vt = document.startViewTransition(apply);
    if (focus) vt.finished.then(() => focus.focus());
    return vt.updateCallbackDone;
  } else {
    apply();
    focus?.focus();
  }
}

for (const group of $$(".mode-switch")) {
  group.addEventListener("click", (e) => {
    const b = e.target.closest("[data-mode]");
    if (b) setMode(b.dataset.mode, { scroll: group.classList.contains("sm") && scrollY > innerHeight * 0.6 });
  });
  group.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const next = mode === "builder" ? "creator" : "builder";
    setMode(next, { scroll: false, focus: group.querySelector(`[data-mode="${next}"]`) });
  });
}
$("#swap").addEventListener("click", (e) => setMode(e.currentTarget.dataset.to));

async function loadYouTube() {
  try {
    const r = await fetch("data/youtube.json", { cache: "no-cache" });
    if (!r.ok) return;
    const j = await r.json();
    if (!j || !j.updatedAt) return;
    const c = T.creator;
    const set = (i, v) => {
      if (Number.isFinite(v) && v > 0) c.kpis[i].v = v;
    };
    // The public API rounds subscribers to three significant figures (14,352 -> 14,300).
    // Keep the exact Studio number while it still rounds to what the API reports.
    const sig3 = (v) => {
      const u = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 2);
      return Math.floor(v / u) * u;
    };
    if (Number.isFinite(j.subscribers) && j.subscribers > 0 && sig3(c.kpis[0].v) !== j.subscribers) set(0, j.subscribers);
    if (Number.isFinite(j.totalViews) && j.totalViews > 0) {
      const f = (l) => new Intl.NumberFormat(l, { notation: "compact", maximumFractionDigits: 1 }).format(j.totalViews);
      const idN = f("id-ID");
      const enN = f("en-US");
      const hs = T.hero.creator.stats[1];
      hs.n = idN;
      hs.en_n = enN;
      c.kit.life[0].n = idN;
      c.kit.life[0].en_n = enN;
    }
    const subsN = (l) => `${new Intl.NumberFormat(l, { notation: "compact", maximumFractionDigits: 0 }).format(Math.floor(c.kpis[0].v / 1000) * 1000)}+`;
    T.hero.creator.stats[0].n = subsN("en-US");
    set(1, j.views28d);
    set(2, j.watchHours28d);
    set(3, j.monthlyViewers);
    if (Number.isFinite(j.subscribersGained28d))
      c.kpis[0].d = {
        id: `+${j.subscribersGained28d.toLocaleString("id-ID")} dalam 28 hari`,
        en: `+${j.subscribersGained28d.toLocaleString("en-US")} in 28 days`,
      };
    if (Array.isArray(j.popular) && j.popular.length)
      c.popular.items = j.popular.slice(0, 5).map((v) => ({
        title: v.title,
        views: v.views,
        likes: numFmt(v.likes ?? 0, "compact"),
        comments: v.comments ?? 0,
        dur: v.duration,
        thumb: v.thumb || `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
        href: `https://www.youtube.com/watch?v=${v.id}`,
      }));
    if (j.updatedAt) {
      const d = new Date(j.updatedAt);
      const at = (l) => d.toLocaleString(l, { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" });
      const live28 = Number.isFinite(j.views28d);
      c.asOf = live28
        ? {
            id: `Angka channel diperbarui otomatis dari YouTube, terakhir ${at("id-ID")} WIB · profil penonton dari YouTube Studio, Nov 2026`,
            en: `Channel numbers refresh automatically from YouTube, last ${at("en-US")} WIB · audience profile from YouTube Studio, Nov 2026`,
          }
        : {
            id: `Subscriber, total tayangan, dan video populer diperbarui otomatis, terakhir ${at("id-ID")} WIB · angka 28 hari dan profil penonton dari YouTube Studio, 28 Nov 2026`,
            en: `Subscribers, lifetime views and top videos refresh automatically, last ${at("en-US")} WIB · 28-day numbers and audience profile from YouTube Studio, 28 Nov 2026`,
          };
    }
    render();
  } catch {}
}

/* count-up for the creator KPIs, once, when they scroll into view */
const kpiObs = new IntersectionObserver(
  (es) => {
    for (const e of es) {
      if (!e.isIntersecting) continue;
      kpiObs.unobserve(e.target);
      if (reduced) continue;
      for (const b of e.target.querySelectorAll("[data-count]")) {
        const to = Number(b.dataset.count),
          kind = b.dataset.fmt,
          t0 = performance.now(),
          dur = 1400;
        const step = (t) => {
          const x = Math.min((t - t0) / dur, 1),
            ease = 1 - Math.pow(1 - x, 4);
          b.textContent = numFmt(x < 1 ? Math.round(to * ease) : to, kind);
          if (x < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }
  },
  { threshold: 0.4 },
);

/* nav */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
const navObs = new IntersectionObserver(
  (es) => {
    for (const e of es)
      if (e.isIntersecting) for (const a of $$(".links a")) a.classList.toggle("on", a.getAttribute("href") === `#${e.target.id}`);
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
for (const s of $$("main > section[id]")) navObs.observe(s);

function setLang(next) {
  if (!["en", "id"].includes(next)) return;
  lang = next;
  try {
    localStorage.setItem("lang-v2", lang);
  } catch {}
  render();
}
for (const b of $$("[data-lang]")) b.addEventListener("click", () => setLang(b.dataset.lang));

/* reveal */
const revObs = new IntersectionObserver(
  (es) => {
    for (const e of es)
      if (e.isIntersecting) {
        e.target.classList.add("in");
        revObs.unobserve(e.target);
      }
  },
  { rootMargin: "0px 0px -8% 0px" },
);
function observeReveals() {
  for (const el of $$(".reveal:not(.in)")) revObs.observe(el);
}

/* contact */
$("#copy-mail").addEventListener("click", async (ev) => {
  const btn = ev.currentTarget;
  try {
    await navigator.clipboard.writeText(mailFor());
    btn.textContent = L(T.contact.copied);
  } catch {
    const s = getSelection(),
      r = document.createRange();
    r.selectNodeContents($("#mail-link"));
    s.removeAllRanges();
    s.addRange(r);
  }
  setTimeout(() => (btn.textContent = L(T.contact.copy)), 1800);
});
$("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["#f-name", "#f-email", "#f-msg"].map((s) => $(s));
  let ok = true;
  for (const f of fields) {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
    f.setAttribute("aria-invalid", String(bad));
    if (bad && ok) {
      f.focus();
      ok = false;
    }
  }
  if (!ok) return;
  const [n, em, m] = fields.map((f) => f.value.trim());
  const subject = encodeURIComponent(`${L(T.contact[mode].subject)} ${n}`);
  const body = encodeURIComponent(`${m}\n\n— ${n} (${em})`);
  location.href = `mailto:${mailFor()}?subject=${subject}&body=${body}`;
  $("#form-note").textContent = L(T.contact.sent);
});

render();
kpiObs.observe($("#yt-kpis"));
loadYouTube();

/* WebMCP: the page's own actions, offered to an in-browser agent */
registerWebMcp({
  setMode: (m) => setMode(m, { scroll: true }),
  setLang,
  getState: () => ({ mode, lang }),
  draftMessage({ name, email, message }) {
    $("#f-name").value = name || "";
    $("#f-email").value = email || "";
    $("#f-msg").value = message || "";
    $("#contact").scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    $("#f-msg").focus({ preventScroll: true });
    return mailFor();
  },
});

/* three.js hero */
try {
  hero = initHero({ canvas: $("#hero-canvas"), card: $(".portrait-card"), images: $$(".portrait, .mascot"), mode, reduced });
} catch (err) {
  for (const i of $$(".portrait, .mascot")) i.classList.add("in");
  console.warn(err);
}
