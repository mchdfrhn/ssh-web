import type { Locale } from "./routes";

const id = {
  meta: {
    siteName: "Surupan Software House",
    homeTitle: "Surupan Software House — Sistem & aplikasi bisnis yang dipakai setiap hari",
    homeDescription:
      "Surupan merancang dan membangun sistem internal, dashboard, dan website untuk bisnis dan organisasi yang memandang software sebagai investasi.",
  },
  nav: {
    work: "Karya",
    services: "Layanan",
    process: "Cara Kerja",
    about: "Tentang",
    insights: "Insights",
    start: "Mulai proyek",
    menu: "Menu",
    close: "Tutup",
    language: "Bahasa",
    home: "Beranda Surupan",
  },
  common: {
    viewWork: "Lihat karya",
    allWork: "Semua karya",
    readMore: "Selengkapnya",
    learnMore: "Pelajari layanan",
    next: "Proyek berikutnya",
    stack: "Stack",
    year: "Tahun",
    client: "Klien",
    type: "Jenis",
    duration: "Durasi",
    role: "Peran",
    result: "Hasil",
    problem: "Masalah",
    approach: "Pendekatan",
    built: "Yang kami bangun",
    gallery: "Tampilan sistem",
    relatedWork: "Karya terkait",
    relatedSectors: "Sektor yang sering kami bantu",
    scope: "Ruang lingkup",
    deliverables: "Yang Anda terima",
    faq: "Pertanyaan umum",
    needs: "Kebutuhan yang sering muncul",
    fitServices: "Layanan yang cocok",
    published: "Terbit",
    backToInsights: "Kembali ke insights",
    filterAll: "Semua",
    filterSystem: "Sistem",
    filterWebsite: "Website",
    live: "Kunjungi situs",
  },
  home: {
    tag: "// software house — indonesia",
    heroLines: ["Sistem yang dipakai", "setiap hari, dibangun", "untuk bertahan."],
    heroSub:
      "Kami merancang dan membangun sistem internal, dashboard, dan website untuk bisnis dan organisasi yang memandang software sebagai investasi — dari discovery sampai pendampingan setelah rilis.",
    panelTitle: "sistem yang sedang berjalan",
    panelStatus: "live",
    heroFoot: ["4 karya", "sistem · website · perawatan", "scroll ↓"],
    clientsLabel: "Dipercaya oleh",
    workLabel: "karya pilihan",
    workTitle: "Software yang menggantikan spreadsheet, antrean kertas, dan laporan manual.",
    servicesLabel: "layanan",
    servicesTitle: "Tiga hal yang kami kerjakan, dengan serius.",
    processLabel: "cara kerja",
    processTitle: "Proses yang jelas sejak hari pertama.",
    processLink: "Lihat detail cara kerja",
    insightsLabel: "insights",
    insightsTitle: "Catatan dari lapangan.",
  },
  cta: {
    label: "mulai proyek",
    title: "Punya proses yang masih berjalan di spreadsheet?",
    body: "Ceritakan kebutuhan Anda. Kami balas dengan pertanyaan yang tepat dan langkah berikutnya yang jelas.",
    button: "Diskusikan proyek Anda",
  },
  process: {
    steps: [
      {
        title: "Discovery",
        summary: "Memahami proses, pengguna, dan masalah yang sebenarnya.",
        detail:
          "Kami mewawancarai pengguna, mempelajari alur kerja yang ada, dan menulis ruang lingkup serta prioritas bersama Anda. Hasilnya dokumen kebutuhan yang disepakati sebelum desain dimulai.",
      },
      {
        title: "Desain",
        summary: "Alur dan tampilan diuji sebelum kode ditulis.",
        detail:
          "Kami menyusun alur, wireframe, dan desain antarmuka, lalu memvalidasinya dengan pengguna kunci. Perubahan di tahap ini murah; di tahap kode, mahal.",
      },
      {
        title: "Pengembangan",
        summary: "Dibangun bertahap, bisa Anda lihat setiap minggu.",
        detail:
          "Pengembangan dibagi ke iterasi pendek dengan demo rutin. Anda melihat kemajuan nyata, bukan laporan status, dan bisa mengoreksi arah lebih awal.",
      },
      {
        title: "Peluncuran",
        summary: "Migrasi data, pengujian, dan rilis yang terencana.",
        detail:
          "Kami menyiapkan server, memindahkan data lama, menguji bersama tim Anda, lalu merilis. Pelatihan pengguna dan dokumen handover diserahkan di tahap ini.",
      },
      {
        title: "Pendampingan",
        summary: "Garansi 3 bulan, lalu perawatan bila dibutuhkan.",
        detail:
          "Selama 3 bulan setelah serah terima, bug kami perbaiki tanpa biaya tambahan. Setelahnya, layanan perawatan menjaga sistem tetap aman, terpantau, dan berkembang.",
      },
    ],
    pageTitle: "Cara kerja — Surupan Software House",
    pageDescription:
      "Dari discovery sampai pendampingan: bagaimana Surupan mengerjakan proyek, dokumen yang Anda terima, garansi 3 bulan, dan kepemilikan penuh source code.",
    heading: "Cara kami mengerjakan proyek.",
    intro:
      "Proyek software jarang gagal karena kode. Biasanya gagal karena kebutuhan yang kabur, komunikasi yang putus, atau serah terima yang setengah jalan. Proses kami dirancang untuk menutup ketiga celah itu.",
    receiveTitle: "Yang Anda terima di akhir proyek",
    receive: [
      "Kepemilikan penuh source code dan akses ke seluruh repositori.",
      "Akses lengkap ke server, domain, database, dan layanan pihak ketiga yang dipakai.",
      "Dokumen handover: arsitektur, cara deploy, konfigurasi, dan panduan pengguna.",
      "Pelatihan untuk admin dan pengguna utama.",
    ],
    guaranteeTitle: "Garansi & kerahasiaan",
    guarantee: [
      "Garansi 3 bulan setelah serah terima: bug diperbaiki tanpa biaya tambahan.",
      "Data Anda diperlakukan rahasia; kami bersedia menandatangani NDA sebelum discovery.",
      "Data pribadi di lingkungan pengembangan dan materi presentasi disamarkan.",
    ],
  },
  about: {
    pageTitle: "Tentang — Surupan Software House",
    pageDescription:
      "Surupan adalah software house di Indonesia yang membangun sistem dan aplikasi bisnis yang dipakai setiap hari, dengan proses yang jelas dan serah terima yang tuntas.",
    heading: "Tim engineer kecil untuk masalah bisnis yang nyata.",
    intro:
      "Surupan Software House membangun software untuk organisasi yang ingin keluar dari spreadsheet, antrean kertas, dan laporan manual. Kami sengaja tetap kecil: Anda bicara langsung dengan orang yang menulis kodenya.",
    principlesTitle: "Prinsip kerja",
    principles: [
      { title: "Masalah dulu, fitur kemudian", body: "Kami mulai dari proses yang ingin diperbaiki, bukan dari daftar fitur." },
      { title: "Terlihat setiap minggu", body: "Kemajuan ditunjukkan lewat demo, bukan laporan status." },
      { title: "Milik Anda sepenuhnya", body: "Source code, akses, dan dokumentasi diserahkan utuh. Tidak ada ketergantungan tersembunyi." },
      { title: "Dibangun untuk dirawat", body: "Kode yang rapi dan terdokumentasi supaya sistem tetap bisa dikembangkan bertahun-tahun." },
    ],
    stackTitle: "Teknologi yang biasa kami pakai",
    stack: ["TypeScript", "React", "Next.js", "Astro", "Node.js", "Hono", "PostgreSQL", "Supabase", "Docker", "WhatsApp API"],
  },
  services: {
    pageTitle: "Layanan — Surupan Software House",
    pageDescription:
      "Sistem & aplikasi bisnis, website brand, dan perawatan berkelanjutan. Lihat ruang lingkup, yang Anda terima, dan contoh karya.",
    heading: "Layanan",
    intro: "Kami fokus pada tiga hal, dan mengerjakannya sampai tuntas.",
  },
  work: {
    pageTitle: "Karya — Surupan Software House",
    pageDescription:
      "Studi kasus sistem informasi, dashboard, dan website yang dibangun Surupan: masalahnya, pendekatannya, dan hasilnya.",
    heading: "Karya",
    intro: "Sistem dan website yang sudah dipakai setiap hari oleh penggunanya.",
  },
  insights: {
    pageTitle: "Insights & catatan — Surupan Software House",
    pageDescription:
      "Catatan Surupan tentang membangun sistem bisnis: kapan butuh sistem internal, apa yang harus diterima saat serah terima, dan lainnya.",
    heading: "Insights",
    intro: "Tulisan pendek tentang membangun dan merawat software bisnis.",
    empty: "Belum ada tulisan.",
  },
  start: {
    pageTitle: "Mulai proyek — Surupan Software House",
    pageDescription:
      "Ceritakan proyek Anda lewat brief singkat. Diskusi berlanjut lewat WhatsApp, langsung dengan tim yang akan mengerjakannya.",
    heading: "Ceritakan proyek Anda.",
    intro:
      "Isi brief singkat ini. Saat dikirim, pesan Anda terbuka di WhatsApp dengan isi yang sudah tersusun — tinggal tekan kirim.",
    directTitle: "Atau hubungi langsung",
    whatsapp: "WhatsApp",
    email: "Email",
    noJs: "Form ini butuh JavaScript. Anda tetap bisa menghubungi kami langsung lewat WhatsApp atau email.",
    form: {
      name: "Nama",
      company: "Perusahaan / organisasi",
      email: "Email",
      whatsapp: "Nomor WhatsApp",
      projectType: "Jenis proyek",
      projectTypes: {
        systems: "Sistem & aplikasi",
        website: "Website",
        care: "Perawatan",
        unsure: "Belum yakin",
      },
      description: "Apa yang ingin diselesaikan?",
      descriptionHint: "Proses yang berjalan sekarang, masalahnya, dan siapa penggunanya.",
      timeline: "Timeline",
      timelines: {
        none: "Pilih (opsional)",
        asap: "Secepatnya",
        "1-3m": "1–3 bulan",
        "3-6m": "3–6 bulan",
        flexible: "Fleksibel",
      },
      source: "Dari mana Anda tahu Surupan?",
      optional: "opsional",
      submit: "Kirim lewat WhatsApp",
      errors: {
        required: "Wajib diisi.",
        email: "Format email belum benar.",
        whatsapp: "Nomor WhatsApp minimal 9 digit.",
        description: "Ceritakan sedikit lebih detail (minimal 20 karakter).",
        projectType: "Pilih salah satu jenis proyek.",
      },
    },
    message: {
      intro: "Halo Surupan, saya ingin mendiskusikan proyek.",
      name: "Nama",
      company: "Perusahaan",
      email: "Email",
      whatsapp: "WhatsApp",
      projectType: "Jenis proyek",
      description: "Kebutuhan",
      timeline: "Timeline",
      source: "Sumber",
    },
  },
  footer: {
    tagline: "Sistem & aplikasi bisnis yang dipakai setiap hari.",
    contact: "Kontak",
    services: "Layanan",
    sectors: "Sektor",
    company: "Perusahaan",
    social: "Sosial",
    rights: "Surupan Software House.",
  },
  notFound: {
    title: "Halaman tidak ditemukan — Surupan",
    heading: "404 — halaman ini tidak ada.",
    body: "Mungkin tautannya sudah berubah. Coba mulai dari beranda.",
    home: "Ke beranda",
  },
};

export type UiStrings = typeof id;

const en: UiStrings = {
  meta: {
    siteName: "Surupan Software House",
    homeTitle: "Surupan Software House — Business software your team uses every day",
    homeDescription:
      "Surupan designs and builds internal systems, dashboards and websites for businesses and organisations that treat software as an investment.",
  },
  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
    about: "About",
    insights: "Insights",
    start: "Start a project",
    menu: "Menu",
    close: "Close",
    language: "Language",
    home: "Surupan home",
  },
  common: {
    viewWork: "See our work",
    allWork: "All work",
    readMore: "Read more",
    learnMore: "Explore the service",
    next: "Next project",
    stack: "Stack",
    year: "Year",
    client: "Client",
    type: "Type",
    duration: "Duration",
    role: "Role",
    result: "Result",
    problem: "Problem",
    approach: "Approach",
    built: "What we built",
    gallery: "Inside the system",
    relatedWork: "Related work",
    relatedSectors: "Sectors we often help",
    scope: "Scope",
    deliverables: "What you get",
    faq: "Common questions",
    needs: "Typical needs",
    fitServices: "Services that fit",
    published: "Published",
    backToInsights: "Back to insights",
    filterAll: "All",
    filterSystem: "Systems",
    filterWebsite: "Websites",
    live: "Visit site",
  },
  home: {
    tag: "// software house — indonesia",
    heroLines: ["Software your team", "uses every day,", "built to last."],
    heroSub:
      "We design and build internal systems, dashboards and websites for businesses and organisations that treat software as an investment — from discovery to support after launch.",
    panelTitle: "systems in production",
    panelStatus: "live",
    heroFoot: ["4 projects", "systems · websites · care", "scroll ↓"],
    clientsLabel: "Trusted by",
    workLabel: "selected work",
    workTitle: "Software that replaces spreadsheets, paper queues and manual reports.",
    servicesLabel: "services",
    servicesTitle: "Three things we do, seriously.",
    processLabel: "process",
    processTitle: "A clear process from day one.",
    processLink: "See how we work",
    insightsLabel: "insights",
    insightsTitle: "Notes from the field.",
  },
  cta: {
    label: "start a project",
    title: "Still running a key process on spreadsheets?",
    body: "Tell us what you need. We'll reply with the right questions and a clear next step.",
    button: "Discuss your project",
  },
  process: {
    steps: [
      {
        title: "Discovery",
        summary: "Understand the process, the users and the real problem.",
        detail:
          "We interview users, study the current workflow, and write the scope and priorities with you. The output is an agreed requirements document before any design starts.",
      },
      {
        title: "Design",
        summary: "Flows and screens are tested before code is written.",
        detail:
          "We map the flows, wireframes and interface design, then validate them with key users. Changes are cheap at this stage; in code they are expensive.",
      },
      {
        title: "Development",
        summary: "Built in increments you can see every week.",
        detail:
          "Development runs in short iterations with regular demos. You see real progress, not status reports, and can correct course early.",
      },
      {
        title: "Launch",
        summary: "Data migration, testing and a planned release.",
        detail:
          "We set up the servers, migrate existing data, test with your team, then release. User training and handover documents are delivered at this stage.",
      },
      {
        title: "Support",
        summary: "A 3-month warranty, then ongoing care if you need it.",
        detail:
          "For 3 months after handover, we fix bugs at no extra cost. After that, our care service keeps the system secure, monitored and evolving.",
      },
    ],
    pageTitle: "Process — Surupan Software House",
    pageDescription:
      "From discovery to support: how Surupan runs projects, the documents you receive, our 3-month warranty and full source code ownership.",
    heading: "How we run a project.",
    intro:
      "Software projects rarely fail because of code. They fail because of vague requirements, broken communication or a half-finished handover. Our process is designed to close all three gaps.",
    receiveTitle: "What you receive at the end",
    receive: [
      "Full ownership of the source code and access to every repository.",
      "Full access to servers, domains, databases and third-party services in use.",
      "Handover documents: architecture, deployment, configuration and user guides.",
      "Training for administrators and key users.",
    ],
    guaranteeTitle: "Warranty & confidentiality",
    guarantee: [
      "3-month warranty after handover: bugs are fixed at no extra cost.",
      "Your data is treated as confidential; we are happy to sign an NDA before discovery.",
      "Personal data in development environments and presentation material is masked.",
    ],
  },
  about: {
    pageTitle: "About — Surupan Software House",
    pageDescription:
      "Surupan is a software house in Indonesia building business systems and applications used every day, with a clear process and a complete handover.",
    heading: "A small engineering team for real business problems.",
    intro:
      "Surupan Software House builds software for organisations that want to move off spreadsheets, paper queues and manual reports. We stay small on purpose: you talk directly to the people who write the code.",
    principlesTitle: "How we work",
    principles: [
      { title: "Problem first, features later", body: "We start from the process you want to fix, not from a feature list." },
      { title: "Visible every week", body: "Progress is shown in demos, not status reports." },
      { title: "Entirely yours", body: "Source code, access and documentation are handed over in full. No hidden lock-in." },
      { title: "Built to be maintained", body: "Clean, documented code so the system can keep evolving for years." },
    ],
    stackTitle: "Technology we usually work with",
    stack: ["TypeScript", "React", "Next.js", "Astro", "Node.js", "Hono", "PostgreSQL", "Supabase", "Docker", "WhatsApp API"],
  },
  services: {
    pageTitle: "Services — Surupan Software House",
    pageDescription:
      "Business systems and applications, brand websites, and ongoing care. See the scope, what you get and examples of our work.",
    heading: "Services",
    intro: "We focus on three things, and see them through.",
  },
  work: {
    pageTitle: "Work — Surupan Software House",
    pageDescription:
      "Case studies of information systems, dashboards and websites built by Surupan: the problem, the approach and the result.",
    heading: "Work",
    intro: "Systems and websites their users rely on every day.",
  },
  insights: {
    pageTitle: "Insights & notes — Surupan Software House",
    pageDescription:
      "Notes from Surupan on building business software: when you need an internal system, what to receive at handover, and more.",
    heading: "Insights",
    intro: "Short pieces on building and maintaining business software.",
    empty: "No articles yet.",
  },
  start: {
    pageTitle: "Start a project — Surupan Software House",
    pageDescription:
      "Tell us about your project in a short brief. The conversation continues on WhatsApp, directly with the team who will build it.",
    heading: "Tell us about your project.",
    intro:
      "Fill in this short brief. When you send it, WhatsApp opens with your message already written — just press send.",
    directTitle: "Or reach us directly",
    whatsapp: "WhatsApp",
    email: "Email",
    noJs: "This form needs JavaScript. You can still reach us directly on WhatsApp or by email.",
    form: {
      name: "Name",
      company: "Company / organisation",
      email: "Email",
      whatsapp: "WhatsApp number",
      projectType: "Project type",
      projectTypes: {
        systems: "Systems & applications",
        website: "Website",
        care: "Care",
        unsure: "Not sure yet",
      },
      description: "What do you want to solve?",
      descriptionHint: "How the process runs today, what's wrong with it, and who the users are.",
      timeline: "Timeline",
      timelines: {
        none: "Choose (optional)",
        asap: "As soon as possible",
        "1-3m": "1–3 months",
        "3-6m": "3–6 months",
        flexible: "Flexible",
      },
      source: "How did you hear about Surupan?",
      optional: "optional",
      submit: "Send via WhatsApp",
      errors: {
        required: "This field is required.",
        email: "Please enter a valid email.",
        whatsapp: "WhatsApp number needs at least 9 digits.",
        description: "Tell us a bit more (at least 20 characters).",
        projectType: "Choose a project type.",
      },
    },
    message: {
      intro: "Hi Surupan, I'd like to discuss a project.",
      name: "Name",
      company: "Company",
      email: "Email",
      whatsapp: "WhatsApp",
      projectType: "Project type",
      description: "Needs",
      timeline: "Timeline",
      source: "Source",
    },
  },
  footer: {
    tagline: "Business software your team uses every day.",
    contact: "Contact",
    services: "Services",
    sectors: "Sectors",
    company: "Company",
    social: "Social",
    rights: "Surupan Software House.",
  },
  notFound: {
    title: "Page not found — Surupan",
    heading: "404 — this page doesn't exist.",
    body: "The link may have changed. Try starting from the home page.",
    home: "Go home",
  },
};

const dict: Record<Locale, UiStrings> = { id, en };

export function t(locale: Locale): UiStrings {
  return dict[locale];
}
