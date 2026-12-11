export const PROFILE = {
  name: "Mhd. Ridwan",
  shortName: "Ridwan",
  initials: "MR",
  headlineRole: "Telecom, IoT & Backend Systems Engineer",
  degree: "D4 Teknik Telekomunikasi — Semester 6",
  campus: "Politeknik Elektronika Negeri Surabaya (PENS)",
  campusShort: "PENS",
  gpa: "3.33 / 4.00",
  location: "Surabaya, Indonesia",
  availability: "Terbuka untuk Kerja Praktik (KP) & Magang 2026",
  email: "mhdridwan1331@gmail.com",
  phoneDisplay: "+62 857-9200-8258",
  whatsappUrl:
    "https://wa.me/6285792008258?text=Halo%20Ridwan%2C%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi.",
  githubUsername: "mhdridwannst",
  githubUrl: "https://github.com/mhdridwannst",
  linkedinUrl: "https://www.linkedin.com/in/mhd-ridwan",
  cvUrl: "/CV_Mhd_Ridwan.pdf",
  avatarUrl: "/ridwan.jpg",
};

export const TRUST_ANCHORS = [
  "Politeknik Elektronika Negeri Surabaya (PENS)",
  "Digital Talent — Komdigi",
  "Huawei ICT Academy",
  "UKM Software Development PENS",
  "GDGoC PENS",
  "Merdeka Siber",
];

export type ProjectDomain = "IoT & Backend" | "Vision & DSP" | "Web & App";

export interface FeaturedProject {
  id: string;
  title: string;
  domain: ProjectDomain;
  year: string;
  role: string;
  tagline: string;
  keyMetric: string;
  imageUrl?: string; // Opsional: taruh gambar di public/projects/...
  pipelineNodes: string[]; // Visual arsitektur sistem (bukan progress bar palsu)
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "iot-telemetry-dashboard",
    title: "Dashboard Monitoring & Telemetri IoT",
    domain: "IoT & Backend",
    year: "2026",
    role: "Embedded & Backend Contributor",
    tagline:
      "Sistem monitoring IoT end-to-end yang menghubungkan sensor ultrasonik ESP32 ke dashboard web real-time melalui MQTT, WebSocket, dan Go.",
    keyMetric: "ESP32 · MQTT · Go · WebSocket",
    imageUrl: "/projects/iot-dashboard.png",
    pipelineNodes: [
      "ESP32 + Sensor",
      "MQTT Broker",
      "Go Service",
      "React + Supabase",
    ],
    problem:
      "Pemantauan data sensor lapangan membutuhkan pengiriman telemetri berlatensi rendah agar anomali pembacaan sensor ultrasonik dapat terlihat seketika di antarmuka operator.",
    solution:
      "Merancang integrasi telemetri dari mikrokontroler ESP32 (teruji via Wokwi) melalui protokol MQTT dan WebSocket yang diproses layanan Go, disimpan ke Supabase, dan divisualisasikan pada dashboard React.",
    highlights: [
      "Mengintegrasikan akuisisi sensor ultrasonik dengan jalur komunikasi real-time MQTT & WebSocket.",
      "Memisahkan lapisan akuisisi embedded, backend Go, dan antarmuka dashboard web secara modular.",
      "Memungkinkan simulasi dan pengujian cepat menggunakan Wokwi sebelum deployment perangkat keras.",
    ],
    stack: ["ESP32", "Go", "React", "MQTT", "WebSocket", "Supabase", "Wokwi"],
    repoUrl: "https://github.com/mhdridwannst",
  },
  {
    id: "bdd100k-benchmark",
    title: "BDD100K Bit-Depth & Image Restoration Benchmark",
    domain: "Vision & DSP",
    year: "2026",
    role: "Computer Vision Researcher",
    tagline:
      "Benchmark reproduksibel 31 skenario kuantisasi citra (2–8 bit), Bilateral Filtering, dan CLAHE terhadap deteksi objek Faster R-CNN pada 10.000 citra.",
    keyMetric: "31 Skenario · 10K Citra Validasi",
    imageUrl: "/projects/bdd100k.png",
    pipelineNodes: [
      "BDD100K (10K)",
      "2–8 Bit Quant",
      "Bilateral + CLAHE",
      "Faster R-CNN mAP",
    ],
    problem:
      "Kompresi bit-depth pada sistem kamera kendaraan otonom menurunkan ketajaman detail visual dan akurasi deteksi objek, khususnya saat transisi senja (Dawn/Dusk) dan malam hari.",
    solution:
      "Membangun pipeline evaluasi terotomatisasi berbasis MMDetection & Faster R-CNN di Google Colab Pro (A100/L4) dengan sistem checkpointing untuk membandingkan degradasi dan restorasi citra secara objektif.",
    highlights: [
      "Mengevaluasi 31 skenario pemrosesan citra pada 10.000 citra validasi BDD100K lintas Daytime, Dawn/Dusk, dan Night.",
      "Menyusun tabel perbandingan mAP lengkap, distribusi histogram luminansi, serta dokumentasi repositori yang siap direproduksi.",
    ],
    stack: ["Python", "PyTorch", "MMDetection", "Faster R-CNN", "OpenCV"],
    repoUrl:
      "https://github.com/mhdridwannst/bdd100k-bitdepth-detection-benchmark",
  },
  {
    id: "signal-fft-psd",
    title: "Pengolahan Sinyal & Analisis Domain Frekuensi",
    domain: "Vision & DSP",
    year: "2026",
    role: "Signal Processing Engineer",
    tagline:
      "Analisis spektrum sinyal hasil sampling di domain frekuensi menggunakan FFT, Power Spectral Density (PSD), dan evaluasi aliasing Nyquist.",
    keyMetric: "FFT · PSD · Wavelet · Nyquist",
    imageUrl: "/projects/dsp-fft.png",
    pipelineNodes: [
      "Raw Signal",
      "Sampling (Nyquist)",
      "FFT & PSD",
      "Spectral Analysis",
    ],
    problem:
      "Sinyal domain waktu sering menyembunyikan komponen interferensi dan noise periodik, sementara laju sampling yang tidak tepat memicu distorsi aliasing.",
    solution:
      "Mengimplementasikan pipeline komputasi spektral menggunakan Python (NumPy, SciPy, Matplotlib) untuk transformasi FFT, estimasi PSD, serta analisis degradasi sinyal terhadap teorema Nyquist.",
    highlights: [
      "Mengevaluasi pengaruh laju sampling terhadap akurasi rekonstruksi spektrum berdasarkan prinsip Nyquist.",
      "Menghasilkan visualisasi spektral dan pemetaan distribusi daya frekuensi yang presisi untuk analisis sistem komunikasi.",
    ],
    stack: ["Python", "NumPy", "SciPy", "Matplotlib", "FFT", "PSD"],
    repoUrl: "https://github.com/mhdridwannst",
  },
  {
    id: "yolov8-traffic",
    title: "Bidirectional Road Traffic Analytics",
    domain: "Vision & DSP",
    year: "2026",
    role: "ML & Vision Developer",
    tagline:
      "Deteksi objek jalan raya end-to-end dan pelacakan kendaraan dua arah berbasis YOLOv8 dan ByteTrack.",
    keyMetric: "YOLOv8 · ByteTrack · BDD100K",
    imageUrl: "/projects/traffic-yolo.png",
    pipelineNodes: [
      "Road Video",
      "YOLOv8 Detector",
      "ByteTrack ID",
      "2-Way Counter",
    ],
    problem:
      "Analitik lalu lintas memerlukan deteksi multi-kelas yang cepat sekaligus konsistensi ID pelacakan saat kendaraan melintas padat dari dua arah berlawanan.",
    solution:
      "Mengombinasikan detektor YOLOv8 yang dilatih pada dataset BDD100K dengan algoritma pelacakan ByteTrack untuk mempertahankan identitas objek antar-frame.",
    highlights: [
      "Mampu melakukan deteksi objek jalan raya dan penghitungan arus dua arah dalam satu alur video terintegrasi.",
      "Terstruktur rapi dalam repositori terbuka siap integrasi ke pipeline analitik real-time.",
    ],
    stack: ["Python", "YOLOv8", "ByteTrack", "OpenCV", "Jupyter"],
    repoUrl: "https://github.com/mhdridwannst/Image-Processing-BDDK100",
  },
  {
    id: "ukm-todo-webapp",
    title: "Web App Manajemen Tugas — UKM Software Dev PENS",
    domain: "Web & App",
    year: "2026",
    role: "Hacker (Tim Pengembang)",
    tagline:
      "Aplikasi manajemen tugas full-stack berbasis Next.js, TypeScript, dan PostgreSQL yang dikembangkan kolaboratif sebagai proyek akhir UKM Software Development PENS.",
    keyMetric: "Next.js · TypeScript · PostgreSQL",
    imageUrl: "/projects/todo-ukm.png",
    pipelineNodes: [
      "Next.js UI",
      "TypeScript API",
      "Relational Schema",
      "PostgreSQL",
    ],
    problem:
      "Kolaborasi tim pengembang membutuhkan arsitektur full-stack yang type-safe dari antarmuka hingga skema database agar iterasi fitur tetap cepat dan minim bug.",
    solution:
      "Berperan sebagai Hacker (developer) dalam tim untuk membangun fitur inti aplikasi web dengan Next.js, TypeScript, dan persistensi data relasional PostgreSQL.",
    highlights: [
      "Menerapkan alur kerja kolaborasi Git dan pembagian peran tim pengembang standar industri.",
      "Menjaga keamanan tipe data end-to-end menggunakan TypeScript dan integrasi PostgreSQL.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Git"],
    repoUrl: "https://github.com/mhdridwannst",
  },
];

export const EDUCATION = [
  {
    institution: "Politeknik Elektronika Negeri Surabaya (PENS)",
    program: "D4 Teknik Telekomunikasi (Semester 6)",
    period: "2024 — Sekarang",
    detail:
      "IPK 3.33 / 4.00. Fokus praktik pada sistem komunikasi digital, pengolahan sinyal, jaringan komputer, IoT, embedded system, dan dasar keamanan siber.",
  },
  {
    institution: "Madrasah Aliyah Musthafawiyah",
    program: "Jurusan MIPA",
    period: "2020 — 2023",
    detail:
      "Fondasi kuat di bidang matematika, fisika, dan pemecahan masalah analitis.",
  },
];

export const ORGANIZATIONS = [
  {
    org: "UKM Software Development PENS",
    role: "Hacker (Tim Pengembang)",
    period: "2026 — Sekarang",
    summary:
      "Berkontribusi langsung pada pengembangan perangkat lunak berbasis web dan kolaborasi proyek teknologi di lingkungan PENS.",
  },
  {
    org: "Google Developer Groups on Campus (GDGoC) PENS",
    role: "Anggota",
    period: "2025 — Sekarang",
    summary:
      "Aktif dalam komunitas pengembang kampus untuk eksplorasi teknologi web, cloud, dan machine learning.",
  },
  {
    org: "UKM Dirgantara PENS",
    role: "Anggota",
    period: "2025 — 2026",
    summary:
      "Terlibat dalam aktivitas teknis dan kolaborasi lintas disiplin di unit kegiatan dirgantara kampus.",
  },
  {
    org: "Suksesi Pemilihan Ketua HMTT PENS",
    role: "Divisi Humas",
    period: "2025 — 2026",
    summary:
      "Mengelola komunikasi publik dan koordinasi informasi Himpunan Mahasiswa Teknik Telekomunikasi.",
  },
];

export type CertCategory = "Networking & Security" | "Dev, AI & Career";

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  category: CertCategory;
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Intermediate Associate Network Administrator",
    issuer: "Digital Talent (Komdigi)",
    year: "2026",
    category: "Networking & Security",
  },
  {
    title: "Intermediate Associate Computer Network Technician",
    issuer: "Digital Talent (Komdigi)",
    year: "2026",
    category: "Networking & Security",
  },
  {
    title: "Network Security Course Completion",
    issuer: "Huawei ICT Academy",
    year: "2026",
    category: "Networking & Security",
  },
  {
    title: "Computer Network Course Completion",
    issuer: "Huawei ICT Academy",
    year: "2026",
    category: "Networking & Security",
  },
  {
    title: "Mastering the Art of Bug Bounty Hunting",
    issuer: "Merdeka Siber",
    year: "2026",
    category: "Networking & Security",
  },
  {
    title: "Memulai Pemrograman Dengan Java",
    issuer: "Dicoding",
    year: "2026",
    category: "Dev, AI & Career",
  },
  {
    title: "Belajar Dasar Manajemen Proyek",
    issuer: "Dicoding",
    year: "2026",
    category: "Dev, AI & Career",
  },
  {
    title: "Workshop Dunia Kerja — PT Falcom Technology",
    issuer: "HMTT PENS",
    year: "2026",
    category: "Dev, AI & Career",
  },
  {
    title: "From Pixels to Smart Systems: Image Processing & Model Deployment",
    issuer: "Digistar Club",
    year: "2025",
    category: "Dev, AI & Career",
  },
];

export const SKILL_PILLARS = [
  {
    title: "Networking & Infrastruktur",
    items: [
      "TCP/IP",
      "Topologi Jaringan",
      "Packet Analysis",
      "GNS3",
      "Cisco Packet Tracer",
      "Wireshark",
      "OSPF & BGP",
    ],
  },
  {
    title: "Pemrograman & Web",
    items: [
      "Python",
      "Go",
      "C / C++",
      "TypeScript / JS",
      "Next.js",
      "React",
      "Laravel",
      "FastAPI",
    ],
  },
  {
    title: "Embedded & IoT",
    items: [
      "ESP32",
      "Arduino",
      "MQTT",
      "WebSocket",
      "I2C",
      "Sensor Integration",
      "Wokwi",
    ],
  },
  {
    title: "Cybersecurity",
    items: [
      "CTF Methodology",
      "Penetration Testing",
      "Cryptography",
      "pwntools",
      "Network Security",
    ],
  },
  {
    title: "Tools, Cloud & Data",
    items: [
      "Docker",
      "Linux",
      "VMware",
      "Git & GitHub",
      "PostgreSQL",
      "Supabase",
      "VS Code",
    ],
  },
];

// Filter Digital Marketing untuk GitHub API: sembunyikan repo latihan/eksperimen mentah
export const HIDDEN_REPOS = new Set([
  "Learn_Dataset_BDD100K",
  "light-of-river",
]);

export const REPO_OVERRIDES: Record<
  string,
  { description?: string; tag?: string }
> = {
  "bdd100k-bitdepth-detection-benchmark": {
    tag: "Vision Research",
  },
  "Image-Processing-BDDK100": {
    tag: "YOLOv8 + ByteTrack",
  },
  "Go-Back-end": {
    description:
      "Implementasi layanan backend, HTTP routing, dan eksperimen concurrency menggunakan bahasa Go.",
    tag: "Go Backend",
  },
  "Backend-KN": {
    description:
      "Layanan backend untuk sistem Point of Sale (POS) Kasir Nasution yang menangani logika bisnis & transaksi.",
    tag: "POS Backend",
  },
  OneMusic: {
    description:
      "Aplikasi web pemutar musik responsif berbasis TypeScript dengan antarmuka streaming modern.",
    tag: "TypeScript App",
  },
};
