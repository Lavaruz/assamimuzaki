/**
 * Semua isi halaman ada di sini — ubah teks tanpa menyentuh kode lain.
 * Setiap teks punya versi { id, en }. Bahasa default: English.
 *
 * DRAFT = true menampilkan pita kecil "draf". Sekarang false.
 */
export const DRAFT = false;

export const PROFILE = {
  name: "Assami Muzaki",
  title: "S.Kom",
  email: "halo@assamimuzaki.work",
  linkedin: "https://www.linkedin.com/in/assami-muzaki-1b2003191",
  youtube: "https://www.youtube.com/@assamimuzaki",
  youtubeChannelId: "UCmG5rOJOB-wdf7WBeoEMyLg",
  gateraWeb: "https://gatera.id",
  gateraIg: "https://www.instagram.com/gatera.app",
  domain: "assamimuzaki.work",
  codingSince: 2021,
};

export const T = {
  nav: {
    about: { id: "Tentang", en: "About" },
    projects: { id: "Karya", en: "Work" },
    creator: { id: "Konten", en: "Content" },
    contact: { id: "Kontak", en: "Contact" },
    cta: { id: "Ajak ngobrol", en: "Let's talk" },
  },
  hero: {
    status: { id: "Terbuka untuk kolaborasi brand & proyek produk", en: "Open to brand collabs & product projects" },
    role: { id: "Content Creator & Product Builder", en: "Content Creator & Product Builder" },
    lead: {
      id: "Saya membuat video gaming untuk 14 ribu subscriber di YouTube, dan membangun Gatera, aplikasi untuk wedding organizer, dari ide sampai rilis. Dua-duanya soal satu hal: membuat sesuatu yang orang mau tonton, dan pakai, lagi.",
      en: "I make gaming videos for 14 thousand subscribers on YouTube, and I build Gatera, an app for wedding organizers, from idea to release. Both come down to one thing: making something people want to watch, and use, again.",
    },
    cta1: { id: "Lihat karya saya", en: "See my work" },
    cta2: { id: "Tonton di YouTube", en: "Watch on YouTube" },
    scroll: { id: "Gulir", en: "Scroll" },
  },
  stats: [
    { n: "14K+", id: "subscriber YouTube", en: "YouTube subscribers" },
    { n: "345K", id: "tayangan dalam 28 hari", en: "views in 28 days" },
    { n: "4", id: "aplikasi dalam satu produk, Gatera", en: "apps in one product, Gatera" },
  ],
  about: {
    eyebrow: { id: "Tentang saya", en: "About me" },
    title: {
      id: "Saya membuat dua hal: video yang ditonton sampai habis, dan aplikasi yang dipakai tiap hari.",
      en: "I make two things: videos people watch to the end, and apps people use every day.",
    },
    body: [
      {
        id: "Saya Assami. Saya lulus dari pesantren tanpa pernah mengoperasikan komputer, lalu belajar coding 30 menit sehari sampai menyelesaikan S.Kom Teknik Informatika. Sejak itu saya lebih suka membuat sesuatu sendiri daripada menunggu orang lain membuatnya.",
        en: "I'm Assami. I left an Islamic boarding school without ever having used a computer, then coded 30 minutes a day until I finished a degree in Informatics. Since then I'd rather make something myself than wait for someone else to.",
      },
      {
        id: "Di YouTube, saya bercerita lewat game dengan maskot unicorn yang kebingungan, dari ide, rekaman, edit, sampai thumbnail. Di luar kamera, saya membangun Gatera: produk yang saya rancang, tulis kodenya, dan rilis sendiri untuk wedding organizer di Indonesia.",
        en: "On YouTube, I tell stories through games with a permanently confused unicorn, from idea and recording to edit and thumbnail. Off camera, I build Gatera: a product I design, code and ship myself for wedding organizers in Indonesia.",
      },
      {
        id: "Keduanya mengajari hal yang sama dari dua sisi: rebut perhatian di detik pertama, lalu beri orang alasan untuk tetap tinggal.",
        en: "Both teach the same lesson from two sides: earn attention in the first second, then give people a reason to stay.",
      },
    ],
    pillars: [
      {
        k: { id: "Content creator", en: "Content creator" },
        v: {
          id: "Video gaming berbahasa Indonesia, dikerjakan sendiri dari ide sampai thumbnail.",
          en: "Indonesian-language gaming videos, made solo from idea to thumbnail.",
        },
      },
      {
        k: { id: "Product builder", en: "Product builder" },
        v: {
          id: "Dari masalah pengguna ke aplikasi yang rilis: desain, kode, dan peluncuran.",
          en: "From a user's problem to a shipped app: design, code and launch.",
        },
      },
      {
        k: { id: "Satu pelajaran", en: "One lesson" },
        v: {
          id: "Penonton dan pengguna sama-sama pergi kalau tidak ada alasan untuk tinggal.",
          en: "Viewers and users both leave when there's no reason to stay.",
        },
      },
    ],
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
    modules: [
      {
        k: { id: "Penjualan", en: "Sales" },
        v: {
          id: "Leads, paket, penawaran dengan revisi, dan tautan persetujuan untuk klien.",
          en: "Leads, packages, versioned quotations and an approval link for clients.",
        },
      },
      {
        k: { id: "Keuangan", en: "Finance" },
        v: {
          id: "Anggaran vendor, termin, bukti bayar, persetujuan biaya, dan laporan margin.",
          en: "Vendor budgets, installments, payment proof, cost approvals and margin reports.",
        },
      },
      {
        k: { id: "Persiapan", en: "Planning" },
        v: {
          id: "Tugas tim, rundown, denah kursi, daftar tamu, dan RSVP.",
          en: "Team tasks, run of show, seating, guest lists and RSVP.",
        },
      },
      {
        k: { id: "Hari H", en: "On the day" },
        v: {
          id: "Check-in tamu, absensi kru, dan rundown langsung dari ponsel.",
          en: "Guest check-in, crew attendance and a live rundown from a phone.",
        },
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
        v: 14302,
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
        v: 72700,
        fmt: "compact",
        k: { id: "jam ditonton", en: "hours watched" },
        d: { id: "28 hari terakhir", en: "last 28 days" },
      },
      {
        v: 26800,
        fmt: "compact",
        k: { id: "penonton unik per bulan", en: "unique monthly viewers" },
        d: { id: "audiens bulanan", en: "monthly audience" },
      },
    ],
    who: {
      t: { id: "Siapa yang menonton", en: "Who's watching" },
      big: [
        { v: "91,4%", en_v: "91.4%", k: { id: "dari Indonesia", en: "in Indonesia" } },
        { v: "95,5%", en_v: "95.5%", k: { id: "laki-laki", en: "male" } },
      ],
      ageT: { id: "Usia penonton", en: "Viewer age" },
      ages: [
        ["13–17", 3.7],
        ["18–24", 27.9],
        ["25–34", 57.6],
        ["35–44", 7.6],
        ["45+", 3.2],
      ],
    },
    how: {
      t: { id: "Cara mereka menonton", en: "How they watch" },
      devices: [
        { k: { id: "Ponsel", en: "Phone" }, v: 73.6 },
        { k: { id: "TV", en: "TV" }, v: 11.5 },
        { k: { id: "Komputer", en: "Computer" }, v: 10.3 },
        { k: { id: "Tablet", en: "Tablet" }, v: 4.4 },
      ],
      peakT: { id: "Jam paling ramai", en: "Busiest hours" },
      peak: { id: "18.00 – 00.00 WIB, setiap hari", en: "6 pm – midnight WIB, every day" },
      peakHours: [18, 19, 20, 21, 22, 23],
    },
    loyal: {
      t: { id: "Kenapa mereka kembali", en: "Why they come back" },
      mix: [
        { k: { id: "Rutin", en: "Regular" }, v: 32.4 },
        { k: { id: "Sesekali", en: "Casual" }, v: 51.6 },
        { k: { id: "Baru", en: "New" }, v: 15.9 },
      ],
      mixNote: {
        id: "84% penonton bulanan adalah penonton yang kembali.",
        en: "84% of monthly viewers are returning viewers.",
      },
      facts: [
        { v: "10,5%", en_v: "10.5%", k: { id: "CTR thumbnail video terbaru", en: "thumbnail CTR, latest video" } },
        { v: "22:45", k: { id: "rata-rata durasi tonton video terbaru", en: "average view duration, latest video" } },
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
    collab: {
      t: { id: "Menyasar gamer muda di Indonesia?", en: "Reaching young gamers in Indonesia?" },
      d: {
        id: "85% penonton saya berusia 18–34 tahun, 95% laki-laki, dan 91% dari Indonesia. Saya terbuka untuk integrasi brand, review game, dan kolaborasi konten.",
        en: "85% of my viewers are 18–34, 95% are male and 91% are in Indonesia. I'm open to brand integrations, game reviews and content collaborations.",
      },
      cta: { id: "Ajak kolaborasi", en: "Pitch a collab" },
      subject: { id: "Kolaborasi YouTube", en: "YouTube collaboration" },
    },
  },
  contact: {
    eyebrow: { id: "Kontak", en: "Contact" },
    title: {
      id: "Punya ide produk atau kolaborasi? Mari kita wujudkan.",
      en: "Got a product idea or a collab? Let's build it.",
    },
    lead: {
      id: "Ceritakan masalahnya, atau ide kolaborasi konten. Biasanya saya balas dalam satu hari kerja.",
      en: "Tell me the problem, or the content collab you have in mind. I usually reply within one working day.",
    },
    name: { id: "Nama", en: "Name" },
    email: { id: "Email", en: "Email" },
    msg: { id: "Ceritakan proyeknya", en: "Tell me about the project" },
    send: { id: "Kirim lewat email", en: "Send via email" },
    copy: { id: "Salin email", en: "Copy email" },
    copied: { id: "Tersalin", en: "Copied" },
    sent: {
      id: "Aplikasi email Anda dibuka. Jika tidak, kirim ke alamat di samping.",
      en: "Your email app should open. If not, write to the address beside.",
    },
  },
  footer: {
    made: { id: "Dirancang & dibangun dengan Three.js.", en: "Designed & built with Three.js." },
  },
};
