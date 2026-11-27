import type { Locale } from "./routes";

const id = {
  meta: {
    siteName: "Surupan Software House",
    homeTitle: "Surupan Software House — Sistem & aplikasi bisnis yang benar-benar dipakai",
    homeDescription:
      "Surupan membuat sistem internal, dashboard, dan website untuk bisnis dan organisasi yang melihat software sebagai investasi, bukan sekadar biaya.",
  },
  nav: {
    work: "Karya",
    services: "Layanan",
    process: "Cara Kerja",
    about: "Tentang",
    insights: "Artikel",
    start: "Mulai proyek",
    menu: "Menu",
    close: "Tutup",
    language: "Bahasa",
    main: "Navigasi utama",
    contact: "Hubungi",
    home: "Beranda Surupan",
  },
  common: {
    viewWork: "Lihat karya",
    allWork: "Semua karya",
    readMore: "Selengkapnya",
    learnMore: "Lihat detail layanan",
    next: "Proyek selanjutnya",
    stack: "Stack",
    year: "Tahun",
    client: "Klien",
    type: "Jenis",
    duration: "Durasi",
    role: "Peran",
    result: "Hasil",
    problem: "Masalah",
    approach: "Pendekatan",
    built: "Yang kami kerjakan",
    gallery: "Tampilan sistem",
    relatedWork: "Karya terkait",
    relatedSectors: "Bidang yang sering kami tangani",
    scope: "Ruang lingkup",
    deliverables: "Yang Anda terima",
    faq: "Pertanyaan umum",
    needs: "Kebutuhan yang biasa muncul",
    fitServices: "Layanan yang relevan",
    published: "Terbit",
    backToInsights: "Kembali ke daftar artikel",
    filterAll: "Semua",
    filterSystem: "Sistem",
    filterWebsite: "Website",
    live: "Kunjungi situs",
  },
  home: {
    tag: "// software house — indonesia",
    heroLines: ["Software andal", "untuk kerja", "sehari-hari."],
    heroSub:
      "Kami membuat sistem internal, dashboard, dan website untuk bisnis dan organisasi yang melihat software sebagai investasi. Kami dampingi dari pemetaan kebutuhan sampai sistemnya berjalan lancar.",
    panelTitle: "sistem yang sudah berjalan",
    panelStatus: "live",
    showcaseLabel: "Sistem buatan Surupan yang sudah dipakai",
    caseStudy: "Lihat studi kasus",
    pause: "Jeda pergantian otomatis",
    play: "Lanjutkan pergantian otomatis",
    heroFoot: ["sistem · website · perawatan", "gulir ↓"],
    clientsLabel: "Dipercaya oleh",
    workLabel: "proyek pilihan",
    workTitle: "Dari spreadsheet, berkas kertas, dan rekap manual — pindah ke satu sistem.",
    servicesLabel: "layanan",
    servicesTitle: "Tiga layanan, dikerjakan sampai tuntas.",
    processLabel: "cara kerja",
    processTitle: "Prosesnya jelas sejak hari pertama.",
    processLink: "Lihat cara kerja lengkap",
    insightsLabel: "artikel",
    insightsTitle: "Catatan dari proyek-proyek kami.",
  },
  cta: {
    label: "mulai proyek",
    title: "Pekerjaan penting masih bergantung pada spreadsheet?",
    body: "Ceritakan kebutuhan Anda. Kami akan menanyakan hal-hal yang penting, lalu mengusulkan langkah selanjutnya.",
    button: "Diskusikan kebutuhan Anda",
  },
  process: {
    steps: [
      {
        title: "Pemetaan kebutuhan",
        summary: "Memahami proses, pengguna, dan akar masalahnya.",
        detail:
          "Kami mewawancarai pengguna, mempelajari alur kerja yang berjalan, lalu menyusun ruang lingkup dan prioritas bersama Anda. Hasilnya berupa dokumen kebutuhan yang sudah disepakati sebelum desain dimulai.",
      },
      {
        title: "Desain",
        summary: "Alur dan tampilan diuji dulu sebelum mulai coding.",
        detail:
          "Kami menyusun alur, wireframe, dan desain tampilan, lalu mengujinya bersama pengguna utama. Mengubah desain jauh lebih murah daripada mengubah kode yang sudah jadi.",
      },
      {
        title: "Pengembangan",
        summary: "Dikerjakan bertahap, dengan demo setiap minggu.",
        detail:
          "Pengembangan dibagi menjadi tahap-tahap pendek, masing-masing diakhiri demo. Anda melihat hasilnya secara langsung, bukan sekadar laporan progres, sehingga koreksi bisa dilakukan sejak awal.",
      },
      {
        title: "Peluncuran",
        summary: "Data dipindahkan, sistem diuji, lalu dirilis sesuai rencana.",
        detail:
          "Kami menyiapkan server, memindahkan data lama, dan menguji sistem bersama tim Anda sebelum dirilis. Pelatihan pengguna dan dokumen serah terima juga diberikan di tahap ini.",
      },
      {
        title: "Pendampingan",
        summary: "Garansi 3 bulan, lalu perawatan jika dibutuhkan.",
        detail:
          "Selama 3 bulan setelah serah terima, setiap bug kami perbaiki tanpa biaya tambahan. Setelah itu, layanan perawatan menjaga sistem tetap aman, terpantau, dan terus berkembang.",
      },
    ],
    pageTitle: "Cara kerja — Surupan Software House",
    pageDescription:
      "Dari pemetaan kebutuhan sampai pendampingan: cara Surupan mengerjakan proyek, dokumen yang Anda terima, garansi 3 bulan, dan kepemilikan penuh source code.",
    heading: "Begini cara kami mengerjakan proyek.",
    intro:
      "Proyek software jarang gagal karena kodenya. Lebih sering karena kebutuhannya tidak jelas, komunikasinya putus di tengah jalan, atau serah terimanya tidak tuntas. Proses kami disusun untuk mencegah ketiganya.",
    receiveTitle: "Yang Anda terima di akhir proyek",
    receive: [
      "Kepemilikan penuh source code, lengkap dengan akses ke seluruh repositori.",
      "Akses penuh ke server, domain, database, dan layanan pihak ketiga yang digunakan.",
      "Dokumen serah terima: arsitektur, cara deploy, konfigurasi, dan panduan pengguna.",
      "Pelatihan untuk admin dan pengguna utama.",
    ],
    guaranteeTitle: "Garansi & kerahasiaan",
    guarantee: [
      "Garansi 3 bulan setelah serah terima: setiap bug diperbaiki tanpa biaya tambahan.",
      "Data Anda kami jaga kerahasiaannya, dan kami siap menandatangani NDA sebelum proyek dimulai.",
      "Data pribadi selalu disamarkan, baik di lingkungan pengembangan maupun di materi presentasi.",
    ],
  },
  about: {
    pageTitle: "Tentang — Surupan Software House",
    pageDescription:
      "Surupan adalah software house di Indonesia yang membuat sistem dan aplikasi bisnis untuk dipakai sehari-hari, dengan proses yang jelas dan serah terima yang tuntas.",
    heading: "Tim kecil yang fokus pada masalah bisnis nyata.",
    intro:
      "Surupan Software House membuat software untuk organisasi yang ingin lepas dari spreadsheet, berkas kertas, dan rekap manual. Tim kami sengaja dibuat kecil, supaya Anda bisa berbicara langsung dengan orang yang menulis kodenya.",
    principlesTitle: "Prinsip kerja",
    principles: [
      { title: "Masalah dulu, fitur kemudian", body: "Kami mulai dari proses yang ingin diperbaiki, bukan dari daftar fitur." },
      { title: "Ada kemajuan tiap minggu", body: "Hasil kerja kami tunjukkan lewat demo, bukan lewat laporan progres." },
      { title: "Milik Anda sepenuhnya", body: "Source code, akses, dan dokumentasi diserahkan utuh. Anda tidak terikat pada kami." },
      { title: "Mudah dirawat", body: "Kodenya rapi dan terdokumentasi, jadi sistem tetap bisa dikembangkan bertahun-tahun ke depan." },
    ],
    stackTitle: "Teknologi yang biasa kami pakai",
    stack: ["TypeScript", "React", "Next.js", "Astro", "Node.js", "Hono", "PostgreSQL", "Supabase", "Docker", "WhatsApp API"],
  },
  services: {
    pageTitle: "Layanan — Surupan Software House",
    pageDescription:
      "Sistem & aplikasi bisnis, website brand, dan perawatan berkelanjutan. Lihat ruang lingkup, apa saja yang Anda terima, dan contoh proyeknya.",
    heading: "Layanan",
    intro: "Kami hanya fokus pada tiga hal, dan mengerjakannya sampai tuntas.",
  },
  work: {
    pageTitle: "Karya — Surupan Software House",
    pageDescription:
      "Studi kasus sistem informasi, dashboard, dan website buatan Surupan: masalahnya, solusinya, dan hasilnya.",
    heading: "Karya",
    intro: "Sistem dan website yang kini dipakai sehari-hari oleh penggunanya.",
  },
  insights: {
    pageTitle: "Artikel — Surupan Software House",
    pageDescription:
      "Tulisan Surupan seputar sistem bisnis: kapan perlu beralih ke sistem internal, apa saja yang harus diterima saat serah terima, dan lainnya.",
    heading: "Artikel",
    intro: "Tulisan singkat seputar membangun dan merawat software bisnis.",
    empty: "Belum ada tulisan.",
  },
  start: {
    pageTitle: "Mulai proyek — Surupan Software House",
    pageDescription:
      "Ceritakan proyek Anda lewat formulir singkat. Diskusi berlanjut di WhatsApp, langsung dengan tim yang akan mengerjakannya.",
    heading: "Ceritakan proyek Anda.",
    intro:
      "Isi formulir singkat ini. Setelah itu WhatsApp akan terbuka dengan pesan yang sudah tersusun — Anda tinggal menekan kirim.",
    directTitle: "Atau hubungi langsung",
    whatsapp: "WhatsApp",
    email: "Email",
    noJs: "Formulir ini memerlukan JavaScript. Anda tetap bisa menghubungi kami langsung lewat WhatsApp atau email.",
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
      description: "Masalah apa yang ingin diselesaikan?",
      descriptionHint: "Ceritakan proses yang berjalan sekarang, kendalanya, dan siapa yang akan memakai sistemnya.",
      timeline: "Target waktu",
      timelines: {
        none: "Pilih (tidak wajib)",
        asap: "Secepatnya",
        "1-3m": "1–3 bulan",
        "3-6m": "3–6 bulan",
        flexible: "Fleksibel",
      },
      source: "Dari mana Anda tahu Surupan?",
      optional: "tidak wajib",
      submit: "Kirim lewat WhatsApp",
      errors: {
        required: "Wajib diisi.",
        email: "Format email belum benar.",
        whatsapp: "Nomor WhatsApp minimal 9 digit.",
        description: "Ceritakan sedikit lebih rinci (minimal 20 karakter).",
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
      timeline: "Target waktu",
      source: "Tahu dari",
    },
  },
  footer: {
    tagline: "Sistem & aplikasi bisnis untuk dipakai sehari-hari.",
    contact: "Kontak",
    services: "Layanan",
    sectors: "Bidang",
    company: "Perusahaan",
    social: "Sosial",
    rights: "Surupan Software House.",
  },
  notFound: {
    title: "Halaman tidak ditemukan — Surupan",
    heading: "404 — halaman tidak ditemukan.",
    body: "Mungkin tautannya sudah berubah. Silakan mulai lagi dari beranda.",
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
    main: "Main navigation",
    contact: "Contact",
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
    showcaseLabel: "Systems built by Surupan, in production",
    caseStudy: "View case study",
    pause: "Pause auto-rotation",
    play: "Resume auto-rotation",
    heroFoot: ["systems · websites · care", "scroll ↓"],
    clientsLabel: "Trusted by",
    workLabel: "selected work",
    workTitle: "Software that replaces spreadsheets, paper queues and manual reports.",
    servicesLabel: "services",
    servicesTitle: "Three services, done properly.",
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
