# assamimuzaki.work

Portfolio Assami Muzaki dalam dua mode: **Product Builder** (Gatera, cara kerja, toolkit) dan **Content Creator** (channel YouTube, video terpopuler, format, kolaborasi). Situs statis (HTML + CSS + Three.js lewat CDN), tanpa build step.

## Dua mode

- Pengunjung memilih mode lewat switch di hero atau di navbar. Foto hero berganti: foto Assami untuk Product Builder, maskot unicorn untuk Content Creator, dan tema ikut berganti (terang hijau / gelap merah).
- Mode bisa ditautkan langsung: `https://assamimuzaki.work/?mode=creator` (cocok untuk bio YouTube) dan `?mode=builder` (cocok untuk LinkedIn). Tanpa parameter, mode terakhir pengunjung dipakai, bawaannya Product Builder.
- Bagian khusus mode diberi atribut `data-only="builder|creator"` di `index.html`; semua bagian tetap ada di HTML sehingga mesin pencari membaca keduanya.

## Struktur

| Path | Isi |
|---|---|
| `index.html` | Halaman, sudah berisi HTML hasil render (bahasa Inggris) untuk mesin pencari |
| `js/content.js` | Semua teks, versi Indonesia dan Inggris |
| `js/main.js` | Merender konten, switch mode, ganti bahasa, data YouTube |
| `js/hero.js` | Latar animasi 2D Three.js di hero, berganti warna sesuai mode |
| `data/youtube.json` | Angka channel terbaru, diisi otomatis oleh GitHub Action |
| `scripts/` | `fetch-youtube.mjs` (ambil data YouTube), `prerender.mjs` (bake HTML) |

## Ubah isi

1. Edit `js/content.js`. Email, LinkedIn, YouTube dan tautan Gatera ada di `PROFILE`. Bahasa bawaan: English.
2. Jalankan pra-render supaya HTML untuk crawler ikut berubah:
   ```
   npm i -D playwright && npx playwright install chromium
   python3 -m http.server 8765 &
   node scripts/prerender.mjs
   ```
   Tanpa langkah ini situs tetap benar untuk pengunjung (JavaScript merender ulang), hanya teks yang dibaca Google yang tertinggal.

## Jalankan lokal

```
python3 -m http.server 8080
```

Buka http://localhost:8080 (harus lewat server, karena memakai ES modules).

## Data YouTube otomatis

`.github/workflows/youtube-data.yml` berjalan tiap 6 jam dan menulis `data/youtube.json`. Halaman membacanya saat dibuka; jika file kosong atau gagal, angka di `js/content.js` yang tampil.

Pengaturan sekali saja (Settings → Secrets and variables → Actions):

| Nama | Jenis | Isi |
|---|---|---|
| `YT_API_KEY` | Secret | API key YouTube Data API v3 (Google Cloud) |
| `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN` | Secret, opsional | OAuth untuk YouTube Analytics API (views, jam tonton, subscriber 28 hari) |
| `YT_ENABLED` | Variable | `true` untuk menyalakan workflow |

Tanpa tiga secret OAuth, yang diperbarui hanya subscriber dan video terpopuler. Profil penonton (umur, perangkat, negara) tetap dari cuplikan YouTube Studio.

## SEO

- Meta title/description, Open Graph, Twitter card, `og.jpg` 1200×630
- JSON-LD `WebSite` + `ProfilePage` + `Person` (pekerjaan, pendidikan, akun LinkedIn dan YouTube)
- `sitemap.xml`, `robots.txt`, `site.webmanifest`, `404.html`, canonical
- HTML pra-render, jadi konten terbaca tanpa JavaScript

Setelah domain aktif: daftarkan `assamimuzaki.work` di [Google Search Console](https://search.google.com/search-console) (verifikasi lewat DNS TXT), kirim `https://assamimuzaki.work/sitemap.xml`, lalu "Request indexing" untuk halaman utama. Cek kartu preview di [Rich Results Test](https://search.google.com/test/rich-results) dan [opengraph.xyz](https://www.opengraph.xyz).

## Deploy

**GitHub Pages:** Settings → Pages → Deploy from branch `main`, folder root. `CNAME` sudah berisi domain. Di DNS: 4 record `A` untuk `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, dan `CNAME` `www` → `lavaruz.github.io`. Aktifkan "Enforce HTTPS".

## Agent readiness

- `robots.txt` declares Content Signals: `search=yes, ai-input=yes, ai-train=no`.
- `index.md` (the whole site as Markdown) and `llms.txt` are built by `node scripts/build-agent-files.mjs` and rebuilt by the YouTube data workflow.
- `.well-known/api-catalog` (RFC 9727) and `openapi.json` describe the one data feed, `data/youtube.json`.
- GitHub Pages cannot set headers, so `cloudflare/worker.js` adds the homepage `Link` headers, answers `Accept: text/markdown` with `index.md`, and serves the catalog as `application/linkset+json`. Deploy it with `npx wrangler deploy` from `cloudflare/` (the DNS records must be proxied).
- The Worker also serves **Search for Agents** at `/.well-known/search?q=` (Markdown sections of `index.md`) and a read-only **MCP server** at `/mcp` (Streamable HTTP, no auth: `search_site`, `get_profile`, `get_channel_stats`, `get_contact`), described by `.well-known/mcp/server-card.json`.
- `.well-known/agent-skills/` holds two skills (`portfolio-qa`, `brand-collab-brief`); their `index.json` and the ARD catalog `.well-known/ai-catalog.json` are written by the same build script. robots.txt points at the catalog with `Agentmap:`.
- `js/webmcp.js` registers the page's own actions as WebMCP tools in browsers that support it; the contact form carries the declarative `toolname` attributes.
- DNS-AID (SVCB records under `_agents`, signed with DNSSEC) is configured in Cloudflare DNS, not in this repo. Authentication items (OAuth discovery, protected-resource metadata, auth.md) do not apply: nothing here needs a login.
