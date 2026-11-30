/**
 * Semua isi halaman ada di sini — ubah teks tanpa menyentuh kode lain.
 * Setiap teks punya versi { id, en }. Bahasa default: English.
 *
 * Dua mode: "builder" (Product Builder) dan "creator" (Content Creator).
 * DRAFT = true menampilkan pita kecil "draf". Sekarang false.
 */
export const DRAFT = false;

export const PROFILE = {
  name: "Assami Muzaki",
  title: "S.Kom",
  email: "halo@assamimuzaki.work",
  businessEmail: "assamimuzaki.business@gmail.com",
  instagram: "https://www.instagram.com/assamimuzaki",
  linkedin: "https://www.linkedin.com/in/assami-muzaki-1b2003191",
  youtube: "https://www.youtube.com/@assamimuzaki",
  youtubeChannelId: "UCmG5rOJOB-wdf7WBeoEMyLg",
  gateraWeb: "https://gatera.id",
  gateraIg: "https://www.instagram.com/gatera.app",
  domain: "assamimuzaki.work",
  codingSince: 2021,
};

export const MODES = ["builder", "creator"];

export const T = {
  seo: {
    builder: {
      title: "Assami Muzaki | Product Builder & Gaming Content Creator",
      desc: {
        id: "Assami Muzaki, S.Kom: product builder di balik Gatera, sistem kerja untuk wedding organizer, dan YouTuber gaming dengan 14 rb+ subscriber. Proyek dan media kit.",
        en: "Assami Muzaki, S.Kom: product builder behind Gatera, an OS for wedding organizers, and a gaming YouTuber with 14K+ subscribers. Projects and media kit.",
      },
    },
    creator: {
      title: "Assami Muzaki | Gaming Content Creator & Media Kit",
      desc: {
        id: "Channel YouTube gaming berbahasa Indonesia dengan 14 rb+ subscriber dan 3,3 jt tayangan. Data audiens, seri unggulan, dan rate card untuk brand.",
        en: "An Indonesian gaming YouTube channel with 14K+ subscribers and 3.3M views. Audience data, top series and a rate card for brands.",
      },
    },
  },
  ui: {
    switchLabel: { id: "Lihat Assami sebagai", en: "See Assami as" },
    modes: {
      builder: {
        name: "Product Builder",
        short: "Builder",
        hint: { id: "Aplikasi & produk", en: "Apps & products" },
      },
      creator: {
        name: "Content Creator",
        short: "Creator",
        hint: { id: "YouTube & gaming", en: "YouTube & gaming" },
      },
    },
    switched: {
      builder: { id: "Mode Product Builder", en: "Product Builder mode" },
      creator: { id: "Mode Content Creator", en: "Content Creator mode" },
    },
    cta: { id: "Ajak ngobrol", en: "Let's talk" },
  },
  nav: {
    builder: [
      { href: "#b-about", t: { id: "Tentang", en: "About" } },
      { href: "#b-gatera", t: { id: "Gatera", en: "Gatera" } },
      { href: "#b-process", t: { id: "Cara kerja", en: "Process" } },
      { href: "#contact", t: { id: "Kontak", en: "Contact" } },
    ],
    creator: [
      { href: "#c-channel", t: { id: "Channel", en: "Channel" } },
      { href: "#c-videos", t: { id: "Video", en: "Videos" } },
      { href: "#c-formats", t: { id: "Format", en: "Formats" } },
      { href: "#c-kit", t: { id: "Media kit", en: "Media kit" } },
      { href: "#contact", t: { id: "Kolaborasi", en: "Collab" } },
    ],
  },
  hero: {
    builder: {
      status: { id: "Terbuka untuk proyek produk", en: "Open to product projects" },
      role: "Product Builder",
      lead: {
        id: "Saya mengubah masalah nyata menjadi aplikasi yang dipakai setiap hari. Gatera, platform untuk wedding organizer, saya rancang, tulis kodenya, dan rilis sendiri: web dan Android, dari ide sampai di tangan pengguna.",
        en: "I turn real problems into apps people use every day. I designed, coded and shipped Gatera, a platform for wedding organizers, on my own: web and Android, from idea to the people using it.",
      },
      cta1: { id: "Lihat Gatera", en: "See Gatera" },
      cta2: { id: "Diskusikan produk", en: "Talk about a product" },
      stats: [
        { n: "4", id: "aplikasi, satu rilis", en: "apps, one release" },
        { n: "100+", id: "spesifikasi produk tertulis", en: "written product specs" },
        { n: "1", id: "orang, ide sampai rilis", en: "person, idea to launch" },
      ],
      tag: { k: "Founder, Gatera", v: { id: "Desain · kode · rilis", en: "Design · code · ship" } },
    },
    creator: {
      status: { id: "Terbuka untuk kolaborasi brand", en: "Open to brand collabs" },
      role: "Content Creator",
      lead: {
        id: "Saya membuat video gaming berbahasa Indonesia dengan maskot unicorn yang selalu kebingungan. Tantangan absurd, gacha, dan strategi, dalam video panjang yang ditonton sampai habis oleh 14 ribu subscriber.",
        en: "I make Indonesian-language gaming videos fronted by a permanently confused unicorn. Absurd challenges, gacha and strategy, in long videos that 14 thousand subscribers watch to the end.",
      },
      cta1: { id: "Tonton di YouTube", en: "Watch on YouTube" },
      cta2: { id: "Ajak kolaborasi", en: "Pitch a collab" },
      stats: [
        { n: "14K+", id: "subscriber", en: "subscribers" },
        { n: "3,3M", id: "total tayangan", en: "lifetime views" },
        { n: "20:34", id: "rata-rata durasi tonton", en: "average view duration" },
      ],
      tag: { k: "@AssamiMuzaki", v: { id: "Di YouTube sejak 2016", en: "On YouTube since 2016" } },
    },
  },
  builder: {
    about: {
      eyebrow: { id: "Tentang saya", en: "About me" },
      title: {
        id: "Saya lebih suka membuat sesuatu sendiri daripada menunggu orang lain membuatnya.",
        en: "I'd rather build the thing myself than wait for someone else to.",
      },
      body: [
        {
          id: "Saya Assami, lulusan S.Kom Teknik Informatika yang menghabiskan hari di dua tempat: membangun produk digital, dan membuat video di YouTube. Keduanya berangkat dari pertanyaan yang sama: apa yang sebenarnya dibutuhkan orang di depan layar?",
          en: "I'm Assami, an Informatics graduate (S.Kom) who spends his days in two places: building digital products and making videos on YouTube. Both start from the same question: what does the person in front of the screen actually need?",
        },
        {
          id: "Saya membangun produk dari ujung ke ujung: duduk dengan pengguna, menulis spesifikasi, merancang layarnya, menulis kodenya, dan merilisnya. Satu kepala memegang semuanya, jadi tidak ada yang hilang di antara desain dan kode.",
          en: "I build products end to end: sitting with users, writing the spec, designing the screens, writing the code and shipping it. One head holds all of it, so nothing gets lost between design and code.",
        },
        {
          id: "Karya utama saya adalah Gatera, sistem kerja untuk wedding organizer yang lahir dari lebih dari 100 spesifikasi tertulis. Dari YouTube saya belajar merebut perhatian di detik pertama, dan pelajaran itu saya bawa ke setiap layar yang saya rancang.",
          en: "My main work is Gatera, an operating system for wedding organizers shaped by more than 100 written specs. YouTube taught me to earn attention in the first second, and I bring that lesson to every screen I design.",
        },
      ],
      pillars: [
        {
          k: { id: "Desain", en: "Design" },
          v: {
            id: "Alur, layar, dan kata-kata, ditulis untuk orang yang memakainya.",
            en: "Flows, screens and words, written for the people using them.",
          },
        },
        {
          k: { id: "Kode", en: "Code" },
          v: {
            id: "Frontend, backend, database, dan aplikasi Android, satu basis kode.",
            en: "Frontend, backend, database and an Android app, one codebase.",
          },
        },
        {
          k: { id: "Rilis", en: "Ship" },
          v: {
            id: "Deploy sendiri, ukur, dan perbaiki dari apa yang dipakai.",
            en: "Deployed myself, measured, and improved from what gets used.",
          },
        },
      ],
    },
    process: {
      eyebrow: { id: "Cara kerja", en: "Process" },
      title: { id: "Dari obrolan dengan pengguna sampai rilis.", en: "From a conversation with users to a release." },
      steps: [
        {
          k: { id: "Dengar masalahnya", en: "Hear the problem" },
          v: {
            id: "Duduk dengan wedding organizer, lihat spreadsheet dan grup WhatsApp mereka, catat di mana pekerjaan macet.",
            en: "Sit with wedding organizers, look at their spreadsheets and WhatsApp groups, and note where the work gets stuck.",
          },
        },
        {
          k: { id: "Tulis spesifikasinya", en: "Write the spec" },
          v: {
            id: "Setiap fitur dimulai dari dokumen: masalah, keputusan, dan apa yang sengaja tidak dibuat. Gatera punya lebih dari 100.",
            en: "Every feature starts as a document: the problem, the decisions and what is deliberately left out. Gatera has more than 100.",
          },
        },
        {
          k: { id: "Rancang & bangun", en: "Design & build" },
          v: {
            id: "Layar, API, dan database dibangun bersama, jadi aturan yang dijanjikan desain benar-benar ditegakkan server.",
            en: "Screens, API and database are built together, so every rule the design promises is enforced by the server.",
          },
        },
        {
          k: { id: "Rilis & ukur", en: "Ship & measure" },
          v: {
            id: "Rilis kecil, sering, ke web dan Android sekaligus, lalu perbaiki dari cara orang benar-benar memakainya.",
            en: "Small, frequent releases to web and Android at once, then improve from how people actually use it.",
          },
        },
      ],
    },
    toolkit: {
      eyebrow: { id: "Perkakas", en: "Toolkit" },
      title: { id: "Yang saya pakai untuk membangun.", en: "What I build with." },
      groups: [
        { k: { id: "Frontend", en: "Frontend" }, items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Three.js"] },
        { k: { id: "Backend", en: "Backend" }, items: ["Node.js", "Express", "Sequelize", "PostgreSQL", "Redis"] },
        { k: { id: "Mobile & rilis", en: "Mobile & shipping" }, items: ["Capacitor", "Android", "Docker", "Caddy", "GitHub Actions"] },
        { k: { id: "Lainnya", en: "Also" }, items: ["Go", "Godot", "Machine learning"] },
      ],
    },
  },
  swap: {
    builder: {
      k: { id: "Sisi lain", en: "The other side" },
      t: { id: "Di luar kode, saya bercerita lewat game.", en: "Away from code, I tell stories through games." },
      d: { id: "14 ribu subscriber, satu unicorn yang kebingungan.", en: "14 thousand subscribers, one confused unicorn." },
      cta: { id: "Masuk mode Content Creator", en: "Switch to Content Creator" },
    },
    creator: {
      k: { id: "Sisi lain", en: "The other side" },
      t: { id: "Di luar kamera, saya membangun aplikasi.", en: "Off camera, I build apps." },
      d: {
        id: "Gatera, platform untuk wedding organizer, dari ide sampai rilis.",
        en: "Gatera, a platform for wedding organizers, from idea to launch.",
      },
      cta: { id: "Masuk mode Product Builder", en: "Switch to Product Builder" },
    },
  },
  projects: {
    eyebrow: { id: "Karya utama", en: "Main work" },
    title: {
      id: "Gatera, sistem kerja untuk wedding organizer.",
      en: "Gatera, the operating system for wedding organizers.",
    },
    featured: {
      name: "Gatera",
      org: "Gatera Indonesia",
      tag: { id: "Produk yang saya bangun · Founder", en: "The product I build · Founder" },
      desc: {
        id: "Satu tempat untuk seluruh pekerjaan wedding organizer: penawaran, invoice, MoU, anggaran vendor, run of show, denah kursi, daftar tamu, portal pasangan, sampai mode lapangan di hari H. Dirilis sebagai web dan aplikasi Android.",
        en: "One place for everything a wedding organizer does: quotations, invoices, MoUs, vendor budgets, run of show, seating plans, guest lists, a couple portal and an on-the-day field mode. Shipped on the web and as an Android app.",
      },
      stack: ["Express", "Sequelize", "PostgreSQL", "Redis", "Next.js", "Capacitor", "Tailwind"],
      facts: [
        { n: "4", id: "aplikasi, satu rilis", en: "apps, one release" },
        { n: "Web + Android", id: "satu basis kode", en: "one codebase" },
      ],
      web: { id: "Kunjungi gatera.id", en: "Visit gatera.id" },
      ig: { id: "@gatera.app di Instagram", en: "@gatera.app on Instagram" },
    },
    flow: {
      t: { id: "Satu alur, dari pesan pertama sampai pembayaran terakhir.", en: "One flow, from the first message to the last payment." },
      d: {
        id: "Gatera mengikuti urutan kerja wedding organizer yang sebenarnya. Data yang diketik di satu tahap terbawa ke tahap berikutnya, jadi tidak ada yang diketik dua kali.",
        en: "Gatera follows the order a wedding organizer actually works in. What is typed at one stage carries into the next, so nothing is typed twice.",
      },
      stages: [
        {
          k: { id: "Prospek", en: "Leads" },
          v: {
            id: "Pipeline kanban, jadwal tindak lanjut, dan deteksi calon klien ganda.",
            en: "A kanban pipeline, scheduled follow-ups and duplicate-lead detection.",
          },
        },
        {
          k: { id: "Penawaran", en: "Quotation" },
          v: {
            id: "Paket berkomponen, kandidat vendor, diskon berjenjang, revisi berversi, dan klien setuju lewat tautan.",
            en: "Component packages, vendor candidates, tiered discounts, versioned revisions and client approval by link.",
          },
        },
        {
          k: { id: "Kesepakatan", en: "Agreement" },
          v: {
            id: "MoU terisi otomatis dari template sendiri, siap diekspor ke PDF dan Word.",
            en: "An MoU filled in from the WO's own template, exported to PDF and Word.",
          },
        },
        {
          k: { id: "Event", en: "Event" },
          v: {
            id: "Lead jadi event dalam satu klik, dengan termin dan DP yang ikut terbawa.",
            en: "A lead becomes an event in one click, payment terms and deposit included.",
          },
        },
        {
          k: { id: "Eksekusi", en: "Execution" },
          v: {
            id: "Tugas tim, kru, rundown, daftar tamu, RSVP, denah kursi, lalu meja check-in di hari H.",
            en: "Team tasks, crew, run of show, guest list, RSVP, seating, then the check-in desk on the day.",
          },
        },
        {
          k: { id: "Keuangan", en: "Money" },
          v: {
            id: "Termin klien dan vendor, PO yang masuk anggaran otomatis, bukti bayar, dan laporan margin.",
            en: "Client and vendor installments, POs that feed the budget, payment proof and margin reports.",
          },
        },
      ],
      edge: [
        {
          k: { id: "Angka yang sepakat", en: "Numbers that agree" },
          v: {
            id: "Harga di penawaran, anggaran, dan tagihan klien adalah angka yang sama, bukan salinan.",
            en: "The price on the quote, the budget and the client's bill is one number, not three copies.",
          },
        },
        {
          k: { id: "Persetujuan yang cerdas", en: "Smart approvals" },
          v: {
            id: "Biaya di atas batas menunggu Owner atau Finance; yang sudah disetujui klien lewat otomatis.",
            en: "Costs over the limit wait for the owner or finance; what the client already agreed to goes through.",
          },
        },
        {
          k: { id: "Akses per peran", en: "Role-aware access" },
          v: {
            id: "Owner, koordinator, finance, dan kru melihat yang mereka butuhkan, diatur per peran dan per orang.",
            en: "Owners, coordinators, finance and crew see what they need, set per role and per person.",
          },
        },
        {
          k: { id: "Portal pasangan", en: "Couple portal" },
          v: {
            id: "Pasangan melihat rundown, tagihan, dan persetujuan dari satu tautan, tanpa harus bertanya lewat WhatsApp.",
            en: "Couples see their rundown, bill and approvals from one link, without asking over WhatsApp.",
          },
        },
      ],
    },
  },
  more: {
    eyebrow: { id: "Proyek lain", en: "Other projects" },
    title: { id: "Di samping Gatera.", en: "Beside Gatera." },
    lead: {
      id: "Sebuah game, alat pembuat game, ERP, dan platform komik. Ringkas di sini, detailnya bisa dibuka.",
      en: "A game, a game-making tool, an ERP and a comic platform. Short here, with details one click away.",
    },
    more: { id: "Detail", en: "Details" },
    items: [
      {
        name: "Gnome, Line & Sinker",
        kind: { id: "Game · Lav Studio", en: "Game · Lav Studio" },
        pitch: {
          id: "Game memancing santai yang dimainkan langsung di browser, dengan upgrade, bos, dan laut yang makin dalam makin aneh.",
          en: "A chill fishing game that plays right in the browser, with upgrades, bosses and a sea that gets stranger the deeper you go.",
        },
        facts: [
          { n: "79", id: "spesies ikan", en: "fish species" },
          { n: "47", id: "node skill tree", en: "skill tree nodes" },
          { n: "60", id: "achievement", en: "achievements" },
        ],
        detail: [
          {
            id: "Saya mengerjakan semuanya: desain game, keseimbangan angka yang diuji dengan simulasi bot, musik lo-fi yang dibuat oleh kode, dan rilis tanpa build step yang tetap jalan offline.",
            en: "I made all of it: the game design, a number balance tested by a simulation bot, lo-fi music generated in code, and a no-build release that still plays offline.",
          },
        ],
        stack: ["JavaScript", "Canvas", "Web Audio", "Cloudflare Workers", "D1"],
        links: [{ t: { id: "Main di browser", en: "Play in the browser" }, u: "https://gnome.assamimuzaki.work" }],
      },
      {
        name: "Melon Editor",
        kind: { id: "Alat pembuat game · Melon Gaming", en: "Game-making tool · Melon Gaming" },
        pitch: {
          id: "Editor game tanpa koding di browser, dibangun di atas engine open-source melonJS. Saya membangun editornya.",
          en: "A no-code game editor in the browser, built on the open-source melonJS engine. I built the editor.",
        },
        facts: [
          { n: "10K+", id: "kreator", en: "creators" },
          { n: "2K+", id: "game dibuat", en: "games made" },
        ],
        detail: [
          {
            id: "Susun level dengan drag-and-drop, atur logika dengan blok visual, tambahkan efek dan shader, lalu ekspor ke Web, Android, dan PC.",
            en: "Drag-and-drop levels, logic in visual blocks, effects and shaders, then export to Web, Android and PC.",
          },
        ],
        stack: ["melonJS", "JavaScript", "Blockly", "WebGL"],
        links: [
          { t: { id: "Buka editor", en: "Open the editor" }, u: "https://editor.melongaming.com/" },
          { t: { id: "melonJS", en: "melonJS" }, u: "https://melonjs.org/" },
          { t: { id: "GitHub", en: "GitHub" }, u: "https://github.com/melonjs" },
        ],
      },
      {
        name: "Nova",
        kind: { id: "ERP · HashMicro", en: "ERP · HashMicro" },
        pitch: {
          id: "Nova adalah aplikasi ERP milik HashMicro, perusahaan software ERP dari Singapura. Saya ikut mengembangkannya bersama tim HashMicro.",
          en: "Nova is the ERP app of HashMicro, an ERP software company from Singapore. I worked on it with the HashMicro team.",
        },
        facts: [
          { n: "3.000+", en_n: "3,000+", id: "perusahaan", en: "companies" },
          { n: "300 rb+", en_n: "300K+", id: "pengguna harian", en: "daily users" },
        ],
        detail: [
          {
            id: "HashMicro berdiri pada 2015 di Singapura, dengan kantor di Indonesia, Malaysia, Filipina, dan Australia. Perusahaan di Asia Pasifik memakainya untuk menjalankan penjualan, stok, akuntansi, pembelian, produksi, CRM, sampai SDM dalam satu sistem.",
            en: "HashMicro was founded in 2015 in Singapore and has offices in Indonesia, Malaysia, the Philippines and Australia. Companies across Asia-Pacific run sales, inventory, accounting, procurement, manufacturing, CRM and HR on it in one system.",
          },
          {
            id: "Nova adalah wajah baru ERP itu, yang dibuka dari browser. Di sini saya belajar membangun untuk bisnis, di mana satu angka yang salah berarti laporan yang salah.",
            en: "Nova is that ERP's new face, opened in the browser. It taught me to build for businesses, where one wrong number means a wrong report.",
          },
        ],
        stack: ["ERP", "Web app", "B2B"],
        links: [
          { t: { id: "HashMicro", en: "HashMicro" }, u: "https://www.hashmicro.com/" },
          { t: { id: "Nova", en: "Nova" }, u: "https://nova.hashmicro.com/login" },
        ],
      },
      {
        name: { id: "Platform baca komik", en: "Comic reading platform" },
        kind: { id: "Uji arsitektur · Proyek sendiri", en: "Architecture testbed · Own project" },
        pitch: {
          id: "Platform baca komik yang saya bangun sendiri sebagai tempat uji arsitektur: seberapa jauh satu server kecil bisa melayani trafik nyata.",
          en: "A comic reading platform I built on my own as an architecture testbed: how far one small server can go under real traffic.",
        },
        facts: [
          { n: "300 rb+", en_n: "300K+", id: "pengguna unik dalam 2 bulan", en: "unique users in 2 months" },
          { n: "1 jt+", en_n: "1M+", id: "page view per bulan", en: "monthly page views" },
        ],
        detail: [
          {
            id: "Semuanya berjalan di satu VPS dengan resource yang sangat minim: frontend Next.js, API Go, landing page statis, dan PostgreSQL dalam satu Docker Compose. Halaman di-cache dengan revalidate berkala, gambar disimpan di object storage, dan pekerjaan berat masuk antrean, jadi server tetap ringan meski trafik naik.",
            en: "All of it runs on one VPS with very minimal resources: a Next.js frontend, a Go API, a static landing page and PostgreSQL in one Docker Compose. Pages are cached with periodic revalidation, images live in object storage and heavy work goes through a queue, so the server stays light as traffic grows.",
          },
          {
            id: "Infrastrukturnya juga bagian dari eksperimen: hosting offshore di Rumania, serta domain dan registrar yang dipilih agar sulit kena takedown, supaya layanan tetap hidup tanpa bergantung pada satu penyedia.",
            en: "The infrastructure is part of the experiment too: offshore hosting in Romania, and a domain and registrar picked to be hard to take down, so the service stays up without depending on one provider.",
          },
          {
            id: "Pertumbuhannya organik. Pada Juni 2025 ada 100+ pengguna mingguan dan 50+ judul. Pada Januari 2026 angkanya 300 rb+ pengguna unik dalam dua bulan dan 1 jt+ page view per bulan, tercatat di Google Analytics, di server yang sama.",
            en: "The growth was organic. In June 2025 it had 100+ weekly users and 50+ titles. By January 2026 it had 300K+ unique users over two months and 1M+ page views a month, tracked in Google Analytics, on the same server.",
          },
          {
            id: "Fiturnya: pembaca yang nyaman di ponsel, jelajah per genre, bookmark dan riwayat baca, login Google, komentar, CMS admin, blog untuk SEO, sitemap otomatis, dan pipeline berbasis antrean yang mengisi katalog sendiri.",
            en: "Features: a phone-friendly reader, browsing by genre, bookmarks and reading history, Google sign-in, comments, an admin CMS, an SEO blog, generated sitemaps and a queue-based pipeline that fills the catalogue on its own.",
          },
        ],
        stack: ["Next.js", "Go", "Gin", "PostgreSQL", "Redis", "BullMQ", "Puppeteer", "S3", "Docker Compose"],
        links: [],
      },
    ],
  },

  skills: [
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express",
    "Sequelize",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "Next.js",
    "React",
    "Angular",
    "Tailwind CSS",
    "Capacitor",
    "Three.js",
    "Go",
    "Godot",
    "Docker",
    "Vercel",
  ],
  creator: {
    eyebrow: { id: "Konten kreator", en: "Content creator" },
    title: { id: "14 ribu orang menonton saya bermain game.", en: "14 thousand people watch me play games." },
    lead: {
      id: "Saya membuat video gaming berbahasa Indonesia dengan maskot unicorn yang kebingungan. Dari ide, rekaman, sampai thumbnail, semuanya saya kerjakan sendiri. Hasilnya channel yang tumbuh dari nol menjadi belasan ribu subscriber, dan pelajaran yang sama yang saya bawa ke produk: rebut perhatian di detik pertama, lalu beri alasan untuk bertahan.",
      en: "I make Indonesian-language gaming videos fronted by a permanently confused unicorn. Idea, recording, edit and thumbnail are all mine. The result is a channel that grew from zero to fourteen thousand subscribers, and the same lesson I bring to product: earn attention in the first second, then give people a reason to stay.",
    },
    channel: "Assami Muzaki",
    handle: "@AssamiMuzaki",
    since: { id: "Di YouTube sejak 2016", en: "On YouTube since 2016" },
    subscribe: { id: "Subscribe", en: "Subscribe" },
    open: { id: "Buka channel", en: "Open channel" },
    play: { id: "Tonton di YouTube", en: "Watch on YouTube" },
    playNote: { id: "Membuka channel di YouTube.", en: "Opens the channel on YouTube." },
    asOf: {
      id: "Data YouTube Studio · 28 hari terakhir per 28 Nov 2026",
      en: "YouTube Studio data · last 28 days as of 28 Nov 2026",
    },
    kpis: [
      {
        v: 14352,
        fmt: "full",
        k: { id: "subscriber", en: "subscribers" },
        d: { id: "+424 dalam 28 hari", en: "+424 in 28 days" },
      },
      {
        v: 345000,
        fmt: "compact",
        k: { id: "penayangan", en: "views" },
        d: { id: "28 hari terakhir", en: "last 28 days" },
      },
      {
        v: 72710,
        fmt: "compact",
        k: { id: "jam ditonton", en: "hours watched" },
        d: { id: "28 hari terakhir", en: "last 28 days" },
      },
      {
        v: 27041,
        fmt: "compact",
        k: { id: "penonton unik per bulan", en: "unique monthly viewers" },
        d: { id: "audiens bulanan", en: "monthly audience" },
      },
    ],
    who: {
      t: { id: "Siapa yang menonton", en: "Who's watching" },
      big: [
        { v: "96%", en_v: "96%", k: { id: "dari Indonesia", en: "in Indonesia" } },
        { v: "95,5%", en_v: "95.5%", k: { id: "laki-laki", en: "male" } },
      ],
      ageT: { id: "Usia penonton", en: "Viewer age" },
      ages: [
        ["13–17", 3.7],
        ["18–24", 27.8],
        ["25–34", 57.6],
        ["35–44", 7.6],
        ["45+", 3.3],
      ],
    },
    how: {
      t: { id: "Cara mereka menonton", en: "How they watch" },
      devices: [
        { k: { id: "Ponsel", en: "Phone" }, v: 73.7 },
        { k: { id: "TV", en: "TV" }, v: 11.5 },
        { k: { id: "Komputer", en: "Computer" }, v: 10.3 },
        { k: { id: "Tablet", en: "Tablet" }, v: 4.5 },
      ],
      peakT: { id: "Jam paling ramai", en: "Busiest hours" },
      peak: { id: "18.00 – 00.00 WIB, setiap hari", en: "6 pm – midnight WIB, every day" },
      peakHours: [18, 19, 20, 21, 22, 23],
    },
    loyal: {
      t: { id: "Kenapa mereka kembali", en: "Why they come back" },
      mix: [
        { k: { id: "Rutin", en: "Regular" }, v: 32.5 },
        { k: { id: "Sesekali", en: "Casual" }, v: 51 },
        { k: { id: "Baru", en: "New" }, v: 16.5 },
      ],
      mixNote: {
        id: "83,5% penonton bulanan adalah penonton yang kembali.",
        en: "83.5% of monthly viewers are returning viewers.",
      },
      facts: [
        { v: "7%", en_v: "7%", k: { id: "CTR thumbnail, 28 hari", en: "thumbnail CTR, 28 days" } },
        { v: "20:34", k: { id: "rata-rata durasi tonton, 28 hari", en: "average view duration, 28 days" } },
        { v: "50,1%", en_v: "50.1%", k: { id: "jam tonton dari subscriber", en: "watch time from subscribers" } },
      ],
    },
    popular: {
      t: { id: "Paling ditonton sepanjang masa", en: "Most watched of all time" },
      items: [
        {
          title: "Aku GACHA PAHLAWAN dan Jadi JENDRAL TERK…",
          views: 113000,
          likes: "2K",
          comments: 165,
          dur: "58:57",
          thumb: "assets/yt-v1.webp",
          q: "Aku GACHA PAHLAWAN dan Jadi JENDRAL",
        },
        {
          title: "Aku Memancing 1.000.000.000 Ikan HANY…",
          views: 85000,
          likes: "566",
          comments: 93,
          dur: "1:56:47",
          thumb: "assets/yt-v2.webp",
          q: "Aku Memancing 1.000.000.000 Ikan",
        },
        {
          title: "Aku GACHA PASUKAN ORC, Untuk Lawan 1.000.…",
          views: 55000,
          likes: "1K",
          comments: 127,
          dur: "1:38:47",
          thumb: "assets/yt-v3.webp",
          q: "Aku GACHA PASUKAN ORC",
        },
        {
          title: "Aku MENCARI JARUM, di Tumpukan 4 JUTA JER…",
          views: 52000,
          likes: "404",
          comments: 78,
          dur: "1:37:39",
          thumb: "assets/yt-v4.webp",
          q: "Aku MENCARI JARUM di Tumpukan",
        },
        {
          title: "Aku GACHA KARTU Sampai Dapet LEGENDAR…",
          views: 43000,
          likes: "385",
          comments: 46,
          dur: "1:26:54",
          thumb: "assets/yt-v5.webp",
          q: "Aku GACHA KARTU Sampai Dapet",
        },
      ],
      views: { id: "tayangan", en: "views" },
      all: { id: "Lihat semua video", en: "See all videos" },
    },
    formats: {
      eyebrow: { id: "Format", en: "Formats" },
      title: { id: "Tiga hal yang membuat orang menonton sampai habis.", en: "Three things that keep people watching to the end." },
      items: [
        {
          k: { id: "Tantangan absurd", en: "Absurd challenges" },
          v: {
            id: "Memancing satu miliar ikan, mencari jarum di empat juta jerami. Premis satu kalimat yang langsung bikin penasaran.",
            en: "Catching a billion fish, finding a needle in four million haystacks. A one-line premise you have to click.",
          },
          n: { id: "85 rb tayangan", en: "85K views" },
        },
        {
          k: { id: "Gacha & strategi", en: "Gacha & strategy" },
          v: {
            id: "Pahlawan, pasukan orc, kartu legendaris: progres yang bisa diikuti dari nol sampai menang.",
            en: "Heroes, orc armies, legendary cards: progress you can follow from zero to victory.",
          },
          n: { id: "113 rb tayangan", en: "113K views" },
        },
        {
          k: { id: "Video panjang", en: "Long-form" },
          v: {
            id: "Satu sampai dua jam per video, dan penonton tetap bertahan rata-rata 20 menit lebih.",
            en: "One to two hours per video, and viewers still stay for more than 20 minutes on average.",
          },
          n: { id: "72,7 rb jam / 28 hari", en: "72.7K hours / 28 days" },
        },
      ],
    },
    offers: {
      t: { id: "Bentuk kolaborasi", en: "Ways to work together" },
      items: [
        {
          k: { id: "Integrasi brand", en: "Brand integration" },
          v: { id: "Segmen di dalam video, dibawakan dengan gaya channel.", en: "A segment inside the video, in the channel's own voice." },
        },
        {
          k: { id: "Review game", en: "Game review" },
          v: { id: "Satu video penuh memainkan game Anda.", en: "A full video playing your game." },
        },
        {
          k: { id: "Seri kolaborasi", en: "Collab series" },
          v: { id: "Beberapa episode untuk peluncuran atau event.", en: "Several episodes for a launch or an event." },
        },
      ],
    },
    kit: {
      eyebrow: { id: "Media kit", en: "Media kit" },
      title: { id: "Angka yang bisa Anda pegang sebelum brief pertama.", en: "Numbers you can hold before the first brief." },
      lead: {
        id: "Semua angka di halaman ini diambil langsung dari YouTube Studio, bukan perkiraan. Ini yang Anda dapat saat brand Anda masuk ke video saya.",
        en: "Every number on this page comes straight from YouTube Studio, not an estimate. This is what your brand gets inside my videos.",
      },
      life: [
        { n: "3,3 jt", en_n: "3.3M", id: "tayangan sepanjang waktu", en: "lifetime views" },
        { n: "818 rb", en_n: "818K", id: "jam ditonton sepanjang waktu", en: "lifetime hours watched" },
        { n: "2,25 jt", en_n: "2.25M", id: "tayangan thumbnail / 28 hari", en: "thumbnail impressions / 28 days" },
        { n: "51 rb", en_n: "51K", id: "jangkauan unik / 28 hari", en: "unique reach / 28 days" },
      ],
      series: {
        k: { id: "Seri unggulan", en: "Top series" },
        t: "Booster Pack Heroes",
        d: {
          id: "Tiga episode dalam delapan hari, dan ketiganya masuk empat besar video paling ditonton bulan ini. Penonton bertahan rata-rata 30 menit per episode.",
          en: "Three episodes in eight days, and all three made the month's top four. Viewers stayed an average of 30 minutes per episode.",
        },
        stats: [
          { n: "68,6 rb", en_n: "68.6K", id: "tayangan, 3 episode", en: "views, 3 episodes" },
          { n: "30:30", en_n: "30:30", id: "rata-rata durasi tonton", en: "average view duration" },
        ],
      },
      reach: {
        k: { id: "Dari mana penonton datang", en: "Where viewers come from" },
        items: [
          { k: { id: "Beranda YouTube", en: "YouTube home feed" }, v: 67.2 },
          { k: { id: "Video yang disarankan", en: "Suggested videos" }, v: 14.6 },
          { k: { id: "Halaman channel", en: "Channel page" }, v: 9.2 },
          { k: { id: "Lainnya", en: "Other" }, v: 9 },
        ],
        note: {
          id: "Dua pertiga penonton datang dari beranda YouTube: algoritma terus menyodorkan video saya ke penonton baru.",
          en: "Two thirds of viewers arrive from the YouTube home feed: the algorithm keeps putting the videos in front of new people.",
        },
      },
      rate: {
        k: { id: "Rate card", en: "Rate card" },
        from: { id: "Mulai dari", en: "Starting from" },
        price: "Rp 1.000.000",
        per: { id: "per video", en: "per video" },
        cta: { id: "Kirim brief lewat email", en: "Email a brief" },
        note: {
          id: "Harga akhir mengikuti bentuk kolaborasi, durasi segmen, dan jumlah video. Kirim brief Anda, saya balas dengan penawaran.",
          en: "The final price follows the format, segment length and number of videos. Send your brief and I'll reply with a quote.",
        },
        incl: {
          t: { id: "Setiap kolaborasi termasuk", en: "Every collaboration includes" },
          items: [
            { id: "Naskah segmen dikirim untuk disetujui sebelum tayang", en: "The segment script sent for your approval before it goes live" },
            { id: "Link brand di deskripsi dan komentar yang disematkan", en: "Your link in the description and a pinned comment" },
            { id: "Laporan performa dari YouTube Studio setelah 7 dan 28 hari", en: "A YouTube Studio performance report after 7 and 28 days" },
          ],
        },
      },
      first: {
        t: { id: "Jadilah brand partner pertama", en: "Be the first brand partner" },
        d: {
          id: "Channel ini belum pernah membawa sponsor. Brand Anda tidak berbagi panggung dengan sponsor lain, dan penonton yang setia belum jenuh iklan. Untuk sekarang saya fokus penuh di YouTube.",
          en: "This channel has never carried a sponsor. Your brand won't share the stage with anyone else, and a loyal audience that isn't tired of ads yet. For now I'm fully focused on YouTube.",
        },
      },
    },
    collab: {
      t: { id: "Menyasar gamer muda di Indonesia?", en: "Reaching young gamers in Indonesia?" },
      d: {
        id: "85% penonton saya berusia 18–34 tahun, 95% laki-laki, dan 96% dari Indonesia. Saya terbuka untuk integrasi brand, review game, dan kolaborasi konten.",
        en: "85% of my viewers are 18–34, 95% are male and 96% are in Indonesia. I'm open to brand integrations, game reviews and content collaborations.",
      },
      cta: { id: "Ajak kolaborasi", en: "Pitch a collab" },
      subject: { id: "Kolaborasi YouTube", en: "YouTube collaboration" },
    },
  },
  contact: {
    eyebrow: { id: "Kontak", en: "Contact" },
    builder: {
      title: { id: "Punya ide produk? Mari kita wujudkan.", en: "Got a product idea? Let's build it." },
      lead: {
        id: "Ceritakan masalahnya, siapa penggunanya, dan apa yang sudah dicoba. Biasanya saya balas dalam satu hari kerja.",
        en: "Tell me the problem, who has it, and what's been tried. I usually reply within one working day.",
      },
      msg: { id: "Ceritakan ide produknya", en: "Tell me about the product" },
      subject: { id: "Ide produk dari", en: "Product idea from" },
    },
    creator: {
      title: { id: "Mau menjangkau gamer muda Indonesia?", en: "Want to reach young Indonesian gamers?" },
      lead: {
        id: "Integrasi brand, review game, atau kolaborasi konten. Ceritakan produknya dan target penontonnya, nanti saya kirim ide format dan media kit.",
        en: "Brand integrations, game reviews or content collabs. Tell me the product and the audience you want, and I'll send format ideas and the media kit.",
      },
      msg: { id: "Ceritakan kolaborasinya", en: "Tell me about the collab" },
      subject: { id: "Kolaborasi YouTube dari", en: "YouTube collab from" },
    },
    name: { id: "Nama", en: "Name" },
    email: { id: "Email", en: "Email" },
    send: { id: "Kirim lewat email", en: "Send via email" },
    copy: { id: "Salin email", en: "Copy email" },
    copied: { id: "Tersalin", en: "Copied" },
    sent: {
      id: "Aplikasi email Anda dibuka. Jika tidak, kirim ke alamat di samping.",
      en: "Your email app should open. If not, write to the address beside.",
    },
  },
};
