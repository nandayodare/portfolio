// Single source of truth for Firnanda Amalia's portfolio content.
// All original records, dates, facts, assets, and external links are preserved faithfully.

export const PALETTE = {
  americano: "#1A0F0A",
  inferno: "#400E0E",
  pine: "#223631",
  porcelain: "#F0EAE1",
};

export const SECTION_ORDER = [
  { id: "home", bg: "#1E302B", tone: "dark" },
  { id: "about", bg: "#223631", tone: "dark" },
  { id: "tools", bg: "#1C2D28", tone: "dark" },
  { id: "brand", bg: "#232F2B", tone: "dark" },
  { id: "projects", bg: "#223631", tone: "dark" },
  { id: "experience", bg: "#1B2B27", tone: "dark" },
  { id: "organizations", bg: "#1C2925", tone: "dark" },
  { id: "certificates", bg: "#223631", tone: "dark" },
  { id: "contact", bg: "#202A27", tone: "dark" },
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
  heroPortrait: "/optimized/img/ipusnas.webp",
  heroPortraitOriginal: "/img/ipusnas.jpeg",
  lanyardPortrait: "/optimized/img/cantik.webp",
  lanyardPortraitOriginal: "/img/cantik.jpeg",
  bioId:
    "adalah mahasiswi Sistem Informasi di Universitas Esa Unggul yang memiliki ketertarikan pada Data Analysis dan Business Intelligence. Ia telah menyelesaikan internship di PT Gaivo Solusi Manajemen, dengan pengalaman dalam website analytics dan digital marketing. Ia juga menjadi Power BI Bootcamp Mentor serta memiliki pengalaman dalam data entry dan audio quality checking. Melalui organisasi dan kepanitiaan kampus, ia mengembangkan kemampuan teamwork dan coordination. Keterampilan teknisnya meliputi SQL, Excel, Power BI, Tableau, Looker Studio, Google Search Console, dan Google Analytics 4. Ia terus mengembangkan kemampuan dalam data analysis dan business intelligence.",
  bioEn:
    "is an Information Systems student at Universitas Esa Unggul with an interest in Data Analysis and Business Intelligence. She completed an internship at PT Gaivo Solusi Manajemen, where she worked on website analytics and digital marketing. She also works as a Power BI Bootcamp Mentor and has experience in data entry and audio quality checking. Through campus organizations and event committees, she has developed teamwork and coordination skills. Her technical skills include SQL, Excel, Power BI, Tableau, Looker Studio, Google Search Console, and Google Analytics 4. She continues to develop her skills in data analysis and business intelligence.",
};

// All 7 original projects preserved.
// Visual hierarchy prioritizes: 1) Financial Recap: WiFi Business, 2) FMCG Sales Analysis Dashboard, 3) TrafficSaaS.
export const PROJECTS = [
  {
    id: "05",
    featured: true,
    featuredRank: "01",
    title: "Financial Recap: WiFi Business",
    titleEn: "Financial Recap: WiFi Business",
    category: "Management // Finance // Power BI",
    categoryEn: "Management // Finance // Power BI",
    date: "2026",
    dateEn: "2026",
    desc: "Transformasi pelaporan keuangan iuran WiFi dari catatan manual ke Dashboard Interaktif Power BI untuk 116 pelanggan.",
    descEn:
      "Transformed WiFi subscription financial reporting from manual records into an interactive Power BI dashboard for 116 customers.",
    fullDesc:
      "Membangun ekosistem monitoring keuangan real-time yang mengintegrasikan data pendapatan bulanan, status pelunasan, dan manajemen piutang dengan visualisasi modern menggunakan Power BI.",
    fullDescEn:
      "Built a real-time financial monitoring system integrating monthly revenue, payment status, and receivables management using modern Power BI visualizations.",
    challenge:
      "Kesulitan dalam mengidentifikasi prioritas penagihan karena data pelanggan yang tersebar, serta risiko selisih perhitungan piutang kumulatif hingga jutaan rupiah.",
    challengeEn:
      "Identifying collection priorities was difficult because customer data was scattered, with the risk of cumulative receivables calculation differences reaching millions of rupiah.",
    solution:
      "Implementasi Power BI Desktop dengan pembersihan data (Power Query) untuk standarisasi format mata uang (Rp) dan pembuatan DAX Measures untuk menghitung pendapatan dinamis per bulan serta total saldo piutang tertahan.",
    solutionEn:
      "Implemented Power BI Desktop with data cleansing through Power Query to standardize currency formatting (Rp), along with DAX measures for dynamic monthly revenue and total outstanding receivables.",
    achievements: [
      "Visual Priority System: Mengidentifikasi daftar 'Top Penunggak' secara instan melalui Stacked Bar Chart untuk mempercepat proses penagihan.",
      "Operational Health Check: Rasio pelunasan terpantau secara persentase (93.1% Lunas) memudahkan pengambilan keputusan arus kas.",
      "Modern UI/UX: Menerapkan desain Dark Theme dengan rounded corners dan shadow untuk meningkatkan keterbacaan data bagi pengurus layanan.",
    ],
    achievementsEn: [
      "Visual Priority System: Instantly identified the 'Top Delinquents' through a stacked bar chart to accelerate collection efforts.",
      "Operational Health Check: Monitored the payment completion rate as a percentage (93.1% Paid) to support cash flow decisions.",
      "Modern UI/UX: Applied a dark theme with rounded corners and shadows to improve data readability for service administrators.",
    ],
    tech: ["Power BI", "DAX", "Power Query", "Data Visualization", "Financial Reporting"],
    image: "/optimized/img/wifi.webp",
    originalImage: "/img/wifi.png",
    metricHighlightId: "116 Pelanggan · 93.1% Lunas",
    metricHighlightEn: "116 Customers · 93.1% Paid",
    toneColor: PALETTE.inferno,
  },
  {
    id: "02",
    featured: true,
    featuredRank: "02",
    title: "FMCG Sales Analysis Dashboard",
    titleEn: "FMCG Sales Analysis Dashboard",
    category: "Data Analyst // Google Looker Studio",
    categoryEn: "Data Analyst // Google Looker Studio",
    date: "Feb 2026",
    dateEn: "Feb 2026",
    desc: "Transformasi ribuan baris data transaksi FMCG menjadi dashboard interaktif di Google Looker Studio.",
    descEn:
      "Transformed thousands of FMCG transaction records into an interactive dashboard using Google Looker Studio.",
    fullDesc:
      "Menganalisis tren profit dan performa wilayah menggunakan dataset penjualan barang konsumsi tahun 2025.",
    fullDescEn:
      "Analyzed profit trends and regional performance using a 2025 consumer goods sales dataset.",
    challenge:
      "Dataset mentah sangat berantakan dan berjumlah ribuan baris, menyulitkan penarikan kesimpulan wilayah mana yang paling profitable.",
    challengeEn:
      "The raw dataset was highly unstructured and contained thousands of rows, making it difficult to determine which regions were the most profitable.",
    solution:
      "Menggunakan SQL untuk querying data spesifik, lalu Power Query di Excel untuk otomatisasi Data Cleansing sebelum dihubungkan ke Looker Studio.",
    solutionEn:
      "Used SQL to query specific data, then applied Power Query in Excel to automate data cleansing before connecting the dataset to Looker Studio.",
    achievements: [
      "Efficient Data Querying: Optimasi pengambilan data menggunakan SQL untuk efisiensi proses.",
      "Interactive Dashboard: Stakeholder dapat memantau performa bisnis secara cepat dan akurat.",
      "Monthly Automation: Sistem otomatis update data tanpa perlu pengerjaan ulang dari nol.",
    ],
    achievementsEn: [
      "Efficient Data Querying: Optimized data retrieval using SQL to improve process efficiency.",
      "Interactive Dashboard: Enabled stakeholders to monitor business performance quickly and accurately.",
      "Monthly Automation: Automated data updates without requiring the process to be rebuilt from scratch.",
    ],
    tech: ["SQL", "Looker Studio", "Excel", "Power Query"],
    image: "/optimized/img/karirnex.webp",
    originalImage: "/img/karirnex.jpeg",
    file: "/doc/Portofolio Bootcamp Data Analyst Firnanda Amalia.pdf",
    metricHighlightId: "Termasuk Laporan PDF",
    metricHighlightEn: "Includes PDF Report",
    toneColor: PALETTE.inferno,
  },
  {
    id: "06",
    featured: true,
    featuredRank: "03",
    title: "TrafficSaaS - SEO Analytics Dashboard",
    titleEn: "TrafficSaaS - SEO Analytics Dashboard",
    category: "Data Analytics // SEO // Web Analytics",
    categoryEn: "Data Analytics // SEO // Web Analytics",
    date: "2026",
    dateEn: "2026",
    desc: "Pengembangan dashboard Web Analytics berbasis SaaS yang mengintegrasikan Google Search Console dan Google Analytics 4 untuk analisis performa website.",
    descEn:
      "Developed a SaaS-based Web Analytics dashboard integrating Google Search Console and Google Analytics 4 for website performance analysis.",
    fullDesc:
      "Mengembangkan TrafficSaaS sebagai Dashboard Web Analytics berbasis SaaS untuk mengintegrasikan data Google Search Console dan Google Analytics 4 dalam satu platform analitik terpadu. Sistem memanfaatkan Google Cloud Platform dan OAuth 2.0 untuk menghubungkan layanan Google, kemudian mengambil, memvalidasi, mengolah, dan menggabungkan data performa pencarian serta perilaku pengguna sebelum disajikan melalui dashboard analytics. Platform ini dirancang untuk mendukung monitoring, evaluasi performa website, analisis SEO, dan pengambilan keputusan berbasis data.",
    fullDescEn:
      "Developed TrafficSaaS as a SaaS-based Web Analytics Dashboard to integrate Google Search Console and Google Analytics 4 into a unified analytics platform. The system uses Google Cloud Platform and OAuth 2.0 to connect with Google services, then retrieves, validates, processes, and combines search performance and user behavior data before presenting them through the analytics dashboard. The platform was designed to support website monitoring, performance evaluation, SEO analysis, and data-driven decision-making.",
    challenge:
      "Data performa website tersebar pada Google Search Console dan Google Analytics 4 dengan struktur serta fokus analisis yang berbeda. Pengguna perlu berpindah antar platform, menyesuaikan periode data, serta menggabungkan dan menginterpretasikan informasi secara manual untuk memperoleh gambaran performa website secara menyeluruh.",
    challengeEn:
      "Website performance data was spread across Google Search Console and Google Analytics 4, with different data structures and analytical perspectives. Users had to switch between platforms, align reporting periods, and manually combine and interpret the information to obtain a comprehensive view of website performance.",
    solution:
      "Mengembangkan TrafficSaaS dengan integrasi Google Search Console API dan Google Analytics Data API melalui OAuth 2.0 dan Google Cloud Platform. Data diambil secara otomatis, diproses melalui validasi, transformasi, penggabungan, dan agregasi, kemudian dikelola dalam PostgreSQL dan disajikan melalui KPI, grafik, tabel, serta tren performa dalam satu dashboard analytics.",
    solutionEn:
      "Developed TrafficSaaS by integrating Google Search Console API and Google Analytics Data API through OAuth 2.0 and Google Cloud Platform. Data is retrieved automatically, processed through validation, transformation, combination, and aggregation, then managed in PostgreSQL and presented through KPIs, charts, tables, and performance trends in a unified analytics dashboard.",
    achievements: [
      "API Integration: Berhasil mengintegrasikan Google Search Console API dan Google Analytics Data API (GA4) ke dalam satu sistem analitik terpusat.",
      "Unified Analytics: Menggabungkan data performa pencarian dan perilaku pengguna untuk memberikan gambaran website yang lebih menyeluruh.",
      "Dashboard Analytics: Menyajikan KPI, ringkasan pertumbuhan, SEO Health Score, Performance Overview, serta tren performa dalam satu dashboard.",
      "Automated Data Processing: Mengotomatisasi proses pengambilan, validasi, pengolahan, dan penyajian data dari layanan Google.",
    ],
    achievementsEn: [
      "API Integration: Successfully integrated Google Search Console API and Google Analytics Data API (GA4) into a centralized analytics system.",
      "Unified Analytics: Combined search performance and user behavior data to provide a more comprehensive view of website performance.",
      "Dashboard Analytics: Presented KPIs, growth summaries, SEO Health Score, Performance Overview, and performance trends in a unified dashboard.",
      "Automated Data Processing: Automated data retrieval, validation, processing, and presentation from Google services.",
    ],
    tech: [
      "Next.js",
      "Google Search Console API",
      "Google Analytics Data API",
      "Google OAuth 2.0",
      "Google Cloud Platform",
      "PostgreSQL",
      "Prisma ORM",
    ],
    image: "/optimized/img/traffic-saas.webp",
    originalImage: "/img/traffic-saas.png",
    link: "https://traffic-saas-woad.vercel.app/en",
    metricHighlightId: "GSC + GA4 · Live SaaS",
    metricHighlightEn: "GSC + GA4 · Live SaaS",
    toneColor: PALETTE.americano,
  },
  // Remaining 4 projects (archive grid, fully accessible)
  {
    id: "07",
    featured: false,
    title: "Billflow - Subscription Billing & Reconciliation",
    titleEn: "Billflow - Subscription Billing & Reconciliation",
    category: "FULL-STACK WEB APP // WIFI BUSINESS MANAGEMENT",
    categoryEn: "FULL-STACK WEB APP // WIFI BUSINESS MANAGEMENT",
    date: "2026",
    dateEn: "2026",
    desc: "Aplikasi web internal untuk membantu pengusaha WiFi mengelola pelanggan berlangganan, tagihan bulanan, pembayaran, rekonsiliasi kas, dan tunggakan pelanggan.",
    descEn:
      "An internal web application that helps WiFi business owners manage subscribers, monthly billing, payments, cash reconciliation, and customer arrears.",
    fullDesc:
      "BILLFLOW merupakan aplikasi web internal yang dirancang untuk membantu pengusaha WiFi mengelola operasional bisnis internet berlangganan. Sistem mengintegrasikan pengelolaan pelanggan dan paket WiFi, penerbitan invoice bulanan, pencatatan pembayaran, alokasi pembayaran berbasis Strict FIFO, serta rekonsiliasi penerimaan kas melalui transfer dan tunai. Aplikasi ini juga menyediakan simulasi alokasi pembayaran sebelum transaksi disimpan, buku besar untuk penelusuran transaksi, monitoring tunggakan pelanggan, serta generator template pesan WhatsApp untuk mendukung proses penagihan. Pengelolaan operasional dilengkapi akses berbasis peran OWNER, ADMIN, dan CASHIER serta AuditLog untuk mencatat perubahan data.",
    fullDescEn:
      "BILLFLOW is an internal web application designed to help WiFi business owners manage subscription-based internet operations. The system integrates customer and WiFi package management, monthly invoice generation, payment recording, Strict FIFO payment allocation, and cash reconciliation for bank transfers and cash payments. It also provides payment allocation simulations before transactions are saved, a ledger for transaction tracking, customer arrears monitoring, and WhatsApp message templates to support collection activities. Operations are supported by OWNER, ADMIN, and CASHIER role-based access and AuditLog records for tracking data changes.",
    challenge:
      "Pengelolaan usaha WiFi berlangganan melibatkan berbagai proses yang saling berkaitan, mulai dari pendataan pelanggan, pengelolaan paket WiFi, penerbitan tagihan bulanan, pencatatan pembayaran, hingga rekonsiliasi penerimaan kas. Ketika proses tersebut dikelola secara terpisah, pengusaha WiFi dapat mengalami kesulitan dalam memantau status pembayaran pelanggan, menelusuri tunggakan lintas periode, serta mencocokkan transaksi transfer maupun tunai dengan penerimaan aktual.",
    challengeEn:
      "Managing a subscription-based WiFi business involves interconnected processes, including customer records, WiFi package management, monthly billing, payment recording, and cash reconciliation. When these processes are handled separately, WiFi business owners may face difficulties monitoring customer payment statuses, tracking overdue balances across billing periods, and matching transfer and cash transactions with actual receipts.",
    solution:
      "Mengembangkan BILLFLOW sebagai aplikasi web internal untuk membantu pengusaha WiFi mengelola operasional pelanggan berlangganan. Sistem mengintegrasikan pengelolaan pelanggan dan paket WiFi, penerbitan invoice bulanan, alokasi pembayaran menggunakan metode Strict FIFO, serta simulasi alokasi sebelum transaksi disimpan. BILLFLOW juga menyediakan pencatatan penerimaan kas melalui kanal transfer dan tunai, rekonsiliasi pembayaran, monitoring piutang, buku besar, serta generator template pesan WhatsApp untuk mendukung tindak lanjut pelanggan yang menunggak.",
    solutionEn:
      "Developed BILLFLOW as an internal web application to help WiFi business owners manage subscription operations. The system integrates customer and WiFi package management, monthly invoice generation, Strict FIFO payment allocation, and payment allocation simulations before transactions are saved. BILLFLOW also provides transfer and cash receipt recording, payment reconciliation, receivables monitoring, a transaction ledger, and WhatsApp message templates to support follow-ups with overdue customers.",
    achievements: [
      "Automated Billing: Mengembangkan proses penerbitan invoice bulanan bagi pelanggan WiFi aktif dengan menyimpan snapshot harga paket untuk menjaga konsistensi histori tagihan.",
      "Strict FIFO Allocation: Mengimplementasikan simulasi alokasi pembayaran berdasarkan periode tagihan WiFi tertua yang belum lunas sebelum transaksi disimpan.",
      "Cash Reconciliation & Audit: Menyediakan verifikasi penerimaan pembayaran melalui transfer dan tunai dengan status Belum Diverifikasi, Sesuai, dan Terdapat Selisih, serta pencatatan AuditLog.",
      "Receivables Management: Mengembangkan monitoring tunggakan pelanggan berdasarkan periode keterlambatan, generator template pesan WhatsApp, dan pencatatan aktivitas follow-up.",
    ],
    achievementsEn: [
      "Automated Billing: Implemented monthly invoice generation for active WiFi subscribers with package price snapshots to preserve billing history consistency.",
      "Strict FIFO Allocation: Implemented payment allocation simulations based on the oldest outstanding WiFi billing period before transactions are saved.",
      "Cash Reconciliation & Audit: Provided transfer and cash receipt verification with Pending Verification, Matched, and Discrepancy statuses, supported by AuditLog records.",
      "Receivables Management: Developed customer overdue monitoring based on outstanding periods, WhatsApp message templates, and follow-up activity records.",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript 5",
      "Tailwind CSS v4",
      "shadcn/ui",
      "PostgreSQL",
      "Prisma ORM v7",
      "NextAuth v5",
      "Zod",
      "Recharts",
    ],
    image: "/optimized/img/billflow.webp",
    originalImage: "/img/billflow.png",
    video: "/videos/billflow.mp4",
    videoPoster: "/optimized/img/billflow.webp",
    toneColor: PALETTE.americano,
  },
  {
    id: "01",
    featured: false,
    title: "Medical Data Entry Management",
    titleEn: "Medical Data Entry Management",
    category: "Work Exp // Freelance",
    categoryEn: "Work Exp // Freelance",
    date: "Apr - Des 2025",
    dateEn: "Apr - Dec 2025",
    desc: "Pengelolaan input dan verifikasi data kepatuhan APD untuk 3.100 dokter ke portal Mutufasyankes Kemenkes.",
    descEn:
      "Managed the input and verification of PPE compliance data for 3,100 doctors through the Ministry of Health's Mutu Fasyankes portal.",
    fullDesc:
      "Bertanggung jawab penuh atas akurasi data medis skala besar. Mengelola migrasi data dari format manual ke sistem digital nasional dengan standar validasi ketat.",
    fullDescEn:
      "Responsible for the accuracy of large-scale medical data. Managed data migration from manual formats to a national digital system under strict validation standards.",
    challenge:
      "Menjaga presisi data di tengah volume tinggi (3.100 entri) agar sesuai dengan standar validasi portal Kemenkes Mutu Fasyankes, di mana kesalahan kecil bisa menghambat penilaian mutu puskesmas.",
    challengeEn:
      "Maintaining data precision across a high volume of records (3,100 entries) while meeting the validation standards of the Ministry of Health's Mutu Fasyankes portal, where minor errors could affect health center quality assessments.",
    solution:
      "Mengatur manajemen waktu sehingga laporan selalu selesai H-1 sebelum tenggat waktu.",
    solutionEn:
      "Applied time management strategies to consistently complete reports one day before the deadline.",
    achievements: [
      "National System Compliance: 100% data terintegrasi sukses sesuai standar akreditasi.",
      "Precision at Scale: Berhasil mengelola 3.100 entri medis dengan tingkat zero-error.",
      "Operational Efficiency: Mengoptimalkan durasi pelaporan dari manual ke digital secara sistematis.",
    ],
    achievementsEn: [
      "National System Compliance: Successfully integrated 100% of the data according to accreditation standards.",
      "Precision at Scale: Successfully managed 3,100 medical entries with a zero-error rate.",
      "Operational Efficiency: Systematically optimized the reporting process from manual to digital.",
    ],
    tech: ["Excel", "System Compliance", "Data Audit"],
    image: "/optimized/img/mtuu.webp",
    originalImage: "/img/mtuu.png",
    toneColor: PALETTE.pine,
  },
  {
    id: "03",
    featured: false,
    title: "Luxwellness Vitamin Shop Prototype",
    titleEn: "Luxwellness Vitamin Shop Prototype",
    category: "UI/UX Design // Figma",
    categoryEn: "UI/UX Design // Figma",
    date: "2025",
    dateEn: "2025",
    desc: "Perancangan prototype toko vitamin online dengan konsep clean design dan navigasi user-centered.",
    descEn:
      "Designed an online vitamin store prototype with a clean design concept and user-centered navigation.",
    fullDesc:
      "Membangun High-Fidelity prototype yang fokus pada kemudahan navigasi belanja suplemen bagi user.",
    fullDescEn:
      "Built a high-fidelity prototype focused on making supplement shopping navigation easier for users.",
    challenge:
      "Informasi nutrisi vitamin sangat padat teks. Tantangannya adalah menyajikan info tersebut agar tetap enak dibaca di layar smartphone.",
    challengeEn:
      "Vitamin nutrition information was highly text-heavy. The challenge was to present the information in a readable and accessible way on smartphone screens.",
    solution:
      "Menerapkan Card-Based Design dan Visual Hierarchy yang kuat di Figma untuk menonjolkan info penting tanpa membuat layout terlihat sumpek.",
    solutionEn:
      "Applied card-based design and strong visual hierarchy in Figma to highlight important information without making the layout feel cluttered.",
    achievements: [
      "High-Fidelity Prototype: Simulasi aplikasi interaktif yang terasa nyata di Figma.",
      "User-Centered Layout: Memudahkan navigasi user dalam memilih kategori suplemen.",
      "Responsive Design: Konsistensi tampilan di berbagai ukuran layar smartphone.",
    ],
    achievementsEn: [
      "High-Fidelity Prototype: Created an interactive application simulation in Figma.",
      "User-Centered Layout: Simplified navigation for users when choosing supplement categories.",
      "Responsive Design: Maintained visual consistency across different smartphone screen sizes.",
    ],
    tech: ["Figma", "UI Design", "Prototyping"],
    image: "/optimized/img/luxwellness.webp",
    originalImage: "/img/luxwellness.png",
    video: "/videos/figma.mp4",
    videoPoster: "/optimized/img/luxwellness.webp",
    toneColor: PALETTE.inferno,
  },
  {
    id: "04",
    featured: false,
    title: "Indonesia Earthquake Visualization",
    titleEn: "Indonesia Earthquake Visualization",
    category: "Data Visualization // Tableau",
    categoryEn: "Data Visualization // Tableau",
    date: "2025",
    dateEn: "2025",
    desc: "Visualisasi peta interaktif riwayat gempa Indonesia menggunakan dataset Kaggle (BMKG & USGS).",
    descEn:
      "Created an interactive map visualization of Indonesian earthquake history using a Kaggle dataset (BMKG & USGS).",
    fullDesc:
      "Mengolah ribuan koordinat dan magnitudo gempa menjadi pola bencana yang mudah dibaca secara spasial.",
    fullDescEn:
      "Processed thousands of earthquake coordinates and magnitudes into spatial patterns that are easier to interpret.",
    challenge:
      "Format data BMKG & USGS sering berubah. Ribuan baris koordinat mentah sulit dipahami tanpa visualisasi peta yang akurat.",
    challengeEn:
      "BMKG and USGS data formats often vary. Thousands of raw coordinate records are difficult to interpret without accurate map visualization.",
    solution:
      "Standardisasi koordinat dan magnitudo (Data Cleaning), lalu membangun interactive dashboard dengan fitur filter tahun dan lokasi satu kali klik.",
    solutionEn:
      "Standardized coordinates and magnitudes through data cleaning, then built an interactive dashboard with one-click year and location filters.",
    achievements: [
      "Interactive Mapping: Pemetaan titik gempa dengan kode warna kedalaman (dangkal/dalam).",
      "Annual Trend Analysis: Grafik frekuensi gempa tahunan yang menunjukkan pergerakan data secara jelas.",
      "Statistical Insight: Visualisasi distribusi magnitudo untuk identifikasi wilayah risiko tinggi.",
    ],
    achievementsEn: [
      "Interactive Mapping: Mapped earthquake points using color coding for depth (shallow/deep).",
      "Annual Trend Analysis: Visualized annual earthquake frequency to clearly show data patterns.",
      "Statistical Insight: Visualized magnitude distribution to identify higher-risk areas.",
    ],
    tech: ["Tableau", "Kaggle Dataset", "Data Cleaning"],
    image: "/optimized/img/tableuu.webp",
    originalImage: "/img/tableuu.png",
    video: "/videos/kaggle.mp4",
    videoPoster: "/optimized/img/tableuu.webp",
    toneColor: PALETTE.pine,
  },
];

// All 4 work experiences ordered strictly reverse-chronologically.
// Employment dates preserved; Audio Checker ID aligned with EN ("April 2026 — Sekarang").
export const EXPERIENCES = [
  {
    id: "01",
    role: "Power BI Bootcamp Mentor",
    company: "OUSEAN DIGITAL SCHOOL",
    location: "",
    type: "Mentor",
    periodId: "Juni 2026 — Sekarang",
    periodEn: "June 2026 — Present",
    descId:
      "Berperan sebagai mentor dalam Microsoft Power BI Bootcamp di Ousean Digital School dengan pendekatan hands-on learning. Membantu peserta memahami proses analisis data dan pengembangan dashboard menggunakan Microsoft Power BI melalui materi praktis, latihan berbasis dataset, serta pendampingan selama proses pembelajaran.",
    descEn:
      "Served as a mentor for the Microsoft Power BI Bootcamp at Ousean Digital School using a hands-on learning approach. Guided participants through data analysis and dashboard development using Microsoft Power BI through practical materials, dataset-based exercises, and ongoing learning support.",
  },
  {
    id: "02",
    role: "Audio Checker",
    company: "DERMA AESTHETICS",
    location: "Remote",
    type: "Freelance",
    periodId: "April 2026 — Sekarang",
    periodEn: "April 2026 — Present",
    descId:
      "Bertanggung jawab dalam melakukan pemeriksaan dan validasi hasil transkripsi audio guna memastikan akurasi, konsistensi, serta kesesuaian dengan pedoman proyek yang telah ditetapkan. Melakukan identifikasi terhadap kesalahan transkripsi, pelabelan, maupun ketidaksesuaian data melalui proses quality control (QC) yang sistematis untuk menjaga kualitas dataset. Selain itu, memberikan umpan balik dan koreksi yang diperlukan untuk meningkatkan kualitas data serta memastikan seluruh hasil pekerjaan memenuhi standar proyek sebelum digunakan pada tahap pengolahan dan pengembangan selanjutnya.",
    descEn:
      "Responsible for reviewing and validating audio transcription results to ensure accuracy, consistency, and compliance with established project guidelines. Identified transcription errors, labeling issues, and data discrepancies through a systematic quality control (QC) process to maintain dataset quality. Provided feedback and necessary corrections to improve data quality and ensure all completed work met project standards before being used for further processing and development.",
  },
  {
    id: "03",
    role: "Data Analyst & Digital Marketing Intern",
    company: "PT. GAIVO SOLUSI MANAJEMEN",
    location: "Tangerang, Indonesia",
    type: "Internship",
    periodId: "Februari — Juli 2026",
    periodEn: "February — July 2026",
    descId:
      "Berfokus pada analisis performa website menggunakan Google Search Console dan Google Analytics 4 untuk mengidentifikasi tren serta peluang optimasi berbasis data. Terlibat dalam pengelolaan konten SEO, riset keyword, dan monitoring performa artikel, sekaligus berkontribusi dalam pengembangan TrafficSaaS sebagai dashboard Web Analytics berbasis SaaS dengan integrasi data analytics, API, dan fitur AI untuk mendukung pengambilan keputusan berbasis data.",
    descEn:
      "Focused on analyzing website performance using Google Search Console and Google Analytics 4 to identify trends and data-driven optimization opportunities. Involved in SEO content management, keyword research, and article performance monitoring, while also contributing to the development of TrafficSaaS, a SaaS-based Web Analytics dashboard integrating analytics data, APIs, and AI features to support data-driven decision-making.",
  },
  {
    id: "04",
    role: "Data Entry",
    company: "MUTU FASYANKES",
    location: "Tangerang, Indonesia",
    type: "Freelance",
    periodId: "April — Desember 2025",
    periodEn: "April — December 2025",
    descId:
      "Dalam menangani 3.100 data kepatuhan tenaga medis, saya membiasakan proses pengecekan dua kali sebelum final submission untuk memastikan setiap entri benar-benar akurat. Saya meninjau kembali kelengkapan dan konsistensi data agar sesuai dengan standar validasi portal Mutufasyankes, sehingga proses pelaporan berjalan lancar tanpa revisi dan selalu selesai tepat waktu.",
    descEn:
      "Handling 3,100 medical personnel compliance records, I applied a double-checking process before final submission to ensure every entry was accurate. I reviewed data completeness and consistency to meet the validation standards of the Mutufasyankes portal, ensuring smooth reporting without revisions and completing all submissions on time.",
  },
];

// All 3 original organizations and all 12 documentation photos preserved faithfully.
// NOTE: CodeHub period (2022 — 2023) is kept verbatim as requested and flagged for user review.
export const ORGANIZATIONS = [
  {
    id: "01",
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
      { src: "/optimized/img/ggg.webp", original: "/img/ggg.jpeg", caption: "Humanis Archive 01" },
      { src: "/optimized/img/stud.webp", original: "/img/stud.jpeg", caption: "Humanis Archive 02" },
      { src: "/optimized/img/adlaah.webp", original: "/img/adlaah.jpeg", caption: "Humanis Archive 03" },
      { src: "/optimized/img/humanis.webp", original: "/img/humanis.jpeg", caption: "Humanis Archive 04" },
      { src: "/optimized/img/hhh.webp", original: "/img/hhh.jpeg", caption: "Humanis Archive 05" },
    ],
  },
  {
    id: "02",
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
      { src: "/optimized/img/codesummit.webp", original: "/img/codesummit.jpeg", caption: "Code Summit Archive 01" },
      { src: "/optimized/img/peserta.webp", original: "/img/peserta.jpeg", caption: "Code Summit Archive 02" },
      { src: "/optimized/img/ms.webp", original: "/img/ms.jpeg", caption: "Code Summit Archive 03" },
      { src: "/optimized/img/anu.webp", original: "/img/anu.jpeg", caption: "Code Summit Archive 04" },
    ],
  },
  {
    id: "03",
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
      { src: "/optimized/img/ltppp.webp", original: "/img/ltppp.jpeg", caption: "LTP BEM Archive 01" },
      { src: "/optimized/img/ltp.webp", original: "/img/ltp.jpeg", caption: "LTP BEM Archive 02" },
      { src: "/optimized/img/ltpp.webp", original: "/img/ltpp.jpeg", caption: "LTP BEM Archive 03" },
    ],
  },
];

// All 7 original certificates preserved verbatim.
// Certificates 01–05 have external verification URLs ("Verify Certificate").
// Certificates 06–07 point to local files ("View Certificate").
export const CERTIFICATES = [
  {
    id: "01",
    title: "Sertifikat Internship Humanis",
    issuer: "Universitas Esa Unggul",
    date: "Juni - November 2024",
    image: "/optimized/doc/SERTIFIKAT_INTERNSHIP_HUMANIS.webp",
    originalImage: "/doc/SERTIFIKAT_INTERNSHIP_HUMANIS.png",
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
    originalImage: "/doc/Panitia_Code_Summit.png",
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
    originalImage: "/doc/sertifk.png",
    link: "https://drive.google.com/file/d/1R8ohVGVm5138ndlixv0gEbQRlIrPNC-G/view?usp=sharing",
    isExternal: true,
    tags: ["Data Analysis", "SQL Querying", "Data Preparation", "Excel Analytics", "Business Reporting"],
  },
  {
    id: "04",
    title: "Sertifikat Panitia Leadership Training Program",
    issuer: "Universitas Esa Unggul",
    date: "14 - 15 November 2025",
    image: "/optimized/doc/LTP.webp",
    originalImage: "/doc/LTP.png",
    link: "https://drive.google.com/file/d/1Mdw6vIYV4qs90Q3fDcVxjbC301G0I9Ag/view?usp=sharing",
    isExternal: true,
    tags: ["Event Management", "Team Coordination", "Operational Planning", "Leadership"],
  },
  {
    id: "05",
    title: "Sertifikat Bootcamp Data Analyst dengan SQL, Python, Google Looker Studio",
    issuer: "Karirnex by PT Ebiz Karisma Internasional",
    date: "19, 21, & 23 Januari 2026",
    image: "/optimized/doc/sertif.webp",
    originalImage: "/doc/sertif.png",
    link: "https://drive.google.com/file/d/1_Aa6-bFERojOh4edYSB-wSAnUTUSdZpd/view?usp=sharing",
    isExternal: true,
    tags: ["SQL", "Python for Data Analysis", "Data Visualization", "Google Looker Studio", "Dashboard Development"],
  },
  {
    id: "06",
    title: "Sertifikat Staff Minat Bakat BEM FASILKOM",
    issuer: "BEM FASILKOM — Universitas Esa Unggul",
    date: "Periode 2024/2025",
    image: "/optimized/doc/SERTIFIKAT_STAFF_MINAT_BAKAT_BEM_FASILKOM.webp",
    originalImage: "/doc/SERTIFIKAT_STAFF_MINAT_BAKAT_BEM_FASILKOM.jpeg",
    link: "/doc/SERTIFIKAT_STAFF_MINAT_BAKAT_BEM_FASILKOM.jpeg",
    isExternal: false,
    tags: ["Student Organization", "Organizational Involvement", "BEM FASILKOM"],
  },
  {
    id: "07",
    title: "Sertifikat Penyelesaian Program Magang",
    issuer: "PT Gaivo Solusi Manajemen",
    date: "2 Februari - 12 Juli 2026",
    image: "/optimized/doc/SERTIFIKAT_MAGANG_GAIVO.webp",
    originalImage: "/doc/SERTIFIKAT_MAGANG_GAIVO.jpg",
    link: "/doc/SERTIFIKAT_MAGANG_GAIVO.jpg",
    isExternal: false,
    tags: ["Internship", "Professional Experience", "Workplace Learning"],
  },
];

// All 6 original tools preserved verbatim + ecosystem skills referenced in bio/projects.
export const TOOLS = [
  {
    index: "01",
    title: "SQL",
    level: "Database",
    descId:
      "Optimasi database dan manajemen data penjualan. Mampu dalam Complex Querying (CTE, Join) untuk penarikan insight yang presisi.",
    descEn:
      "Database optimization and sales data management. Skilled in complex querying (CTE, Join) for precise insight extraction.",
  },
  {
    index: "02",
    title: "Power BI",
    level: "Visualization",
    descId:
      "Membangun dashboard keuangan interaktif untuk 116 pelanggan dengan data modeling, Power Query, dan DAX (revenue bulanan, outstanding receivables, rasio pelunasan 93.1%).",
    descEn:
      "Built an interactive financial dashboard for 116 customers using data modeling, Power Query, and DAX, covering monthly revenue, outstanding receivables, and a 93.1% repayment ratio.",
  },
  {
    index: "03",
    title: "Tableau",
    level: "Visualization",
    descId:
      "Transformasi raw data menjadi Interactive Dashboards. Fokus pada storytelling data untuk mendukung keputusan bisnis yang strategis.",
    descEn:
      "Transforms raw data into interactive dashboards. Focused on data storytelling to support strategic business decisions.",
  },
  {
    index: "04",
    title: "Looker Studio",
    level: "Visualization",
    descId:
      "Visualisasi data real-time berbasis cloud. Mengintegrasikan berbagai sumber data Google untuk monitoring KPI secara seamless dan interaktif.",
    descEn:
      "Cloud-based real-time data visualization. Integrates multiple Google data sources for seamless and interactive KPI monitoring.",
  },
  {
    index: "05",
    title: "Excel",
    level: "Data Analysis",
    descId:
      "Advanced Excel untuk data cleaning, Pivot Tables, Power Query, dan audit data. Mengelola 3.100+ data kepatuhan APD tenaga medis serta monitoring pembayaran 116 pelanggan WiFi (rekap pendapatan & piutang).",
    descEn:
      "Advanced Excel for data cleaning, Pivot Tables, Power Query, and data auditing. Managed 3,100+ medical PPE compliance records and monitored payments for 116 WiFi customers, including revenue and receivables tracking.",
  },
  {
    index: "06",
    title: "VSCode",
    level: "Development",
    descId:
      "Environment utama pengembangan web (Blade, HTML, CSS) dan integrasi library 3D (Three.js).",
    descEn:
      "Main development environment for web development (Blade, HTML, CSS) and 3D library integration (Three.js).",
  },
];

// Additional capabilities directly evidenced in bio, certificates, and projects.
export const ECOSYSTEM_SKILLS = [
  "Google Search Console",
  "Google Analytics 4",
  "Power Query & DAX",
  "Python",
  "PostgreSQL",
  "Prisma ORM",
  "Next.js",
  "Figma",
];

// All 5 original personal brand traits preserved verbatim.
export const BRAND_TRAITS = [
  {
    id: "01",
    word: "METICULOUS",
    labelId: "Teliti",
    labelEn: "Precision",
    descriptionId:
      "Memperhatikan detail dan membiasakan pengecekan ulang, terutama saat menangani data dan pekerjaan quality control.",
    descriptionEn:
      "Pay attention to details and consistently double-check work, especially when handling data and quality control tasks.",
  },
  {
    id: "02",
    word: "ANALYTICAL",
    labelId: "Analitis",
    labelEn: "Clarity",
    descriptionId:
      "Senang memahami informasi sebelum mengambil keputusan dan menggunakan tools seperti SQL, Excel, Power BI, Tableau, dan Looker Studio untuk memahami data.",
    descriptionEn:
      "Enjoy understanding information before making decisions and use tools such as SQL, Excel, Power BI, Tableau, and Looker Studio to work with data.",
  },
  {
    id: "03",
    word: "ORGANIZED",
    labelId: "Terorganisir",
    labelEn: "Structure",
    descriptionId:
      "Terbiasa menjaga pekerjaan dan tugas tetap terstruktur melalui pengalaman di organisasi, kepanitiaan, dan berbagai aktivitas.",
    descriptionEn:
      "Keep tasks and work structured through experience in organizations, event committees, and different activities.",
  },
  {
    id: "04",
    word: "SUPPORTIVE",
    labelId: "Suportif",
    labelEn: "Empathy",
    descriptionId:
      "Senang membantu orang lain memahami sesuatu dan menyelesaikan tugas, termasuk saat mendampingi peserta dalam Power BI Bootcamp.",
    descriptionEn:
      "Enjoy helping others understand concepts and complete tasks, including supporting participants in the Power BI Bootcamp.",
  },
  {
    id: "05",
    word: "ADAPTABLE",
    labelId: "Adaptif",
    labelEn: "Agility",
    descriptionId:
      "Mampu menyesuaikan diri ketika menghadapi tools dan jenis pekerjaan baru, mulai dari data analysis, UI/UX, web development, digital marketing, hingga data visualization.",
    descriptionEn:
      "Adapt to new tools and different types of work, including data analysis, UI/UX, web development, digital marketing, and data visualization.",
  },
];
