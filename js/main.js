import { T, PROFILE, DRAFT } from "./content.js";
import { initHero } from "./hero.js";

const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

let lang = "en";
try {
  lang = localStorage.getItem("lang-v2") || "en";
} catch {}
if (lang !== "id") lang = "en";
const L = (o) => (o == null ? "" : typeof o === "string" ? o : (o[lang] ?? o.en ?? o.id));
const get = (path) => path.split(".").reduce((o, k) => o?.[k], T);

const igIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
const likeIc =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v11H3V10h4Zm0 0 4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 21H7"/></svg>';
const chatIc =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/></svg>';
const arrow =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

function render() {
  document.documentElement.lang = lang;
  document.body.classList.toggle("is-draft", DRAFT);
  for (const el of document.querySelectorAll("[data-t]")) el.textContent = L(get(el.dataset.t));
  for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang));

  $("#hero-stats").innerHTML = T.stats
    .map((s) => `<li><b>${esc(lang === "en" && s.en_n ? s.en_n : s.n)}</b><span>${esc(L(s))}</span></li>`)
    .join("");
  const tick = PROFILE && T.skills.map((s) => `<span>${esc(s)}</span>`).join("");
  $("#ticker").innerHTML = tick + tick;

  $("#about-body").innerHTML = T.about.body.map((p) => `<p>${esc(L(p))}</p>`).join("");
  $("#pillars").innerHTML = T.about.pillars.map((p) => `<li><b>${esc(L(p.k))}</b><p>${esc(L(p.v))}</p></li>`).join("");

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
        <a class="btn" href="${esc(PROFILE.gateraWeb)}" rel="noopener">${esc(L(f.web))} ${arrow}</a>
        <a class="btn btn-ghost" href="${esc(PROFILE.gateraIg)}" rel="noopener">${igIcon}${esc(L(f.ig))}</a>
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

  $("#modules").innerHTML = T.projects.modules
    .map(
      (m, i) => `
    <li class="reveal"><span class="mnum">0${i + 1}</span><h3>${esc(L(m.k))}</h3><p>${esc(L(m.v))}</p></li>`,
    )
    .join("");

  $("#skills").innerHTML = T.skills.map((s) => `<li>${esc(s)}</li>`).join("");
  $("#timeline").innerHTML = T.experience.items
    .map(
      (x) => `
    <li class="reveal"><p class="when">${esc(L(x.when))}</p><h3>${esc(L(x.role))}</h3><p class="org">${esc(L(x.org))}</p>${x.meta ? `<p class="meta">${esc(L(x.meta))}</p>` : ""}
    <ul>${x.points.map((p) => `<li>${esc(L(p))}</li>`).join("")}</ul></li>`,
    )
    .join("");

  const mail = $("#mail-link");
  mail.textContent = PROFILE.email;
  mail.href = `mailto:${PROFILE.email}`;
  const soc = [
    ["LinkedIn", PROFILE.linkedin],
    ["YouTube", PROFILE.youtube],
    ["Instagram · Gatera", PROFILE.gateraIg],
  ];
  $("#socials").innerHTML = soc.map(([n, u]) => `<li><a href="${esc(u)}" rel="noopener">${esc(n)} ${arrow}</a></li>`).join("");
  renderCreator();
  $("#yt-sub").href = `${PROFILE.youtube}?sub_confirmation=1`;
  $("#yt-open").href = PROFILE.youtube;
  $("#yt-player-link").href = PROFILE.youtube;
  $("#year").textContent = new Date().getFullYear();
  observeReveals();
}

const loc = () => (lang === "id" ? "id-ID" : "en-US");
const pct = (v) => `${v.toLocaleString(loc(), { maximumFractionDigits: 1 })}%`;
const numFmt = (v, kind) =>
  kind === "compact" ? new Intl.NumberFormat(loc(), { notation: "compact", maximumFractionDigits: 1 }).format(v) : v.toLocaleString(loc());
const V = (o) => (lang === "en" && o.en_v ? o.en_v : o.v);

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
  $("#yt-collab").innerHTML = `
    <img src="assets/yt-avatar.webp" alt="" width="256" height="256" loading="lazy">
    <h3>${esc(L(k.t))}</h3>
    <p>${esc(L(k.d))}</p>
    <a class="btn btn-light" href="mailto:${esc(PROFILE.email)}?subject=${encodeURIComponent(L(k.subject))}">${esc(L(k.cta))} ${arrow}</a>`;
}

/* live channel data: data/youtube.json is refreshed by a scheduled GitHub Action.
   Missing or malformed → the snapshot in content.js stays on screen. */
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
    set(0, j.subscribers);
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
      c.asOf = {
        id: `Angka channel diperbarui otomatis dari YouTube, terakhir ${d.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" })} WIB · profil penonton dari YouTube Studio, Nov 2026`,
        en: `Channel numbers refresh automatically from YouTube, last ${d.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" })} WIB · audience profile from YouTube Studio, Nov 2026`,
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
const sections = ["about", "projects", "experience", "creator", "contact"].map((id) => document.getElementById(id));
const navObs = new IntersectionObserver(
  (es) => {
    for (const e of es)
      if (e.isIntersecting)
        for (const a of document.querySelectorAll(".links a")) a.classList.toggle("on", a.getAttribute("href") === `#${e.target.id}`);
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
sections.forEach((s) => navObs.observe(s));

for (const b of document.querySelectorAll("[data-lang]"))
  b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try {
      localStorage.setItem("lang-v2", lang);
    } catch {}
    render();
  });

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
  for (const el of document.querySelectorAll(".reveal:not(.in)")) revObs.observe(el);
}

/* contact */
$("#copy-mail").addEventListener("click", async (ev) => {
  const btn = ev.currentTarget;
  try {
    await navigator.clipboard.writeText(PROFILE.email);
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
  const subject = encodeURIComponent(`${lang === "id" ? "Proyek baru dari" : "New project from"} ${n}`);
  const body = encodeURIComponent(`${m}\n\n— ${n} (${em})`);
  location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  $("#form-note").textContent = L(T.contact.sent);
});

render();
kpiObs.observe($("#yt-kpis"));
loadYouTube();

/* three.js scenes */
try {
  initHero({ canvas: $("#hero-canvas"), card: $(".portrait-card"), portrait: $(".portrait"), reduced });
} catch (err) {
  $(".portrait").classList.add("in");
  console.warn(err);
}
