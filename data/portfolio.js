// Single source of truth for Firnanda Amalia's portfolio content.
// Every record, date, figure, asset path, and external link is verified directly from the repository.

export const PALETTE = {
  linen: "#F3F0E6",
  ivory: "#FAF8F1",
  forest: "#203B2F",
  forestShadow: "#15271F",
  moss: "#687D57",
  sage: "#A6B89A",
  leaf: "#BBCB98",
  sunlight: "#DDBB76",
  bark: "#85684D",
  charcoal: "#29312A",
};

export const SECTION_ORDER = [
  { id: "home", bg: "#F3F0E6", tone: "light" },
  { id: "snapshot", bg: "#F7F4EC", tone: "light" },
  { id: "projects", bg: "#ECF0E5", tone: "light" },
  { id: "about", bg: "#F3F0E6", tone: "light" },
  { id: "experience", bg: "#F8F5EC", tone: "light" },
  { id: "tools", bg: "#E9EFE1", tone: "light" },
  { id: "certificates", bg: "#F3F0E6", tone: "light" },
  { id: "contact", bg: "#E2E9D9", tone: "light" },
];

export const PROFILE = {
  name: "Firnanda Amalia",
  firstName: "Firnanda",
  lastName: "Amalia",
  monogram: "FA",
  roleId: "Mahasiswi Sistem Informasi · Data Analytics & Business Intelligence",
  roleEn: "Information Systems Student · Data Analytics & Business Intelligence",
  university: "Universitas Esa Unggul",
  location: "Tangerang, Indonesia",
  email: "firnandaamalia05@gmail.com",
  phone: "+62 853-1157-2582",
  phoneHref: "tel:+6285311572582",
  whatsappHref: "https://wa.me/6285311572582",
  linkedin: "https://www.linkedin.com/in/firnandaamalia",
  // Held from public UI until owner confirms publishing (contains DOB & third-party phone number)
  recommendationPdf: null,
  bootcampPortfolioPdf: "/doc/Portofolio Bootcamp Data Analyst Firnanda Amalia.pdf",
  // Verified real portraits from repository
  heroPortrait: "/optimized/img/ipusnas.webp",
  readingPortrait: "/optimized/img/poto.webp",
  gardenPortrait: "/optimized/img/cantik.webp",
  // Real CV PDF is not present in repository — keep null so no fake CV download is ever rendered
  cvPdf: null,
  heroHeadlineId: "Mengubah Data Menjadi Kejelasan, Satu Insight Setiap Kali.",
  heroHeadlineEn: "Turning Data Into Clarity, One Insight at a Time.",
  heroLeadId:
    "Mahasiswi Sistem Informasi yang berfokus pada Data Analytics dan Business Intelligence — memadukan pengolahan data yang teliti dengan visualisasi yang jernih dan nyaman dibaca.",
  heroLeadEn:
    "Information Systems student focused on Data Analytics and Business Intelligence — combining careful data preparation with calm, readable visual storytelling.",
  aboutStoryId: [
    "Ketertarikan saya terhadap dunia analitik tumbuh dari kebiasaan sederhana: melihat catatan operasional sehari-hari dan bertanya pola apa yang sebenarnya sedang terjadi di balik angka-angka tersebut.",
    "Dalam prosesnya, saya menikmati dua sisi sekaligus — ketelitian di balik layar saat membersihkan dataset agar konsisten, serta kepekaan visual saat menyusun hierarki informasi sehingga pembaca dapat memahami inti data tanpa merasa kewalahan.",
    "Di luar angka dan tabel, saya menyukai suasana ruang baca yang tenang, detail botani, serta estetika editorial yang rapi. Karakter tersebut ikut membentuk cara saya menyusun dashboard dan produk digital: jelas, terstruktur, dan terasa manusiawi.",
  ],
  aboutStoryEn: [
    "My interest in analytics grew from a simple habit: looking at everyday operational records and asking what patterns are quietly shaping the numbers behind them.",
    "Along the way, I realized I enjoy both halves of the craft — the patience required to clean and cross-check raw tables, and the design care needed to arrange visual hierarchy so anyone reading a dashboard understands the takeaway calmly.",
    "Outside of datasets, I gravitate toward quiet reading rooms, botanical spaces, and clean editorial aesthetics. That sensibility carries into how I work: organized, attentive to small details, and thoughtful about how people actually experience information.",
  ],
};

// Project filter categories (only categories with real projects)
export const PROJECT_FILTERS = [
  { id: "all", labelId: "Semua Proyek", labelEn: "All Projects" },
  { id: "data-analytics", labelId: "Data Analytics", labelEn: "Data Analytics" },
  { id: "bi", labelId: "Business Intelligence", labelEn: "Business Intelligence" },
  { id: "uiux", labelId: "UI/UX", labelEn: "UI/UX" },
  { id: "development", labelId: "Development", labelEn: "Development" },
];

// All 7 original projects preserved faithfully.
// Featured priority: 1) Financial Recap: WiFi Business, 2) FMCG Sales Analysis Dashboard, 3) TrafficSaaS.
export const PROJECTS = [
  {
    id: "05",
    featured: true,
    featuredRank: "01",
    filterTags: ["data-analytics", "bi"],
    statusId: "Studi Kasus Power BI · Data Operasional",
    statusEn: "Power BI Case Study · Operational Dataset",
    title: "Financial Recap: WiFi Business",
    titleEn: "Financial Recap: WiFi Business",
    category: "Business Intelligence // Power BI",
    categoryEn: "Business Intelligence // Power BI",
    date: "Jan – Mar 2026",
    dateEn: "Jan – Mar 2026",
    desc: "Transformasi pencatatan iuran WiFi manual menjadi dashboard monitoring keuangan Power BI untuk 116 pelanggan dengan pelacakan pendapatan bulanan dan piutang.",
    descEn:
      "Transformed manual WiFi subscription tracking into an interactive Power BI financial dashboard covering 116 customers, monthly revenue, and outstanding receivables.",
    keyFindingId: "Dari 116 pelanggan, 108 tercatat lunas (93,1%), dengan Rp2.100.000 total piutang teridentifikasi dan diprioritaskan berdasarkan urutan tagihan tertinggi.",
    keyFindingEn:
      "Out of 116 customers, 108 are recorded as paid (93.1%), with Rp2,100,000 in total receivables surfaced and ranked by highest overdue balance.",
    contributionId:
      "Melakukan pembersihan serta standardisasi format mata uang Rupiah di Power Query, menyusun DAX measures untuk pendapatan bulanan dan saldo piutang, dan merancang tata letak dashboard.",
    contributionEn:
      "Standardized currency formatting (Rp) and cleaned transaction tables in Power Query, authored DAX measures for monthly revenue and receivables, and designed the Power BI report layout.",
    workflow: [
      "Raw Data",
      "Data Cleaning",
      "Data Transformation",
      "DAX Measures",
      "Dashboard",
      "Business Insights",
    ],
    evidencePointsId: [
      "Pendapatan tercatat: Januari Rp15.150.000, Februari Rp14.350.000, Maret Rp14.250.000.",
      "Total piutang tercatat pada periode Jan–Mar 2026 sebesar Rp2.100.000 dengan indikator 108 pelanggan lunas (93,1%) dan 7 pelanggan menunggak 2 bulan (6,03%).",
      "Setelah divisualisasikan, pengurus layanan dapat langsung melihat urutan prioritas penagihan dan komposisi status pelunasan tanpa merekap baris manual. (Dashboard berfungsi sebagai alat monitoring, bukan klaim peningkatan pendapatan.)",
      "Catatan privasi: nama pelanggan pada tampilan publik dashboard ini telah dianonimkan menjadi Customer 01–08.",
    ],
    evidencePointsEn: [
      "Recorded monthly revenue: January Rp15,150,000, February Rp14,350,000, and March Rp14,250,000.",
      "Outstanding receivables displayed for Jan–Mar 2026 total Rp2,100,000, alongside a 93.1% paid indicator (108 paid, 7 overdue by 2 months at 6.03%).",
      "Visualizing the table made collection priorities and payment-status ratios immediately readable without manual tallying. (Presented strictly as a monitoring tool rather than claiming revenue causation.)",
      "Privacy safeguard: customer labels in the public screenshot have been anonymized to Customer 01–08.",
    ],
    fullDesc:
      "Membangun sistem monitoring keuangan menggunakan Power BI Desktop yang mengintegrasikan data pendapatan bulanan Januari–Maret 2026, status pelunasan konsumen, dan daftar prioritas tagihan piutang.",
    fullDescEn:
      "Built a financial monitoring report in Power BI Desktop integrating monthly revenue from January to March 2026, customer payment statuses, and prioritized receivables tracking.",
    challenge:
      "Catatan pembayaran pelanggan yang tersebar secara manual membuat identifikasi prioritas penagihan dan rekap saldo piutang kumulatif rentan terhadap selisih pencatatan.",
    challengeEn:
      "Scattered manual payment records made identifying collection priorities and verifying cumulative receivables time-consuming and prone to tracking errors.",
    solution:
      "Menerapkan Power Query untuk membersihkan dan menstandarkan format mata uang (Rp), lalu membuat DAX Measures untuk menghitung pendapatan per bulan, rasio lunas vs menunggak, dan urutan piutang.",
    solutionEn:
      "Used Power Query to clean and standardize currency formatting (Rp), and built DAX measures for monthly revenue, paid-vs-overdue ratios, and receivables ranking.",
    achievements: [
      "Visual Priority System: Grafik batang 'Urutan Tagihan Terbanyak' memudahkan pengurutan prioritas tindak lanjut penagihan.",
      "Operational Health Check: Indikator status pembayaran (93,1% Lunas dari 116 pelanggan) terpantau dalam satu tampilan ringkas.",
      "Data Standardization: Format nominal Rupiah dan kategori paket (D-Lite, E-Lite, Family, Supreme) tersusun konsisten melalui Power Query.",
    ],
    achievementsEn: [
      "Visual Priority System: Ranked horizontal bar chart surfaces the highest outstanding balances for structured follow-up.",
      "Operational Health Check: Consolidates payment completion status (93.1% Paid across 116 customers) into a single overview.",
      "Data Standardization: Consistent Rupiah formatting and package categorization (D-Lite, E-Lite, Family, Supreme) via Power Query.",
    ],
    tech: ["Power BI", "DAX", "Power Query", "Data Visualization", "Financial Reporting"],
    image: "/optimized/img/wifi.webp",
    metricHighlightId: "116 Pelanggan · 93,1% Lunas",
    metricHighlightEn: "116 Customers · 93.1% Paid",
  },
  {
    id: "02",
    featured: true,
    featuredRank: "02",
    filterTags: ["data-analytics", "bi"],
    statusId: "Mini Project Bootcamp · KarirNex",
    statusEn: "Bootcamp Mini Project · KarirNex",
    title: "FMCG Sales Analysis Dashboard",
    titleEn: "FMCG Sales Analysis Dashboard",
    category: "Data Analytics // Google Looker Studio",
    categoryEn: "Data Analytics // Google Looker Studio",
    date: "Jan – Feb 2026",
    dateEn: "Jan – Feb 2026",
    desc: "Pengolahan dataset penjualan FMCG Januari–Desember 2025 menggunakan Excel Pivot Table, SQL, dan visualisasi dashboard interaktif di Google Looker Studio.",
    descEn:
      "Analyzed a Jan–Dec 2025 FMCG sales dataset using Excel Pivot Tables and SQL queries, then built an interactive Google Looker Studio dashboard.",
    keyFindingId: "Dari total penjualan tercatat Rp875.616.750 (rata-rata Rp72.968.062,5/bulan), Kopi menjadi produk kontributor terbesar (Rp134.082.750) dan kanal Offline mendominasi di atas Online - Toko Hijau dan Online - Toko Oren.",
    keyFindingEn:
      "Across Rp875,616,750 in recorded 2025 sales (Rp72,968,062.5 monthly average), Coffee (Kopi) ranked highest at Rp134,082,750, while Offline outperformed Online - Toko Hijau and Online - Toko Oren.",
    contributionId:
      "Mengerjakan latihan eksplorasi Pivot Table (Day 1), 5 query SQL untuk agregasi & evaluasi status transaksi (Day 2), serta merancang Looker Studio dashboard beserta ringkasan insight (Day 3).",
    contributionEn:
      "Completed Excel Pivot Table analysis (Day 1), authored 5 SQL aggregation and channel-discount queries (Day 2), and designed the Looker Studio sales performance dashboard and written insights (Day 3).",
    workflow: [
      "Dataset FMCG_BT (2025)",
      "Excel Pivot Tables",
      "SQL Queries",
      "Looker Studio",
      "Channel & Product Insights",
    ],
    evidencePointsId: [
      "Dataset dummy pelatihan KarirNex (FMCG_BT) mencakup periode Januari–Desember 2025 untuk 10 produk kebutuhan harian.",
      "Total Sales tercatat Rp875.616.750 dengan rata-rata penjualan bulanan Rp72.968.062,5; produk terlaris adalah Kopi (Rp134.082.750), disusul Shampo (Rp109.639.000) dan Minyak Goreng (Rp107.098.800).",
      "Perbandingan tiga kanal penjualan (Offline, Online - Toko Hijau, dan Online - Toko Oren) memperlihatkan kanal Offline sebagai kontributor utama, dengan Toko Hijau sedikit di atas Toko Oren.",
      "Catatan: Angka berasal dari dataset simulasi bootcamp KarirNex Data Analyst (19, 21, 23 Januari 2026) dan disertai dokumen laporan PDF lengkap.",
    ],
    evidencePointsEn: [
      "Built on KarirNex's 2025 FMCG_BT training dataset covering January–December 2025 across 10 consumer goods products.",
      "Recorded total sales of Rp875,616,750 (average monthly sales Rp72,968,062.5), led by Coffee / Kopi (Rp134,082,750), Shampoo (Rp109,639,000), and Cooking Oil (Rp107,098,800).",
      "Channel breakdown across Offline, Online - Toko Hijau, and Online - Toko Oren shows Offline as the primary volume driver, with Toko Hijau ahead of Toko Oren.",
      "Note: Metrics reflect the KarirNex Data Analyst Bootcamp training dataset (Jan 19–23, 2026) and are documented in the attached PDF portfolio.",
    ],
    fullDesc:
      "Mini project akhir Bootcamp Data Analyst KarirNex yang menggabungkan eksplorasi Excel Pivot Table, query SQL, dan visualisasi Google Looker Studio pada data penjualan barang konsumsi tahun 2025.",
    fullDescEn:
      "Capstone mini-project for the KarirNex Data Analyst Bootcamp combining Excel Pivot Table exploration, SQL querying, and Google Looker Studio visualization on a 2025 consumer goods dataset.",
    challenge:
      "Dataset transaksi harian dengan ratusan baris status beragam (Success, Pending, Returned, Failed) menyulitkan pembacaan tren bulanan, produk unggulan, serta perbandingan performa antarkanal secara cepat.",
    challengeEn:
      "Transaction-level records across mixed order statuses (Success, Pending, Returned, Failed) made it difficult to compare monthly momentum, top products, and sales channels at a glance.",
    solution:
      "Menjawab pertanyaan analitis melalui Pivot Table dan SQL (agregasi per bulan, produk, dan diskon kanal), lalu menyatukan tren bulanan, distribusi kanal, dan peringkat produk ke dalam satu Looker Studio dashboard.",
    solutionEn:
      "Structured exploratory checks with Pivot Tables and SQL aggregations, then unified the monthly trajectory, channel comparison, and product ranking inside one Looker Studio report.",
    achievements: [
      "Looker Studio Dashboard: Menyajikan KPI Total Sales, Rata-rata Bulanan, Produk Terlaris, tren kumulatif 2025, distribusi kanal, dan ranking 10 produk.",
      "SQL & Pivot Table Verification: Menguji pertanyaan analitis mulai dari perbandingan Double Date vs Payday Sale hingga rasio status transaksi Failed per bulan.",
      "Dokumentasi Lengkap: Terangkum dalam laporan PDF 16 halaman beserta tautan langsung ke laporan Looker Studio.",
    ],
    achievementsEn: [
      "Looker Studio Dashboard: Presents Total Sales, Monthly Average, Top Product KPIs, 2025 trendline, channel breakdown, and 10-product ranking.",
      "SQL & Pivot Table Verification: Validated analytical questions covering monthly failure rates, customer ratings, and Double Date vs Payday Sale queries.",
      "Complete Documentation: Packaged in a 16-page PDF report with a direct Looker Studio report link.",
    ],
    tech: ["SQL", "Looker Studio", "Excel", "Pivot Tables"],
    image: "/optimized/img/fmcg-dashboard.webp",
    file: "/doc/Portofolio Bootcamp Data Analyst Firnanda Amalia.pdf",
    link: "https://lookerstudio.google.com/reporting/a62ce1ad-5513-4ca1-9568-4803d36da110",
    metricHighlightId: "Looker Studio · Laporan PDF",
    metricHighlightEn: "Looker Studio · PDF Report",
  },
  {
    id: "06",
    featured: true,
    featuredRank: "03",
    filterTags: ["data-analytics", "development"],
    statusId: "Proyek Magang · Konsep & Demo Web",
    statusEn: "Internship Project · Web Concept & Demo",
    title: "TrafficSaaS — SEO Analytics Dashboard",
    titleEn: "TrafficSaaS — SEO Analytics Dashboard",
    category: "Web Analytics // SaaS Concept",
    categoryEn: "Web Analytics // SaaS Concept",
    date: "2026",
    dateEn: "2026",
    desc: "Pengembangan dashboard web analytics yang dirancang untuk menggabungkan metrik Google Search Console dan Google Analytics 4 dalam satu tampilan evaluasi SEO.",
    descEn:
      "Web analytics dashboard project designed to bring Google Search Console search metrics and Google Analytics 4 user behavior into one SEO review interface.",
    keyFindingId: "Menyatukan perspektif pencarian (GSC) dan perilaku pengunjung (GA4) ke dalam struktur KPI dan tren performa terpadu sehingga evaluasi SEO tidak terpisah di dua platform.",
    keyFindingEn:
      "Consolidates search acquisition signals (GSC) and on-site behavior (GA4) into a single KPI and trend layout so SEO performance reviews happen in one workspace.",
    contributionId:
      "Berkontribusi selama magang di PT Gaivo Solusi Manajemen dalam menyusun struktur metrik web analytics berbasis kebutuhan pemantauan GSC & GA4 serta antarmuka dashboard.",
    contributionEn:
      "Contributed during the PT Gaivo Solusi Manajemen internship by shaping web analytics KPI requirements from real GSC & GA4 monitoring workflows and dashboard presentation.",
    workflow: [
      "GSC & GA4 Metrics",
      "OAuth 2.0 / GCP Design",
      "PostgreSQL & Prisma",
      "Unified KPI Dashboard",
    ],
    evidencePointsId: [
      "Fitur yang ditunjukkan pada demo web: landing page konsep TrafficSaaS, antarmuka dashboard analitik, pemetaan metrik Google Search Console & GA4, serta alur integrasi OAuth 2.0 / Google Cloud Platform.",
      "Catatan transparansi: angka pada halaman hero demo (seperti '100+ Connected Websites' atau '99% Report Accuracy') merupakan materi demonstrasi UI pada landing page proyek — bukan klaim jumlah pelanggan komersial aktif atau infrastruktur produksi berskala besar.",
      "Proyek ini lahir langsung dari kebutuhan analitik selama magang SEO & web analytics di PT Gaivo Solusi Manajemen.",
    ],
    evidencePointsEn: [
      "Demonstrated in the hosted web demo: TrafficSaaS product landing page, analytics dashboard UI, unified Google Search Console & GA4 metric mapping, and OAuth 2.0 / Google Cloud Platform integration architecture.",
      "Transparency note: promotional counters shown on the demo landing page (such as '100+ Connected Websites') are UI concept placeholders — not claims of active commercial customers or live production scale.",
      "Originates directly from hands-on SEO and website analytics workflows during the internship at PT Gaivo Solusi Manajemen.",
    ],
    fullDesc:
      "TrafficSaaS merupakan proyek pengembangan dashboard Web Analytics berbasis Next.js yang dirancang selama periode magang di PT Gaivo Solusi Manajemen untuk memadukan data Google Search Console dan Google Analytics 4 melalui Google Cloud Platform, OAuth 2.0, PostgreSQL, dan Prisma ORM.",
    fullDescEn:
      "TrafficSaaS is a Next.js web analytics dashboard project developed alongside the internship at PT Gaivo Solusi Manajemen to unify Google Search Console and Google Analytics 4 reporting via Google Cloud Platform, OAuth 2.0, PostgreSQL, and Prisma ORM.",
    challenge:
      "Saat mengevaluasi performa konten SEO, metrik klik/impresi berada di Google Search Console sementara metrik perilaku pengunjung berada di Google Analytics 4, sehingga tim harus berpindah platform dan menyelaraskan periode laporan secara manual.",
    challengeEn:
      "Evaluating SEO content required switching between Google Search Console (search impressions/clicks) and Google Analytics 4 (on-site engagement) and aligning date windows manually.",
    solution:
      "Merancang satu antarmuka analitik terpadu berbasis Next.js dengan skema database PostgreSQL/Prisma ORM dan koneksi Google Search Console API serta Google Analytics Data API via OAuth 2.0.",
    solutionEn:
      "Designed a unified Next.js analytics workspace backed by a PostgreSQL/Prisma ORM schema and Google Search Console / Google Analytics Data API integration architecture via OAuth 2.0.",
    achievements: [
      "Integrasi Konsep GSC + GA4: Menyatukan metrik akuisisi pencarian dan keterlibatan pengunjung dalam satu hirarki dashboard.",
      "Arsitektur Full-Stack: Dibangun dengan Next.js, PostgreSQL, Prisma ORM, dan alur otentikasi Google OAuth 2.0.",
      "Demo Web Aktif: Antarmuka konsep dan alur fitur dapat ditinjau langsung melalui tautan demo Vercel.",
    ],
    achievementsEn: [
      "Unified GSC + GA4 Concept: Bridges search acquisition and visitor behavior in one dashboard hierarchy.",
      "Full-Stack Architecture: Built with Next.js, PostgreSQL, Prisma ORM, and Google OAuth 2.0 connection flow.",
      "Accessible Web Demo: Concept interface and feature walkthrough available via the live Vercel link.",
    ],
    tech: [
      "Next.js",
      "Google Search Console API",
      "Google Analytics Data API",
      "Google OAuth 2.0",
      "PostgreSQL",
      "Prisma ORM",
    ],
    image: "/optimized/img/traffic-saas.webp",
    link: "https://traffic-saas-woad.vercel.app/en",
    metricHighlightId: "Demo Web · Konsep GSC + GA4",
    metricHighlightEn: "Web Demo · GSC + GA4 Concept",
  },
  // Remaining 4 archived projects (fully preserved and filterable)
  {
    id: "07",
    featured: false,
    filterTags: ["development", "uiux"],
    statusId: "Aplikasi Web Internal · Full-Stack",
    statusEn: "Internal Web Application · Full-Stack",
    title: "Billflow — Subscription Billing & Reconciliation",
    titleEn: "Billflow — Subscription Billing & Reconciliation",
    category: "Full-Stack Web App // WiFi Operations",
    categoryEn: "Full-Stack Web App // WiFi Operations",
    date: "2026",
    dateEn: "2026",
    desc: "Aplikasi web internal untuk pengelolaan pelanggan WiFi berlangganan, penerbitan tagihan bulanan, simulasi alokasi Strict FIFO, rekonsiliasi kas, dan AuditLog.",
    descEn:
      "Internal web application for managing WiFi subscribers, monthly invoicing, Strict FIFO payment allocation simulation, cash reconciliation, and AuditLog tracking.",
    keyFindingId: "Melengkapi proyek dashboard Power BI WiFi dengan sistem pencatatan hulu: memastikan tagihan, pembayaran transfer/tunai, dan selisih kas tercatat rapi sejak awal.",
    keyFindingEn:
      "Complements the Power BI WiFi dashboard upstream by structuring subscriber billing, transfer/cash verification, and audit trails at data entry.",
    contributionId:
      "Merancang alur operasional penagihan, simulasi alokasi Strict FIFO sebelum transaksi disimpan, pembagian peran OWNER/ADMIN/CASHIER, serta tampilan antarmuka aplikasi.",
    contributionEn:
      "Designed billing workflows, pre-save Strict FIFO allocation simulation, OWNER/ADMIN/CASHIER role permissions, and the web interface.",
    workflow: [
      "Invoice Snapshot",
      "Strict FIFO Simulation",
      "Cash & Transfer Reconciliation",
      "AuditLog & Follow-up",
    ],
    evidencePointsId: [
      "Dibangun menggunakan Next.js 16, React 19, TypeScript 5, Tailwind CSS v4, shadcn/ui, PostgreSQL, Prisma ORM v7, NextAuth v5, Zod, dan Recharts.",
      "Tersedia video rekaman demo aplikasi lengkap di dalam modal proyek ini.",
    ],
    evidencePointsEn: [
      "Built with Next.js 16, React 19, TypeScript 5, Tailwind CSS v4, shadcn/ui, PostgreSQL, Prisma ORM v7, NextAuth v5, Zod, and Recharts.",
      "Includes a recorded application walkthrough video inside the project modal.",
    ],
    fullDesc:
      "BILLFLOW merupakan aplikasi web internal yang dirancang untuk membantu pengusaha WiFi mengelola operasional pelanggan berlangganan, penerbitan invoice bulanan dengan snapshot harga paket, alokasi pembayaran Strict FIFO, rekonsiliasi transfer/tunai, buku besar, monitoring tunggakan, generator template pesan WhatsApp, serta AuditLog.",
    fullDescEn:
      "BILLFLOW is an internal web application designed to help WiFi business owners manage subscribers, monthly invoices with package price snapshots, Strict FIFO payment allocation, transfer/cash reconciliation, transaction ledgers, overdue monitoring, WhatsApp collection templates, and AuditLog records.",
    challenge:
      "Pengelolaan pelanggan, tagihan bulanan, pembayaran tunai/transfer, dan tunggakan lintas periode yang terpisah menyulitkan pencocokan penerimaan kas aktual.",
    challengeEn:
      "Handling subscriber records, monthly invoicing, transfer/cash payments, and multi-period arrears separately made reconciling actual receipts difficult.",
    solution:
      "Mengintegrasikan siklus penagihan hingga rekonsiliasi dalam satu aplikasi web dengan simulasi Strict FIFO, status verifikasi kas, hak akses berbasis peran, dan AuditLog.",
    solutionEn:
      "Unified billing through reconciliation in one web application featuring Strict FIFO allocation previews, verification statuses, role-based access, and AuditLog trails.",
    achievements: [
      "Automated Billing: Penerbitan invoice bulanan dengan snapshot harga paket untuk menjaga histori tagihan.",
      "Strict FIFO Allocation: Simulasi alokasi pembayaran ke periode tertua sebelum disimpan.",
      "Cash Reconciliation & Audit: Status Belum Diverifikasi, Sesuai, dan Terdapat Selisih disertai pencatatan AuditLog.",
    ],
    achievementsEn: [
      "Automated Billing: Monthly invoice generation preserving package price snapshots.",
      "Strict FIFO Allocation: Pre-save allocation simulation across oldest unpaid billing periods.",
      "Cash Reconciliation & Audit: Pending Verification, Matched, and Discrepancy workflows backed by AuditLog.",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript 5",
      "Tailwind CSS v4",
      "PostgreSQL",
      "Prisma ORM v7",
      "NextAuth v5",
      "Recharts",
    ],
    image: "/optimized/img/billflow.webp",
    video: "/videos/billflow.mp4",
    videoPoster: "/optimized/img/billflow.webp",
  },
  {
    id: "04",
    featured: false,
    filterTags: ["data-analytics", "bi"],
    statusId: "Proyek Eksplorasi Data · Tableau",
    statusEn: "Data Exploration Project · Tableau",
    title: "Indonesia Earthquake Visualization",
    titleEn: "Indonesia Earthquake Visualization",
    category: "Data Visualization // Tableau",
    categoryEn: "Data Visualization // Tableau",
    date: "2025",
    dateEn: "2025",
    desc: "Visualisasi peta interaktif riwayat gempa bumi di Indonesia menggunakan dataset Kaggle (BMKG & USGS) untuk memetakan koordinat, kedalaman, dan tren magnitudo.",
    descEn:
      "Interactive Tableau map visualization of historical Indonesian earthquakes using Kaggle datasets (BMKG & USGS) to inspect coordinates, depth, and magnitude trends.",
    keyFindingId: "Mengubah ribuan baris koordinat seismik mentah menjadi peta spasial berkode warna kedalaman dan grafik frekuensi tahunan dengan filter lokasi satu klik.",
    keyFindingEn:
      "Translated thousands of raw seismic coordinate records into depth-coded spatial maps and annual frequency charts with interactive year and location filters.",
    contributionId:
      "Melakukan pembersihan dan standardisasi format koordinat serta magnitudo dataset BMKG & USGS, lalu merancang dashboard peta interaktif di Tableau.",
    contributionEn:
      "Cleaned and standardized coordinate and magnitude formats from the BMKG & USGS Kaggle dataset and built the interactive Tableau dashboard.",
    workflow: ["Kaggle CSV (BMKG/USGS)", "Coordinate Cleaning", "Tableau Mapping", "Interactive Filters"],
    evidencePointsId: [
      "Menggunakan katalog gempa Kaggle (katalog_gempa.csv) berisi catatan historis gempa Indonesia.",
      "Tersedia video rekaman demonstrasi dashboard interaktif Tableau di dalam modal.",
    ],
    evidencePointsEn: [
      "Uses the Kaggle Indonesian earthquake catalog (katalog_gempa.csv) dataset.",
      "Includes a recorded walkthrough video of the interactive Tableau dashboard inside the modal.",
    ],
    fullDesc:
      "Mengolah ribuan koordinat dan magnitudo gempa Indonesia dari dataset Kaggle (BMKG & USGS) menjadi visualisasi spasial dan tren tahunan yang lebih mudah dibaca.",
    fullDescEn:
      "Processed thousands of Indonesian earthquake coordinates and magnitudes from Kaggle (BMKG & USGS) into accessible spatial and annual trend visualizations.",
    challenge:
      "Ribuan baris koordinat mentah dan perbedaan format pencatatan menyulitkan pembacaan pola kedalaman dan sebaran wilayah tanpa pemetaan visual.",
    challengeEn:
      "Thousands of raw coordinate records and varying formats made regional frequency and depth patterns hard to read without spatial mapping.",
    solution:
      "Menstandarkan koordinat dan magnitudo sebelum membangun dashboard Tableau dengan kode warna kedalaman serta filter tahun dan lokasi.",
    solutionEn:
      "Standardized coordinates and magnitudes, then built a Tableau dashboard with depth color-coding and year/location filters.",
    achievements: [
      "Interactive Mapping: Pemetaan titik gempa dengan kode warna kedalaman.",
      "Annual Trend Analysis: Grafik frekuensi gempa tahunan untuk membaca pergerakan data historis.",
      "Statistical Insight: Visualisasi distribusi magnitudo per wilayah.",
    ],
    achievementsEn: [
      "Interactive Mapping: Plotted earthquake epicenters with depth color coding.",
      "Annual Trend Analysis: Visualized yearly frequency trends across the historical catalog.",
      "Statistical Insight: Displayed magnitude distributions across high-frequency regions.",
    ],
    tech: ["Tableau", "Kaggle Dataset", "Data Cleaning"],
    image: "/optimized/img/kaggle.webp",
    secondaryImage: "/optimized/img/tableuu.webp",
    video: "/videos/kaggle.mp4",
    videoPoster: "/optimized/img/kaggle.webp",
  },
  {
    id: "03",
    featured: false,
    filterTags: ["uiux"],
    statusId: "Proyek Desain UI/UX · Figma",
    statusEn: "UI/UX Design Project · Figma",
    title: "Luxwellness Vitamin Shop Prototype",
    titleEn: "Luxwellness Vitamin Shop Prototype",
    category: "UI/UX Design // Figma",
    categoryEn: "UI/UX Design // Figma",
    date: "2025",
    dateEn: "2025",
    desc: "Perancangan high-fidelity mobile prototype toko suplemen dan vitamin online dengan pendekatan card-based hierarchy agar informasi nutrisi tetap mudah dipindai.",
    descEn:
      "Designed a high-fidelity mobile prototype for an online vitamin store using card-based visual hierarchy so dense nutritional details stay easy to scan.",
    keyFindingId: "Menata informasi dosis dan manfaat vitamin yang padat teks ke dalam kartu produk terstruktur sehingga navigasi kategori di layar ponsel terasa ringan.",
    keyFindingEn:
      "Structured dense nutrition and dosage information into scannable cards to keep supplement browsing uncluttered on smartphone screens.",
    contributionId:
      "Menyusun alur pengguna, sistem kartu, hierarki tipografi, serta prototype interaktif di Figma.",
    contributionEn:
      "Created user flows, card layouts, typographic hierarchy, and interactive prototype screens in Figma.",
    workflow: ["Information Architecture", "Card Hierarchy", "Figma UI", "Interactive Prototype"],
    evidencePointsId: [
      "Tersedia video simulasi alur prototype Figma di dalam modal proyek ini.",
    ],
    evidencePointsEn: [
      "Includes a recorded Figma prototype walkthrough video inside the modal.",
    ],
    fullDesc:
      "Membangun high-fidelity prototype di Figma yang berfokus pada kemudahan navigasi belanja vitamin dan keterbacaan detail nutrisi pada layar smartphone.",
    fullDescEn:
      "Built a high-fidelity Figma prototype focused on intuitive vitamin shopping navigation and mobile readability for nutritional details.",
    challenge:
      "Informasi kandungan vitamin cenderung padat teks sehingga mudah membuat tampilan mobile terlihat penuh.",
    challengeEn:
      "Vitamin and nutrition specifications are text-heavy and can easily overwhelm small mobile screens.",
    solution:
      "Menerapkan card-based design dan hierarki visual yang jelas di Figma agar poin penting mudah dipindai.",
    solutionEn:
      "Applied card-based layout and clear visual hierarchy in Figma to foreground key product details.",
    achievements: [
      "High-Fidelity Prototype: Simulasi alur belanja interaktif di Figma.",
      "User-Centered Layout: Mempermudah pemilihan kategori suplemen.",
      "Responsive Mobile Hierarchy: Konsistensi tata letak pada ukuran layar smartphone.",
    ],
    achievementsEn: [
      "High-Fidelity Prototype: Built an interactive shopping flow simulation in Figma.",
      "User-Centered Layout: Simplified supplement category discovery.",
      "Mobile Hierarchy: Maintained consistent spacing and readability on mobile viewports.",
    ],
    tech: ["Figma", "UI Design", "Prototyping"],
    image: "/optimized/img/luxwellness.webp",
    video: "/videos/figma.mp4",
    videoPoster: "/optimized/img/luxwellness.webp",
  },
  {
    id: "01",
    featured: false,
    filterTags: ["data-analytics"],
    statusId: "Pekerjaan Freelance · Input & Verifikasi Web",
    statusEn: "Freelance Operations · Web-Based Data Verification",
    title: "Medical Data Entry Management",
    titleEn: "Medical Data Entry Management",
    category: "Data Operations // Mutu Fasyankes Portal",
    categoryEn: "Data Operations // Mutu Fasyankes Portal",
    date: "Apr – Des 2025",
    dateEn: "Apr – Dec 2025",
    desc: "Pengelolaan input dan verifikasi berbasis website untuk 3.100 data kepatuhan APD tenaga medis pada portal Mutufasyankes Kemenkes.",
    descEn:
      "Website-based data entry and verification of 3,100 medical personnel PPE compliance records on the Ministry of Health's Mutufasyankes portal.",
    keyFindingId: "Ketelitian verifikasi dua tahap pada 3.100 entri memastikan seluruh laporan memenuhi validasi portal tanpa revisi dan selesai H-1 sebelum tenggat.",
    keyFindingEn:
      "Two-step verification across 3,100 portal records kept submissions compliant with Mutufasyankes validation rules and consistently completed one day before deadline.",
    contributionId:
      "Melakukan input manual, pemeriksaan kelengkapan kolom unit/observer, serta verifikasi ulang pada portal web Mutufasyankes sebelum final submission.",
    contributionEn:
      "Performed structured portal entry, field completeness checks, and pre-submission double-verification directly within the Mutufasyankes web system.",
    workflow: ["Manual Compliance Logs", "Portal Web Entry", "Double-Check Verification", "On-Time Submission (H-1)"],
    evidencePointsId: [
      "Pekerjaan ini merupakan input dan verifikasi data berbasis sistem portal web Mutufasyankes (bukan pekerjaan analisis Excel).",
      "Menangani 3.100 entri kepatuhan APD tenaga medis secara konsisten selesai H-1 sebelum tenggat waktu.",
      "Tangkapan layar form APD disertakan tanpa memuat data pribadi pasien atau petugas.",
    ],
    evidencePointsEn: [
      "This role consisted of website-based data entry and verification inside the Mutufasyankes portal (not Excel data analysis).",
      "Verified and submitted 3,100 medical personnel PPE compliance records, consistently finishing one day prior to deadlines.",
      "Attached portal screenshots depict empty form structure with zero patient or staff PII.",
    ],
    fullDesc:
      "Bertanggung jawab atas penginputan dan verifikasi kepatuhan APD tenaga medis ke sistem digital nasional Mutufasyankes Kemenkes melalui pemeriksaan kelengkapan dan konsistensi sebelum final submission.",
    fullDescEn:
      "Responsible for entering and verifying medical personnel PPE compliance entries on the Ministry of Health's Mutufasyankes web portal under strict validation checks.",
    challenge:
      "Menjaga ketelitian dan konsistensi isian pada volume tinggi (3.100 entri) agar sesuai aturan validasi portal Mutufasyankes.",
    challengeEn:
      "Maintaining accuracy and field consistency across 3,100 records to satisfy Mutufasyankes portal validation standards.",
    solution:
      "Membiasakan pengecekan ulang (double-check) kelengkapan sebelum final submission serta manajemen jadwal agar laporan selalu tuntas H-1 sebelum tenggat.",
    solutionEn:
      "Applied systematic double-checking prior to final submission and disciplined scheduling to complete reports one day ahead of deadlines.",
    achievements: [
      "Portal Validation Compliance: Seluruh 3.100 entri tersubmit rapi sesuai standar portal Mutufasyankes.",
      "Consistent Double-Checking: Mengurangi risiko revisi melalui verifikasi kelengkapan sebelum final submission.",
      "Deadline Discipline: Penyelesaian laporan secara konsisten pada H-1 sebelum batas waktu.",
    ],
    achievementsEn: [
      "Portal Validation Compliance: Submitted 3,100 records cleanly under Mutufasyankes validation rules.",
      "Consistent Double-Checking: Prevented submission revisions through structured pre-submit reviews.",
      "Deadline Discipline: Delivered completed submissions one day ahead of schedule.",
    ],
    tech: ["Web Portal Verification", "Data Audit", "Compliance"],
    image: "/optimized/img/dataentry.webp",
    secondaryImage: "/optimized/img/mtuu.webp",
  },
];

// Paid & Freelance Professional Experience (Strictly reverse chronological)
// Mutu Fasyankes explicitly highlights website-based data entry & verification.
export const EXPERIENCES = [
  {
    id: "01",
    role: "Power BI Bootcamp Mentor",
    company: "Ousean Digital School",
    location: "",
    type: "Mentor",
    periodId: "Juni 2026 — Sekarang",
    periodEn: "June 2026 — Present",
    highlightsId: ["Pendekatan hands-on learning", "Dataset exercises & dashboard mentoring"],
    highlightsEn: ["Hands-on learning guidance", "Dataset exercises & dashboard review"],
    descId:
      "Berperan sebagai mentor dalam Microsoft Power BI Bootcamp di Ousean Digital School dengan pendekatan hands-on learning. Membantu peserta memahami proses analisis data dan pengembangan dashboard menggunakan Microsoft Power BI melalui materi praktis, latihan berbasis dataset, serta pendampingan selama proses pembelajaran.",
    descEn:
      "Served as a mentor for the Microsoft Power BI Bootcamp at Ousean Digital School using a hands-on learning approach. Guided participants through data analysis and dashboard development using Microsoft Power BI through practical materials, dataset-based exercises, and ongoing learning support.",
  },
  {
    id: "02",
    role: "Audio Checker",
    company: "Derma Aesthetics",
    location: "Remote",
    type: "Freelance",
    periodId: "April 2026 — Sekarang",
    periodEn: "April 2026 — Present",
    highlightsId: ["Quality Control (QC) transkripsi", "Validasi pelabelan & konsistensi dataset"],
    highlightsEn: ["Transcription Quality Control", "Label validation & dataset consistency"],
    descId:
      "Bertanggung jawab dalam melakukan pemeriksaan dan validasi hasil transkripsi audio guna memastikan akurasi, konsistensi, serta kesesuaian dengan pedoman proyek yang telah ditetapkan. Melakukan identifikasi terhadap kesalahan transkripsi, pelabelan, maupun ketidaksesuaian data melalui proses quality control (QC) yang sistematis untuk menjaga kualitas dataset.",
    descEn:
      "Responsible for reviewing and validating audio transcription results to ensure accuracy, consistency, and compliance with established project guidelines. Identified transcription errors, labeling issues, and data discrepancies through a systematic quality control (QC) process to maintain dataset quality.",
  },
  {
    id: "03",
    role: "Data Analyst & Digital Marketing Intern",
    company: "PT Gaivo Solusi Manajemen",
    location: "Tangerang, Indonesia",
    type: "Internship",
    periodId: "Februari — Juli 2026",
    periodEn: "February — July 2026",
    highlightsId: ["Google Search Console & GA4", "SEO & kontribusi TrafficSaaS"],
    highlightsEn: ["Google Search Console & GA4", "SEO monitoring & TrafficSaaS"],
    descId:
      "Berfokus pada analisis performa website menggunakan Google Search Console dan Google Analytics 4 untuk mengidentifikasi tren serta peluang optimasi berbasis data. Terlibat dalam pengelolaan konten SEO, riset keyword, dan monitoring performa artikel, sekaligus berkontribusi dalam pengembangan TrafficSaaS sebagai dashboard Web Analytics berbasis SaaS.",
    descEn:
      "Focused on analyzing website performance using Google Search Console and Google Analytics 4 to identify trends and data-driven optimization opportunities. Involved in SEO content management, keyword research, and article performance monitoring, while contributing to the development of TrafficSaaS.",
  },
  {
    id: "04",
    role: "Data Entry",
    company: "Mutu Fasyankes",
    location: "Tangerang, Indonesia",
    type: "Freelance · Web Portal",
    periodId: "April — Desember 2025",
    periodEn: "April — December 2025",
    highlightsId: ["~3.100 entri kepatuhan APD dokter", "Verifikasi portal web & selesai H-1"],
    highlightsEn: ["~3,100 doctors' PPE records", "Web portal verification & H-1 delivery"],
    descId:
      "Menangani input dan verifikasi berbasis website untuk 3.100 data kepatuhan APD tenaga medis ke portal Mutufasyankes Kemenkes. Membiasakan pengecekan dua kali terhadap kelengkapan dan konsistensi sebelum final submission agar memenuhi standar validasi portal tanpa revisi dan selalu selesai H-1 sebelum tenggat waktu.",
    descEn:
      "Performed website-based data entry and verification for 3,100 doctors' PPE compliance records on the Ministry of Health's Mutufasyankes portal. Applied a systematic double-checking routine before final submission to meet portal validation standards without revisions and completed reports one day before deadlines.",
  },
];

// Campus Organizations & Leadership (Clearly separated from paid employment)
// CodeHub period "2022 — 2023" preserved verbatim and flagged in audit notes.
export const ORGANIZATIONS = [
  {
    id: "01",
    role: "Badan Eksekutif Mahasiswa (BEM)",
    roleEn: "Student Executive Board (BEM)",
    name: "Staff Minat Bakat Departemen Pengembangan Kapasitas Mahasiswa BEM FASILKOM",
    nameEn: "Staff, Talent and Interests Division, Student Capacity Development Department, BEM FASILKOM",
    period: "Oktober - November 2025",
    periodEn: "October - November 2025",
    tags: ["Networking", "Communication", "Event Planning"],
    description:
      "Staff Acara Leadership Training Program dengan tema Katalisator Aksi: Gerakan Gagasan, Wujudkan Perubahan pada tanggal 14 - 15 November 2025: menyusun rundown, merancang games yang efektif, membantu persiapan teknis sebelum acara, serta mendukung koordinasi dan kelancaran pelaksanaan kegiatan yang berjumlah 90 peserta.",
    descriptionEn:
      "Served as Event Staff for the Leadership Training Program with the theme Katalisator Aksi: Gerakan Gagasan, Wujudkan Perubahan on November 14 - 15, 2025. Prepared the event rundown, designed effective games, assisted with technical preparations, and supported coordination and smooth event execution for 90 participants.",
    photos: [
      { src: "/optimized/img/ltppp.webp", original: "/img/ltppp.jpeg", caption: "Leadership Training Program 01" },
      { src: "/optimized/img/ltp.webp", original: "/img/ltp.jpeg", caption: "Leadership Training Program 02" },
      { src: "/optimized/img/ltpp.webp", original: "/img/ltpp.jpeg", caption: "Leadership Training Program 03" },
    ],
  },
  {
    id: "02",
    role: "Internship Organisasi Humanis",
    roleEn: "Humanis Organizational Internship",
    name: "Staff Divisi Pendidikan dan Pengembangan Wawasan",
    nameEn: "Staff, Education and Insight Development Division",
    period: "Juni - November 2024",
    periodEn: "June - November 2024",
    tags: ["Leadership", "Program Coordination", "Data Documentation"],
    description:
      "Selama periode magang, saya berperan aktif dalam menyusun laporan administrasi kegiatan dan notulensi rapat untuk mendukung efisiensi program kerja divisi.",
    descriptionEn:
      "During the internship period, I actively prepared activity administration reports and meeting minutes to support the efficiency of the division's work programs.",
    photos: [
      { src: "/optimized/img/ggg.webp", original: "/img/ggg.jpeg", caption: "Humanis Documentation 01" },
      { src: "/optimized/img/stud.webp", original: "/img/stud.jpeg", caption: "Humanis Documentation 02" },
      { src: "/optimized/img/adlaah.webp", original: "/img/adlaah.jpeg", caption: "Humanis Documentation 03" },
      { src: "/optimized/img/humanis.webp", original: "/img/humanis.jpeg", caption: "Humanis Documentation 04" },
      { src: "/optimized/img/hhh.webp", original: "/img/hhh.jpeg", caption: "Humanis Documentation 05" },
    ],
  },
  {
    id: "03",
    role: "CodeHub",
    roleEn: "CodeHub",
    name: "Staff Divisi Pendidikan dan Pengembangan Wawasan",
    nameEn: "Staff, Education and Insight Development Division",
    period: "2022 — 2023",
    periodEn: "2022 — 2023",
    tags: ["Networking", "Communication", "Event Management"],
    description:
      "Bertugas sebagai Koordinator Divisi Acara dalam kegiatan Seminar Code Summit dengan tema Menuju Masa Depan Kolaboratif: AI Sebagai Pendukung, Bukan Ancaman yang diselenggarakan di Universitas Esa Unggul Kampus Tangerang pada tanggal 9 Juli 2025, memimpin tim dalam perencanaan konsep dan eksekusi teknis seminar hybrid dengan lebih dari 100 peserta, memastikan koordinasi tim, kesiapan teknis, dan kelancaran operasional acara.",
    descriptionEn:
      "Served as Event Division Coordinator for the Code Summit Seminar with the theme Menuju Masa Depan Kolaboratif: AI Sebagai Pendukung, Bukan Ancaman, held at Universitas Esa Unggul Tangerang Campus on July 9, 2025. Led the team in planning the concept and technical execution of a hybrid seminar with more than 100 participants, ensuring team coordination, technical readiness, and smooth event operations.",
    photos: [
      { src: "/optimized/img/codesummit.webp", original: "/img/codesummit.jpeg", caption: "Code Summit Seminar 01" },
      { src: "/optimized/img/peserta.webp", original: "/img/peserta.jpeg", caption: "Code Summit Seminar 02" },
      { src: "/optimized/img/ms.webp", original: "/img/ms.jpeg", caption: "Code Summit Seminar 03" },
      { src: "/optimized/img/anu.webp", original: "/img/anu.jpeg", caption: "Code Summit Seminar 04" },
    ],
  },
];

// Logically grouped skills connected directly to verified project evidence (no percentage bars).
export const SKILL_GROUPS = [
  {
    id: "analytics",
    titleId: "Data Analytics",
    titleEn: "Data Analytics",
    subtitleId: "Pengolahan, pembersihan, querying, dan pelaporan data bisnis.",
    subtitleEn: "Data preparation, querying, cleansing, visualization, and reporting.",
    skills: [
      {
        name: "Microsoft Excel",
        purposeId: "Pivot Tables, validasi data, & persiapan dataset penjualan.",
        purposeEn: "Pivot Tables, dataset formatting, and sales exploration.",
        projectIds: ["02", "05"],
        evidenceId: "FMCG Sales Analysis & WiFi Financial Prep",
        evidenceEn: "FMCG Sales Analysis & WiFi Financial Prep",
      },
      {
        name: "SQL (JOIN & CTE)",
        purposeId: "Agregasi transaksi, subquery, dan penarikan insight spesifik.",
        purposeEn: "Transactional aggregation, subqueries, and insight extraction.",
        projectIds: ["02", "06"],
        evidenceId: "KarirNex SQL Queries & TrafficSaaS",
        evidenceEn: "KarirNex SQL Queries & TrafficSaaS",
      },
      {
        name: "Power BI (DAX & Power Query)",
        purposeId: "Pemodelan keuangan, ukuran dinamis DAX, & monitoring piutang.",
        purposeEn: "Financial data modeling, dynamic DAX measures, & receivables tracking.",
        projectIds: ["05"],
        evidenceId: "Financial Recap: WiFi Business",
        evidenceEn: "Financial Recap: WiFi Business",
      },
      {
        name: "Google Looker Studio",
        purposeId: "Dashboard penjualan multi-kanal & pemantauan KPI berbasis cloud.",
        purposeEn: "Multi-channel sales dashboards & cloud KPI reporting.",
        projectIds: ["02"],
        evidenceId: "FMCG Sales Analysis Dashboard",
        evidenceEn: "FMCG Sales Analysis Dashboard",
      },
      {
        name: "Tableau",
        purposeId: "Pemetaan spasial & analisis tren historis dataset publik.",
        purposeEn: "Spatial mapping and historical trend exploration.",
        projectIds: ["04"],
        evidenceId: "Indonesia Earthquake Visualization",
        evidenceEn: "Indonesia Earthquake Visualization",
      },
      {
        name: "Data Cleaning & Business Reporting",
        purposeId: "Standardisasi format, quality control, dan ringkasan insight.",
        purposeEn: "Format standardization, quality control, and structured insights.",
        projectIds: ["05", "02", "04"],
        evidenceId: "WiFi Recap, FMCG & Earthquake Catalog",
        evidenceEn: "WiFi Recap, FMCG & Earthquake Catalog",
      },
      {
        name: "GSC & Google Analytics 4",
        purposeId: "Analisis performa pencarian organik, klik, dan perilaku pengunjung web.",
        purposeEn: "Organic search performance, keyword monitoring, and web behavior analysis.",
        projectIds: ["06"],
        evidenceId: "PT Gaivo Internship & TrafficSaaS",
        evidenceEn: "PT Gaivo Internship & TrafficSaaS",
      },
    ],
  },
  {
    id: "uiux",
    titleId: "UI/UX & Produk Digital",
    titleEn: "UI/UX & Digital Product",
    subtitleId: "Merancang struktur informasi agar data dan fitur mudah dipahami pengguna.",
    subtitleEn: "Designing calm visual hierarchy so complex data and flows stay intuitive.",
    skills: [
      {
        name: "Figma",
        purposeId: "Wireframing, card-based visual hierarchy, & high-fidelity prototyping.",
        purposeEn: "Wireframing, card-based hierarchy, & interactive prototyping.",
        projectIds: ["03"],
        evidenceId: "Luxwellness Vitamin Shop Prototype",
        evidenceEn: "Luxwellness Vitamin Shop Prototype",
      },
      {
        name: "UI/UX & Interface Design",
        purposeId: "Menyederhanakan alur aplikasi analitik dan formulir operasional.",
        purposeEn: "Simplifying analytical dashboards and operational web flows.",
        projectIds: ["03", "06", "07"],
        evidenceId: "Luxwellness, TrafficSaaS & Billflow",
        evidenceEn: "Luxwellness, TrafficSaaS & Billflow",
      },
      {
        name: "Digital Product Thinking",
        purposeId: "Menjembatani kebutuhan bisnis operasional menjadi fitur yang terstruktur.",
        purposeEn: "Translating operational bottlenecks into clear digital workflows.",
        projectIds: ["06", "07"],
        evidenceId: "TrafficSaaS & Billflow",
        evidenceEn: "TrafficSaaS & Billflow",
      },
    ],
  },
  {
    id: "development",
    titleId: "Pengembangan Web",
    titleEn: "Development",
    subtitleId: "Teknologi web yang pernah digunakan dalam proyek portofolio dan aplikasi.",
    subtitleEn: "Web technologies applied across portfolio builds and internal web apps.",
    skills: [
      {
        name: "React & Next.js",
        purposeId: "Antarmuka web interaktif, dashboard UI, & arsitektur App Router.",
        purposeEn: "Interactive web interfaces, dashboard UI, & App Router builds.",
        projectIds: ["06", "07"],
        evidenceId: "TrafficSaaS, Billflow & Portfolio",
        evidenceEn: "TrafficSaaS, Billflow & Portfolio",
      },
      {
        name: "Three.js",
        purposeId: "Elemen visual interaktif 3D ringan di browser.",
        purposeEn: "Lightweight interactive 3D elements in the browser.",
        projectIds: ["06"],
        evidenceId: "Portfolio Interactive Canvas",
        evidenceEn: "Portfolio Interactive Canvas",
      },
      {
        name: "Laravel & Blade",
        purposeId: "Pengembangan web berbasis MVC dan templating Blade pada proyek sebelumnya.",
        purposeEn: "MVC web structure and Blade templating from earlier portfolio builds.",
        projectIds: [],
        evidenceId: "Earlier Web Foundations (VSCode)",
        evidenceEn: "Earlier Web Foundations (VSCode)",
      },
      {
        name: "PostgreSQL & Prisma ORM",
        purposeId: "Pemodelan relasi database tagihan, rekonsiliasi, & analitik.",
        purposeEn: "Relational schema modeling for billing, reconciliation, & analytics.",
        projectIds: ["06", "07"],
        evidenceId: "Billflow & TrafficSaaS",
        evidenceEn: "Billflow & TrafficSaaS",
      },
    ],
  },
];

// All 7 original certificates preserved verbatim.
export const CERTIFICATES = [
  {
    id: "01",
    title: "Sertifikat Internship Humanis",
    issuer: "Universitas Esa Unggul",
    date: "Juni - November 2024",
    image: "/optimized/doc/SERTIFIKAT_INTERNSHIP_HUMANIS.webp",
    link: "https://drive.google.com/file/d/1Etu6LJEYYkvSIbUDG_WIat21geeRAFo9/view?usp=sharing",
    isExternal: true,
    tags: ["Leadership", "Program Coordination", "Data Documentation"],
  },
  {
    id: "02",
    title: "Sertifikat Panitia Code Summit",
    issuer: "Universitas Esa Unggul",
    date: "9 Juli 2025",
    image: "/optimized/doc/Panitia_Code_Summit.webp",
    link: "https://drive.google.com/file/d/1hHYr3tzwKTxARACMm7jtd3LIyYHumsgK/view?usp=sharing",
    isExternal: true,
    tags: ["Leadership", "Critical Thinking", "Team Collaboration"],
  },
  {
    id: "03",
    title: "Sertifikat Bootcamp Data Analyst Pakai Excel, SQL, & Persiapan Kerja",
    issuer: "Karirnex by PT Ebiz Karisma Internasional",
    date: "25, 27, & 29 November 2025",
    image: "/optimized/doc/sertifk.webp",
    link: "https://drive.google.com/file/d/1R8ohVGVm5138ndlixv0gEbQRlIrPNC-G/view?usp=sharing",
    isExternal: true,
    tags: ["Data Analysis", "SQL Querying", "Excel Analytics", "Business Reporting"],
  },
  {
    id: "04",
    title: "Sertifikat Panitia Leadership Training Program",
    issuer: "Universitas Esa Unggul",
    date: "14 - 15 November 2025",
    image: "/optimized/doc/LTP.webp",
    link: "https://drive.google.com/file/d/1Mdw6vIYV4qs90Q3fDcVxjbC301G0I9Ag/view?usp=sharing",
    isExternal: true,
    tags: ["Event Management", "Team Coordination", "Leadership"],
  },
  {
    id: "05",
    title: "Sertifikat Bootcamp Data Analyst dengan SQL, Python, Google Looker Studio",
    issuer: "Karirnex by PT Ebiz Karisma Internasional",
    date: "19, 21, & 23 Januari 2026",
    image: "/optimized/doc/sertif.webp",
    link: "https://drive.google.com/file/d/1_Aa6-bFERojOh4edYSB-wSAnUTUSdZpd/view?usp=sharing",
    isExternal: true,
    tags: ["SQL", "Python", "Google Looker Studio", "Dashboard Development"],
  },
  {
    id: "06",
    title: "Sertifikat Staff Minat Bakat BEM FASILKOM",
    issuer: "BEM FASILKOM — Universitas Esa Unggul",
    date: "Periode 2024/2025",
    image: "/optimized/doc/SERTIFIKAT_STAFF_MINAT_BAKAT_BEM_FASILKOM.webp",
    link: "/doc/SERTIFIKAT_STAFF_MINAT_BAKAT_BEM_FASILKOM.jpeg",
    isExternal: false,
    tags: ["Student Organization", "BEM FASILKOM"],
  },
  {
    id: "07",
    title: "Sertifikat Penyelesaian Program Magang",
    issuer: "PT Gaivo Solusi Manajemen",
    date: "2 Februari - 12 Juli 2026",
    image: "/optimized/doc/SERTIFIKAT_MAGANG_GAIVO.webp",
    link: "/doc/SERTIFIKAT_MAGANG_GAIVO.jpg",
    isExternal: false,
    tags: ["Internship", "Website Analytics", "Workplace Learning"],
  },
];
