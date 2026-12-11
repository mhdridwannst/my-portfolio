export const PROFILE = {
  name: "Mhd. Ridwan",
  displayFirst: "MHD.",
  displayLast: "RIDWAN",
  role: "Telecom, IoT & Backend Engineer",
  degree: "D4 Teknik Telekomunikasi · Semester 6",
  campus: "Politeknik Elektronika Negeri Surabaya (PENS)",
  campusShort: "Telecommunication Engineering",
  gpa: "3.33 / 4.00",
  location: "Surabaya, Indonesia",
  availability: "Terbuka untuk Kerja Praktik (KP) & Magang 2026",
  email: "mhdridwan1331@gmail.com",
  phone: "+62 857-9200-8258",
  whatsappNumber: "6285792008258",
  whatsappUrl:
    "https://wa.me/6285792008258?text=Halo%20Ridwan%2C%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20berdiskusi.",
  githubUsername: "mhdridwannst",
  githubUrl: "https://github.com/mhdridwannst",
  linkedinUrl: "https://www.linkedin.com/in/mhd-ridwan",
  cvUrl: "/CV_Mhd_Ridwan.pdf",
  avatarBase: "ridwan",
};

export const MARQUEE_CREDENTIALS = [
  "Politeknik Elektronika Negeri Surabaya (PENS)",
  "Digital Talent Scholarship — Komdigi",
  "Huawei ICT Academy",
  "Merdeka Siber",
  "UKM Software Development PENS",
  "Google Developer Groups on Campus PENS",
  "Dicoding Indonesia",
  "Digistar Club",
];

export type ProjectCategory = "IoT & Backend" | "Vision & DSP" | "Web App";

export interface ProjectItem {
  index: string;
  id: string;
  fileKey: string;
  matchKeywords: string[];
  repoSlug?: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  metric: string;
  summary: string;
  architecture: string[];
  problem: string;
  solution: string;
  results: string[];
  stack: string[];
  repoUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    id: "bdd100k-benchmark",
    fileKey: "bdd100k",
    matchKeywords: ["bdd100k", "bitdepth", "faster", "quant"],
    repoSlug: "bdd100k-bitdepth-detection-benchmark",
    title: "BDD100K Bit-Depth & Restoration Benchmark",
    category: "Vision & DSP",
    year: "2026",
    role: "Computer Vision Researcher",
    metric: "31 Skenario · 10.000 Citra Validasi",
    summary:
      "Benchmark ketahanan deteksi objek Faster R-CNN terhadap kuantisasi 2–8 bit, Bilateral Filtering, dan CLAHE di kondisi Daytime, Dawn/Dusk, dan Night.",
    architecture: [
      "BDD100K 10K Validation Set",
      "2–8 Bit Quantization Pipeline",
      "Bilateral Filter + CLAHE Restoration",
      "Faster R-CNN mAP & Histogram Evaluation",
    ],
    problem:
      "Kompresi bit-depth pada transmisi kamera kendaraan menurunkan detail visual dan mAP deteksi objek secara drastis di kondisi minim cahaya.",
    solution:
      "Membangun pipeline inferensi checkpointed berbasis MMDetection & Faster R-CNN di Google Colab Pro (A100/L4) untuk mengevaluasi 31 skenario degradasi dan restorasi citra secara reproduksibel.",
    results: [
      "Menghasilkan evaluasi mAP lengkap dan analisis histogram luminansi pada 10.000 citra validasi BDD100K.",
      "Seluruh kode, notebook, dan tabel perbandingan terdokumentasi terbuka di GitHub.",
    ],
    stack: ["Python", "PyTorch", "MMDetection", "Faster R-CNN", "OpenCV"],
    repoUrl:
      "https://github.com/mhdridwannst/bdd100k-bitdepth-detection-benchmark",
  },
  {
    index: "02",
    id: "iot-dashboard",
    fileKey: "iot-dashboard",
    matchKeywords: ["iot", "esp32", "mqtt", "telemetri", "ultrasonik"],
    repoSlug: "Go-Back-end",
    title: "Dashboard Monitoring & Telemetri IoT",
    category: "IoT & Backend",
    year: "2026",
    role: "Embedded & Backend Contributor",
    metric: "ESP32 · MQTT · Go · WebSocket",
    summary:
      "Sistem telemetri sensor ultrasonik real-time dari ESP32 ke dashboard web menggunakan MQTT, layanan Go, WebSocket, dan Supabase.",
    architecture: [
      "ESP32 + Sensor Ultrasonik (Wokwi)",
      "MQTT Broker & WebSocket Stream",
      "Go Telemetry Backend Service",
      "React Dashboard + Supabase DB",
    ],
    problem:
      "Pemantauan sensor perangkat keras membutuhkan jalur pengiriman data berlatensi rendah agar perubahan pembacaan sensor ultrasonik langsung tersinkron ke dashboard.",
    solution:
      "Mengintegrasikan akuisisi sensor ultrasonik ESP32 (teruji via Wokwi) dengan broker MQTT, layanan backend Go, persistensi Supabase, dan antarmuka pemantauan React.",
    results: [
      "Berhasil menghubungkan pembacaan sensor ultrasonik dari mikrokontroler ke antarmuka web secara real-time.",
      "Arsitektur modular yang memisahkan firmware ESP32, transport MQTT/WebSocket, Go service, dan React UI.",
    ],
    stack: ["ESP32", "Go", "React", "MQTT", "WebSocket", "Supabase", "Wokwi"],
    repoUrl:
      "https://github.com/wannn-sion95/Sistem-Monitoring-Suhu-Cuaca-Kelembapan-Udara-Berbasis-ESP32.git",
  },
  {
    index: "03",
    id: "traffic-analytics",
    fileKey: "traffic-yolo",
    matchKeywords: ["traffic", "yolo", "bytetrack", "bddk100"],
    repoSlug: "Image-Processing-BDDK100",
    title: "Bidirectional Road Traffic Analytics",
    category: "Vision & DSP",
    year: "2026",
    role: "Computer Vision Developer",
    metric: "YOLOv8 · ByteTrack · BDD100K",
    summary:
      "Pipeline end-to-end deteksi objek jalan raya dan pelacakan kendaraan dua arah berbasis YOLOv8 dan ByteTrack.",
    architecture: [
      "Road Video Stream Input",
      "YOLOv8 Multi-Class Detection",
      "ByteTrack ID Persistence",
      "Bidirectional Vehicle Analytics",
    ],
    problem:
      "Analitik lalu lintas cerdas membutuhkan konsistensi pelacakan ID multi-kendaraan di arus dua arah yang padat tanpa kehilangan jejak antar-frame.",
    solution:
      "Menggabungkan detektor YOLOv8 yang dilatih pada dataset BDD100K dengan tracker ByteTrack untuk penghitungan arus kendaraan dua arah secara kontinu.",
    results: [
      "Menghasilkan alur deteksi dan pelacakan dua arah yang stabil antar-frame.",
      "Terdokumentasi terbuka di GitHub dan siap diintegrasikan ke pipeline video real-time.",
    ],
    stack: ["Python", "YOLOv8", "ByteTrack", "OpenCV", "Jupyter"],
    repoUrl: "https://github.com/mhdridwannst/Image-Processing-BDDK100",
  },
  {
    index: "04",
    id: "dsp-fft-psd",
    fileKey: "dsp-fft",
    matchKeywords: ["dsp", "fft", "psd", "sinyal", "signal", "wavelet"],
    title: "Pengolahan Sinyal & Analisis Domain Frekuensi",
    category: "Vision & DSP",
    year: "2026",
    role: "Signal Processing Engineer",
    metric: "FFT · PSD · Nyquist Theorem",
    summary:
      "Analisis spektrum sinyal hasil sampling di domain frekuensi menggunakan Fast Fourier Transform (FFT), Power Spectral Density (PSD), dan pengujian aliasing Nyquist.",
    architecture: [
      "Time-Domain Signal Sampling",
      "Nyquist Rate Validation",
      "FFT & Power Spectral Density",
      "Spectral Visualization (Matplotlib)",
    ],
    problem:
      "Komponen frekuensi dominan dan interferensi noise tersembunyi di domain waktu, sedangkan laju sampling yang terlalu rendah memicu aliasing.",
    solution:
      "Mengimplementasikan pipeline analisis spektral di Python (NumPy, SciPy, Matplotlib) untuk transformasi FFT, estimasi PSD, dan validasi teorema sampling Nyquist.",
    results: [
      "Memetakan distribusi energi spektral secara akurat untuk eksperimen sistem komunikasi digital.",
      "Memvalidasi pengaruh variasi laju sampling terhadap batas Nyquist dan kualitas rekonstruksi sinyal.",
    ],
    stack: ["Python", "NumPy", "SciPy", "Matplotlib", "FFT", "PSD"],
    repoUrl: "https://github.com/mhdridwannst",
  },
  {
    index: "05",
    id: "ukm-todo-app",
    fileKey: "todo-ukm",
    matchKeywords: ["todo", "ukm", "deadlinemate", "kasir", "webapp"],
    repoSlug: "DeadlineMate",
    title: "DeadlineMate — Web App Manajemen Tugas",
    category: "Web App",
    year: "2026",
    role: "Hacker (Tim Pengembang)",
    metric: "Next.js · TypeScript · PostgreSQL",
    summary:
      "Aplikasi web manajemen tugas full-stack berbasis Next.js, TypeScript, dan PostgreSQL yang dikembangkan kolaboratif sebagai tugas akhir UKM Software Development PENS.",
    architecture: [
      "Next.js App Router Frontend",
      "TypeScript API Routes",
      "Relational Schema Design",
      "PostgreSQL Database",
    ],
    problem:
      "Pengembangan tim membutuhkan arsitektur full-stack yang type-safe dari antarmuka hingga skema database agar kolaborasi tetap cepat dan konsisten.",
    solution:
      "Berperan sebagai Hacker (developer) membangun fitur aplikasi inti menggunakan Next.js, TypeScript, dan persistensi data relasional PostgreSQL.",
    results: [
      "Menyelesaikan proyek akhir tim sesuai target dengan kode TypeScript terstruktur.",
      "Mengimplementasikan alur kerja Git kolaboratif dan integrasi database PostgreSQL.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Git"],
    repoUrl: "https://github.com/mhdridwannst/DeadlineMate",
  },
];

export type CertGroup = "Network & Security" | "Dev & AI";

export interface CertificateItem {
  id: string;
  fileKey: string;
  matchKeywords: string[];
  title: string;
  issuer: string;
  year: string;
  group: CertGroup;
  focus: string[];
  verifyUrl?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "komdigi-net-admin",
    fileKey: "komdigi-network-admin",
    matchKeywords: ["admin", "administrator", "komdigi-admin"],
    title: "Intermediate Associate Network Administrator",
    issuer: "Digital Talent Scholarship — Komdigi",
    year: "2026",
    group: "Network & Security",
    focus: [
      "Routing & Switching",
      "TCP/IP Subnetting",
      "Network Administration",
    ],
  },
  {
    id: "komdigi-net-tech",
    fileKey: "komdigi-network-technician",
    matchKeywords: ["technician", "teknisi", "komdigi-tech"],
    title: "Intermediate Associate Computer Network Technician",
    issuer: "Digital Talent Scholarship — Komdigi",
    year: "2026",
    group: "Network & Security",
    focus: ["Topologi Jaringan", "Troubleshooting", "Konfigurasi Perangkat"],
  },
  {
    id: "huawei-sec",
    fileKey: "huawei-network-security",
    matchKeywords: ["security", "huawei-sec", "netsec"],
    title: "Network Security Course Completion",
    issuer: "Huawei ICT Academy",
    year: "2026",
    group: "Network & Security",
    focus: ["Firewall & ACL", "VPN & Cryptography", "Threat Mitigation"],
  },
  {
    id: "huawei-net",
    fileKey: "huawei-computer-network",
    matchKeywords: ["huawei", "computer-network", "huawei-net"],
    title: "Computer Network Course Completion",
    issuer: "Huawei ICT Academy",
    year: "2026",
    group: "Network & Security",
    focus: ["OSI & TCP/IP", "Routing Protocols", "Enterprise LAN/WAN"],
  },
  {
    id: "merdeka-siber",
    fileKey: "merdeka-siber-bug-bounty",
    matchKeywords: ["bounty", "merdeka", "siber", "bug"],
    title: "Mastering the Art of Bug Bounty Hunting",
    issuer: "Merdeka Siber",
    year: "2026",
    group: "Network & Security",
    focus: [
      "Reconnaissance",
      "Vulnerability Assessment",
      "Penetration Testing",
    ],
  },
  {
    id: "digistar-cv",
    fileKey: "digistar-image-processing",
    matchKeywords: ["digistar", "pixel", "pixels", "image"],
    title: "From Pixels to Smart Systems: Image Processing & Model Deployment",
    issuer: "Digistar Club",
    year: "2025",
    group: "Dev & AI",
    focus: ["Image Processing", "Computer Vision", "Model Deployment"],
  },
  {
    id: "dicoding-java",
    fileKey: "dicoding-java",
    matchKeywords: ["java", "dicoding-java"],
    title: "Memulai Pemrograman Dengan Java",
    issuer: "Dicoding Indonesia",
    year: "2026",
    group: "Dev & AI",
    focus: ["OOP Fundamentals", "Java Standard Library", "Clean Logic"],
  },
  {
    id: "dicoding-pm",
    fileKey: "dicoding-manajemen-proyek",
    matchKeywords: ["proyek", "manajemen", "project"],
    title: "Belajar Dasar Manajemen Proyek",
    issuer: "Dicoding Indonesia",
    year: "2026",
    group: "Dev & AI",
    focus: ["Project Lifecycle", "Scope & Timeline", "Team Delivery"],
  },
  {
    id: "falcom-workshop",
    fileKey: "hmtt-falcom-workshop",
    matchKeywords: ["falcom", "hmtt", "workshop"],
    title: "Workshop Dunia Kerja — PT Falcom Technology",
    issuer: "Himpunan Mahasiswa Teknik Telekomunikasi PENS",
    year: "2026",
    group: "Dev & AI",
    focus: [
      "Telecom Industry",
      "Engineering Readiness",
      "Professional Workflow",
    ],
  },
];

export const EDUCATION = [
  {
    period: "2024 — Sekarang",
    institution: "Politeknik Elektronika Negeri Surabaya (PENS)",
    title: "D4 Teknik Telekomunikasi — Semester 6",
    metric: "GPA 3.33 / 4.00",
    detail:
      "Fokus praktik pada sistem komunikasi digital, pengolahan sinyal, jaringan komputer, IoT, embedded system, dan dasar keamanan siber.",
  },
  {
    period: "2020 — 2023",
    institution: "Madrasah Aliyah Musthafawiyah",
    title: "Jurusan MIPA",
    metric: "Lulus",
    detail:
      "Pendalaman matematika, fisika, dan fondasi pemecahan masalah analitis.",
  },
];

export const ORGANIZATIONS = [
  {
    period: "2026 — Sekarang",
    name: "UKM Software Development PENS",
    role: "Hacker (Tim Pengembang)",
    detail:
      "Membangun aplikasi web full-stack secara kolaboratif bersama tim pengembang PENS.",
  },
  {
    period: "2025 — Sekarang",
    name: "Google Developer Groups on Campus (GDGoC) PENS",
    role: "Anggota",
    detail:
      "Eksplorasi teknologi web, cloud, dan machine learning bersama komunitas kampus.",
  },
  {
    period: "2025 — 2026",
    name: "UKM Dirgantara PENS",
    role: "Anggota",
    detail:
      "Kolaborasi teknis dan kegiatan rekayasa lintas disiplin di kampus PENS.",
  },
  {
    period: "2025 — 2026",
    name: "Suksesi Pemilihan Ketua HMTT PENS",
    role: "Divisi Humas",
    detail:
      "Koordinasi komunikasi publik Himpunan Mahasiswa Teknik Telekomunikasi.",
  },
];

export const CAPABILITY_SPECS = [
  {
    code: "01",
    domain: "Networking & Security",
    stack:
      "TCP/IP · Topologi Jaringan · Analisis Paket · OSPF & BGP · GNS3 · Cisco Packet Tracer · Wireshark · CTF · Penetration Testing · Cryptography · pwntools",
  },
  {
    code: "02",
    domain: "Backend & Web",
    stack:
      "Go · Python · C/C++ · TypeScript · JavaScript · Next.js · React · Laravel · FastAPI · PostgreSQL · Supabase",
  },
  {
    code: "03",
    domain: "Embedded & IoT",
    stack:
      "ESP32 · Arduino · Sensor Ultrasonik · MQTT · WebSocket · I2C · Wokwi",
  },
  {
    code: "04",
    domain: "Vision, Signal & Infra",
    stack:
      "PyTorch · MMDetection · YOLOv8 · ByteTrack · OpenCV · FFT / PSD · Wavelet · Docker · Linux · VMware · Git & GitHub",
  },
];

export const HIDDEN_REPOS = new Set([
  "Learn_Dataset_BDD100K",
  "light-of-river",
]);

export const REPO_OVERRIDES: Record<string, { description?: string }> = {
  "Go-Back-end": {
    description:
      "Implementasi layanan backend, HTTP routing, dan eksperimen concurrency menggunakan Go.",
  },
  "Backend-KN": {
    description:
      "Layanan backend untuk sistem Point of Sale (POS) Kasir Nasution.",
  },
  OneMusic: {
    description: "Aplikasi web pemutar musik responsif berbasis TypeScript.",
  },
};
