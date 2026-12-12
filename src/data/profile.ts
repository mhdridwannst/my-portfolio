import type { Lang } from "@/components/LanguageProvider";

export type Localized<T> = Record<Lang, T>;

export function pickLang<T>(value: Localized<T> | T, lang: Lang): T {
  if (
    value !== null &&
    typeof value === "object" &&
    "id" in value &&
    "en" in value
  ) {
    return (value as Localized<T>)[lang];
  }
  return value as T;
}

export const PROFILE = {
  name: "Mhd. Ridwan",
  displayFirst: "MHD.",
  displayLast: "RIDWAN",
  role: {
    id: "Mahasiswa Teknik Telekomunikasi dengan fokus pada Pengembangan Software, IoT, Jaringan & Keamanan Jaringan.",
    en: "Telecommunications Engineering Student focusing on Software Development, IoT, Networking & Network Security.",
  } satisfies Localized<string>,
  degree: {
    id: "D4 Teknik Telekomunikasi · Semester 6 · Politeknik Elektronika Negeri Surabaya",
    en: "D4 Telecommunication Engineering · Semester 6 Electronic Engineering Polytechnic Institute of Surabaya ",
  } satisfies Localized<string>,
  campus: {
    id: "Politeknik Elektronika Negeri Surabaya (PENS)",
    en: "Electronic Engineering Polytechnic Institute of Surabaya (PENS)",
  } satisfies Localized<string>,
  campusShort: "Telecommunication Engineering",
  gpa: "3.33 / 4.00",
  location: "Surabaya, Indonesia",
  availability: {
    id: "Terbuka untuk Kerja & Magang",
    en: "Open for Internship & Engineering Roles 2026",
  } satisfies Localized<string>,
  email: "mhdridwan1331@gmail.com",
  phone: "+62 857-9200-8258",
  whatsappNumber: "6285792008258",
  whatsappUrl: {
    id: "https://wa.me/6285792008258?text=Halo%20Ridwan%2C%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20berdiskusi.",
    en: "https://wa.me/6285792008258?text=Hi%20Ridwan%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity.",
  } satisfies Localized<string>,
  githubUsername: "mhdridwannst",
  githubUrl: "https://github.com/mhdridwannst",
  linkedinUrl: "https://www.linkedin.com/in/mhd-ridwan",
  cvUrl: "/CV_Mhd_Ridwan.pdf",
  avatarBase: "ridwan",
};

export type ProjectCategory = "IoT & Backend" | "Vision & DSP" | "Web App";

export interface ProjectItem {
  index: string;
  id: string;
  fileKey: string;
  matchKeywords: string[];
  repoSlug?: string;
  title: Localized<string>;
  category: ProjectCategory;
  year: string;
  role: Localized<string>;
  metric: Localized<string>;
  summary: Localized<string>;
  architecture: string[];
  problem: Localized<string>;
  solution: Localized<string>;
  results: Localized<string[]>;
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
    title: {
      id: "BDD100K Bit-Depth & Restoration Benchmark",
      en: "BDD100K Bit-Depth & Restoration Benchmark",
    },
    category: "Vision & DSP",
    year: "2026",
    role: {
      id: "Computer Vision Researcher",
      en: "Computer Vision Researcher",
    },
    metric: {
      id: "31 Skenario · 10.000 Citra Validasi",
      en: "31 Scenarios · 10,000 Validation Images",
    },
    summary: {
      id: "Benchmark ketahanan deteksi objek Faster R-CNN terhadap kuantisasi 2–8 bit, Bilateral Filtering, dan CLAHE di kondisi Daytime, Dawn/Dusk, dan Night.",
      en: "Robustness benchmark of Faster R-CNN object detection under 2–8 bit quantization, Bilateral Filtering, and CLAHE across Daytime, Dawn/Dusk, and Night conditions.",
    },
    architecture: [
      "BDD100K 10K Validation Set",
      "2–8 Bit Quantization Pipeline",
      "Bilateral Filter + CLAHE Restoration",
      "Faster R-CNN mAP & Histogram Evaluation",
    ],
    problem: {
      id: "Kompresi bit-depth pada transmisi kamera kendaraan menurunkan detail visual dan mAP deteksi objek secara drastis di kondisi minim cahaya.",
      en: "Bit-depth compression in vehicular camera transmission degrades visual detail and significantly reduces object detection mAP under low-light conditions.",
    },
    solution: {
      id: "Membangun pipeline inferensi checkpointed berbasis MMDetection & Faster R-CNN di Google Colab Pro (A100/L4) untuk mengevaluasi 31 skenario degradasi dan restorasi citra secara reproduksibel.",
      en: "Built a checkpointed inference pipeline with MMDetection & Faster R-CNN on Google Colab Pro (A100/L4) to reproducibly evaluate 31 image degradation and restoration scenarios.",
    },
    results: {
      id: [
        "Menghasilkan evaluasi mAP lengkap dan analisis histogram luminansi pada 10.000 citra validasi BDD100K.",
        "Seluruh kode, notebook, dan tabel perbandingan terdokumentasi terbuka di GitHub.",
      ],
      en: [
        "Produced comprehensive mAP evaluations and luminance histogram analyses across 10,000 BDD100K validation images.",
        "All code, notebooks, and comparison tables are openly documented on GitHub.",
      ],
    },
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
    title: {
      id: "Dashboard Monitoring & Telemetri IoT",
      en: "IoT Telemetry & Monitoring Dashboard",
    },
    category: "IoT & Backend",
    year: "2026",
    role: {
      id: "Embedded & Backend Contributor",
      en: "Embedded & Backend Contributor",
    },
    metric: {
      id: "ESP32 · MQTT · Go · WebSocket",
      en: "ESP32 · MQTT · Go · WebSocket",
    },
    summary: {
      id: "Sistem telemetri sensor ultrasonik real-time dari ESP32 ke dashboard web menggunakan MQTT, layanan Go, WebSocket, dan Supabase.",
      en: "Real-time ultrasonic sensor telemetry system from ESP32 to a web dashboard using MQTT, a Go backend service, WebSocket, and Supabase.",
    },
    architecture: [
      "ESP32 + Ultrasonic Sensor (Wokwi)",
      "MQTT Broker & WebSocket Stream",
      "Go Telemetry Backend Service",
      "React Dashboard + Supabase DB",
    ],
    problem: {
      id: "Pemantauan sensor perangkat keras membutuhkan jalur pengiriman data berlatensi rendah agar perubahan pembacaan sensor ultrasonik langsung tersinkron ke dashboard.",
      en: "Hardware sensor monitoring requires a low-latency data pipeline so ultrasonic sensor readings synchronize immediately to the web dashboard.",
    },
    solution: {
      id: "Mengintegrasikan akuisisi sensor ultrasonik ESP32 (teruji via Wokwi) dengan broker MQTT, layanan backend Go, persistensi Supabase, dan antarmuka pemantauan React.",
      en: "Integrated ESP32 ultrasonic sensor acquisition (validated via Wokwi) with an MQTT broker, Go backend service, Supabase persistence, and a React monitoring interface.",
    },
    results: {
      id: [
        "Berhasil menghubungkan pembacaan sensor ultrasonik dari mikrokontroler ke antarmuka web secara real-time.",
        "Arsitektur modular yang memisahkan firmware ESP32, transport MQTT/WebSocket, Go service, dan React UI.",
      ],
      en: [
        "Successfully streamed live ultrasonic sensor readings from the microcontroller to the web interface in real time.",
        "Modular architecture cleanly separating ESP32 firmware, MQTT/WebSocket transport, Go service, and React UI.",
      ],
    },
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
    title: {
      id: "OneTraffic: Simpang Bidirectional Road Traffic Analytics",
      en: "OneTraffic: Simpang Bidirectional Road Traffic Analytics",
    },
    category: "Vision & DSP",
    year: "2026",
    role: {
      id: "Computer Vision Developer",
      en: "Computer Vision Developer",
    },
    metric: {
      id: "YOLOv8 · ByteTrack · BDD100K",
      en: "YOLOv8 · ByteTrack · BDD100K",
    },
    summary: {
      id: "Pipeline end-to-end deteksi objek jalan raya dan pelacakan kendaraan dua arah berbasis YOLOv8 dan ByteTrack.",
      en: "End-to-end road object detection and bidirectional vehicle tracking pipeline powered by YOLOv8 and ByteTrack.",
    },
    architecture: [
      "Road Video Stream Input",
      "YOLOv8 Multi-Class Detection",
      "ByteTrack ID Persistence",
      "Bidirectional Vehicle Analytics",
    ],
    problem: {
      id: "Analitik lalu lintas cerdas membutuhkan konsistensi pelacakan ID multi-kendaraan di arus dua arah yang padat tanpa kehilangan jejak antar-frame.",
      en: "Intelligent traffic analytics requires consistent multi-vehicle ID tracking across dense bidirectional flows without losing track between frames.",
    },
    solution: {
      id: "Menggabungkan detektor YOLOv8 yang dilatih pada dataset BDD100K dengan tracker ByteTrack untuk penghitungan arus kendaraan dua arah secara kontinu.",
      en: "Combined a YOLOv8 detector trained on the BDD100K dataset with the ByteTrack tracker for continuous bidirectional vehicle flow counting.",
    },
    results: {
      id: [
        "Menghasilkan alur deteksi dan pelacakan dua arah yang stabil antar-frame.",
        "Terdokumentasi terbuka di GitHub dan siap diintegrasikan ke pipeline video real-time.",
      ],
      en: [
        "Achieved stable cross-frame bidirectional detection and tracking.",
        "Openly documented on GitHub and ready for integration into real-time video pipelines.",
      ],
    },
    stack: ["Python", "YOLOv8", "ByteTrack", "OpenCV", "Jupyter"],
    repoUrl: "https://github.com/mhdridwannst/OneTraffic-Simpang.git",
  },
  {
    index: "04",
    id: "onemusic-app",
    fileKey: "onemusic",
    matchKeywords: ["onemusic", "music", "audio", "player"],
    repoSlug: "OneMusic",
    title: {
      id: "OneMusic — Aplikasi Web Pemutar Musik",
      en: "OneMusic — Web Music Player App",
    },
    category: "Web App",
    year: "2026",
    role: {
      id: "Frontend Developer",
      en: "Frontend Developer",
    },
    metric: {
      id: "TypeScript · Web Audio · Responsive UI",
      en: "TypeScript · Web Audio · Responsive UI",
    },
    summary: {
      id: "Aplikasi web pemutar musik responsif berbasis TypeScript dengan kontrol playback interaktif, manajemen daftar putar, dan antarmuka modern.",
      en: "Responsive TypeScript-based web music player application featuring interactive playback controls, playlist management, and a modern interface.",
    },
    architecture: [
      "TypeScript UI Components",
      "HTML5 Audio Playback Engine",
      "Playlist & Queue State",
      "Responsive Web Layout",
    ],
    problem: {
      id: "Pengalaman mendengarkan musik di web membutuhkan kontrol playback yang responsif, transisi state audio yang mulus, serta tampilan yang nyaman di desktop maupun mobile.",
      en: "Web-based music listening requires responsive playback controls, smooth audio state transitions, and an adaptive interface across desktop and mobile.",
    },
    solution: {
      id: "Membangun aplikasi pemutar musik berbasis TypeScript dengan manajemen state pemutaran yang terstruktur, kontrol audio interaktif, dan tata letak responsif.",
      en: "Built a TypeScript-powered music player application with structured playback state management, interactive audio controls, and a responsive layout.",
    },
    results: {
      id: [
        "Menghadirkan pemutar musik web yang ringan, responsif, dan mudah digunakan di berbagai ukuran layar.",
        "Kode sumber terstruktur dengan TypeScript dan terdokumentasi terbuka di GitHub.",
      ],
      en: [
        "Delivered a lightweight, responsive web music player usable across various screen sizes.",
        "Cleanly structured TypeScript codebase openly documented on GitHub.",
      ],
    },
    stack: ["TypeScript", "HTML5 Audio", "CSS", "Git"],
    repoUrl: "https://github.com/mhdridwannst/OneMusic",
  },
  {
    index: "05",
    id: "ukm-todo-app",
    fileKey: "todo-ukm",
    matchKeywords: ["todo", "ukm", "deadlinemate", "kasir", "webapp"],
    repoSlug: "DeadlineMate",
    title: {
      id: "DeadlineMate — Web App Manajemen Tugas",
      en: "DeadlineMate — Task Management Web App",
    },
    category: "Web App",
    year: "2026",
    role: {
      id: "Hacker (Tim Pengembang)",
      en: "Hacker (Developer Team)",
    },
    metric: {
      id: "Next.js · TypeScript · PostgreSQL",
      en: "Next.js · TypeScript · PostgreSQL",
    },
    summary: {
      id: "Aplikasi web manajemen tugas full-stack berbasis Next.js, TypeScript, dan PostgreSQL yang dikembangkan kolaboratif sebagai tugas akhir UKM Software Development PENS.",
      en: "Full-stack task management web application built with Next.js, TypeScript, and PostgreSQL, developed collaboratively as the final project for UKM Software Development PENS.",
    },
    architecture: [
      "Next.js App Router Frontend",
      "TypeScript API Routes",
      "Relational Schema Design",
      "PostgreSQL Database",
    ],
    problem: {
      id: "Pengembangan tim membutuhkan arsitektur full-stack yang type-safe dari antarmuka hingga skema database agar kolaborasi tetap cepat dan konsisten.",
      en: "Team development requires a type-safe full-stack architecture from UI to database schema so collaboration stays fast and consistent.",
    },
    solution: {
      id: "Berperan sebagai Hacker (developer) membangun fitur aplikasi inti menggunakan Next.js, TypeScript, dan persistensi data relasional PostgreSQL.",
      en: "Served as Hacker (developer) building core application features using Next.js, TypeScript, and relational PostgreSQL persistence.",
    },
    results: {
      id: [
        "Menyelesaikan proyek akhir tim sesuai target dengan kode TypeScript terstruktur.",
        "Mengimplementasikan alur kerja Git kolaboratif dan integrasi database PostgreSQL.",
      ],
      en: [
        "Delivered the team's final project on schedule with well-structured TypeScript code.",
        "Implemented collaborative Git workflows and PostgreSQL database integration.",
      ],
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Git"],
    repoUrl: "https://github.com/mhdridwannst/DeadlineMate",
  },
];

export type CertGroup = "Network & Security" | "Dev & AI";

export interface CertificateItem {
  id: string;
  fileKey: string;
  matchKeywords: string[];
  title: Localized<string>;
  issuer: Localized<string>;
  year: string;
  group: CertGroup;
  focus: Localized<string[]>;
  verifyUrl?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "komdigi-net-admin",
    fileKey: "komdigi-network-admin",
    matchKeywords: ["admin", "administrator", "komdigi-admin"],
    title: {
      id: "Intermediate Associate Network Administrator",
      en: "Intermediate Associate Network Administrator",
    },
    issuer: {
      id: "Digital Talent Scholarship — Komdigi",
      en: "Digital Talent Scholarship — Komdigi",
    },
    year: "2026",
    group: "Network & Security",
    focus: {
      id: [
        "Routing & Switching",
        "TCP/IP Subnetting",
        "Network Administration",
      ],
      en: [
        "Routing & Switching",
        "TCP/IP Subnetting",
        "Network Administration",
      ],
    },
  },
  {
    id: "komdigi-net-tech",
    fileKey: "komdigi-network-technician",
    matchKeywords: ["technician", "teknisi", "komdigi-tech"],
    title: {
      id: "Intermediate Associate Computer Network Technician",
      en: "Intermediate Associate Computer Network Technician",
    },
    issuer: {
      id: "Digital Talent Scholarship — Komdigi",
      en: "Digital Talent Scholarship — Komdigi",
    },
    year: "2026",
    group: "Network & Security",
    focus: {
      id: ["Topologi Jaringan", "Troubleshooting", "Konfigurasi Perangkat"],
      en: ["Network Topology", "Troubleshooting", "Device Configuration"],
    },
  },
  {
    id: "huawei-sec",
    fileKey: "huawei-network-security",
    matchKeywords: ["security", "huawei-sec", "netsec"],
    title: {
      id: "Network Security Course Completion",
      en: "Network Security Course Completion",
    },
    issuer: {
      id: "Huawei ICT Academy",
      en: "Huawei ICT Academy",
    },
    year: "2026",
    group: "Network & Security",
    focus: {
      id: ["Firewall & ACL", "VPN & Cryptography", "Threat Mitigation"],
      en: ["Firewall & ACL", "VPN & Cryptography", "Threat Mitigation"],
    },
  },
  {
    id: "huawei-net",
    fileKey: "huawei-computer-network",
    matchKeywords: ["huawei", "computer-network", "huawei-net"],
    title: {
      id: "Computer Network Course Completion",
      en: "Computer Network Course Completion",
    },
    issuer: {
      id: "Huawei ICT Academy",
      en: "Huawei ICT Academy",
    },
    year: "2026",
    group: "Network & Security",
    focus: {
      id: ["OSI & TCP/IP", "Routing Protocols", "Enterprise LAN/WAN"],
      en: ["OSI & TCP/IP", "Routing Protocols", "Enterprise LAN/WAN"],
    },
  },
  {
    id: "merdeka-siber",
    fileKey: "merdeka-siber-bug-bounty",
    matchKeywords: ["bounty", "merdeka", "siber", "bug"],
    title: {
      id: "Mastering the Art of Bug Bounty Hunting",
      en: "Mastering the Art of Bug Bounty Hunting",
    },
    issuer: {
      id: "Merdeka Siber",
      en: "Merdeka Siber",
    },
    year: "2026",
    group: "Network & Security",
    focus: {
      id: ["Reconnaissance", "Vulnerability Assessment", "Penetration Testing"],
      en: ["Reconnaissance", "Vulnerability Assessment", "Penetration Testing"],
    },
  },
  {
    id: "digistar-cv",
    fileKey: "digistar-image-processing",
    matchKeywords: ["digistar", "pixel", "pixels", "image"],
    title: {
      id: "From Pixels to Smart Systems: Image Processing & Model Deployment",
      en: "From Pixels to Smart Systems: Image Processing & Model Deployment",
    },
    issuer: {
      id: "Digistar Club",
      en: "Digistar Club",
    },
    year: "2025",
    group: "Dev & AI",
    focus: {
      id: ["Image Processing", "Computer Vision", "Model Deployment"],
      en: ["Image Processing", "Computer Vision", "Model Deployment"],
    },
  },
  {
    id: "dicoding-pm",
    fileKey: "dicoding-manajemen-proyek",
    matchKeywords: ["proyek", "manajemen", "project"],
    title: {
      id: "Belajar Dasar Manajemen Proyek",
      en: "Project Management Fundamentals",
    },
    issuer: {
      id: "Dicoding Indonesia",
      en: "Dicoding Indonesia",
    },
    year: "2026",
    group: "Dev & AI",
    focus: {
      id: ["Project Lifecycle", "Scope & Timeline", "Team Delivery"],
      en: ["Project Lifecycle", "Scope & Timeline", "Team Delivery"],
    },
  },
  {
    id: "falcom-workshop",
    fileKey: "hmtt-falcom-workshop",
    matchKeywords: ["falcom", "hmtt", "workshop"],
    title: {
      id: "Workshop Dunia Kerja — PT Falcom Technology",
      en: "Industry Readiness Workshop — PT Falcom Technology",
    },
    issuer: {
      id: "Himpunan Mahasiswa Teknik Telekomunikasi PENS",
      en: "Telecommunication Engineering Student Association (Hima Telkom) PENS",
    },
    year: "2026",
    group: "Dev & AI",
    focus: {
      id: [
        "Telecom Industry",
        "Engineering Readiness",
        "Professional Workflow",
      ],
      en: [
        "Telecom Industry",
        "Engineering Readiness",
        "Professional Workflow",
      ],
    },
  },
  {
    id: "htb-holmes-ctf",
    fileKey: "HTB_Holmes",
    matchKeywords: ["htb", "holmes"],
    title: {
      id: "Holmes CTF 2026 — Rank 472 / 5.637 Tim (3.975 Pts)",
      en: "Holmes CTF 2026 — Rank 472 / 5,637 Teams (3,975 Pts)",
    },
    issuer: {
      id: "Hack The Box",
      en: "Hack The Box",
    },
    year: "2026",
    group: "Network & Security",
    focus: {
      id: ["Capture The Flag", "46/111 Challenges", "Cybersecurity"],
      en: ["Capture The Flag", "46/111 Challenges", "Cybersecurity"],
    },
  },
  {
    id: "komdigi-fiber-optic",
    fileKey: "FundamentalFiberOptics",
    matchKeywords: ["fiber", "optic"],
    title: {
      id: "Fundamental of Optic Installation & Activation Technician — DEX",
      en: "Fundamental of Optic Installation & Activation Technician — DEX",
    },
    issuer: {
      id: "Digital Talent Scholarship — Komdigi × PENS",
      en: "Digital Talent Scholarship — Komdigi × PENS",
    },
    year: "2026",
    group: "Network & Security",
    focus: {
      id: ["Fiber Optics", "Optic Installation", "Network Activation"],
      en: ["Fiber Optics", "Optic Installation", "Network Activation"],
    },
  },
  {
    id: "gdgoc-robotics",
    fileKey: "RoboticsAutonomous",
    matchKeywords: ["robotics", "autonomous"],
    title: {
      id: "Integrating Embedded Systems for Autonomous Robotics Development",
      en: "Integrating Embedded Systems for Autonomous Robotics Development",
    },
    issuer: {
      id: "Google Developer Group on Campus Indonesia",
      en: "Google Developer Group on Campus Indonesia",
    },
    year: "2026",
    group: "Dev & AI",
    focus: {
      id: ["Embedded Systems", "Autonomous Robotics", "System Integration"],
      en: ["Embedded Systems", "Autonomous Robotics", "System Integration"],
    },
  },
  {
    id: "pens-hackathon",
    fileKey: "HackathonPENS",
    matchKeywords: ["hackathon", "hackathonpens"],
    title: {
      id: "Road to PENS Hackathon 2026 — AI Digital Campus Workers",
      en: "Road to PENS Hackathon 2026 — AI Digital Campus Workers",
    },
    issuer: {
      id: "Politeknik Elektronika Negeri Surabaya (PENS)",
      en: "Electronic Engineering Polytechnic Institute of Surabaya (EEPIS)",
    },
    year: "2026",
    group: "Dev & AI",
    focus: {
      id: ["AI Productivity", "Digital Campus", "Hackathon"],
      en: ["AI Productivity", "Digital Campus", "Hackathon"],
    },
  },
];

export const EDUCATION = [
  {
    period: {
      id: "2024 — Sekarang",
      en: "2024 — Present",
    } satisfies Localized<string>,
    institution: "Politeknik Elektronika Negeri Surabaya (PENS)",
    title: {
      id: "D4 Teknik Telekomunikasi — Semester 6",
      en: "D4 Telecommunication Engineering — Semester 6",
    } satisfies Localized<string>,
    metric: "GPA 3.33 / 4.00",
    detail: {
      id: "Fokus praktik pada sistem komunikasi digital, pengolahan sinyal, jaringan komputer, IoT, embedded system, dan dasar keamanan siber.",
      en: "Hands-on focus on digital communication systems, signal processing, computer networks, IoT, embedded systems, and cybersecurity fundamentals.",
    } satisfies Localized<string>,
  },
  {
    period: {
      id: "2020 — 2023",
      en: "2020 — 2023",
    } satisfies Localized<string>,
    institution: "Madrasah Aliyah Musthafawiyah",
    title: {
      id: "Jurusan MIPA",
      en: "Mathematics & Natural Sciences (MIPA)",
    } satisfies Localized<string>,
    metric: {
      id: "Lulus",
      en: "Graduated",
    } satisfies Localized<string>,
    detail: {
      id: "Pendalaman matematika, fisika, dan fondasi pemecahan masalah analitis.",
      en: "Focused on mathematics, physics, and analytical problem-solving foundations.",
    } satisfies Localized<string>,
  },
];

export const ORGANIZATIONS = [
  {
    period: {
      id: "2026 — Sekarang",
      en: "2026 — Present",
    } satisfies Localized<string>,
    name: "UKM Software Development PENS",
    role: {
      id: "Hacker (Tim Pengembang)",
      en: "Hacker (Developer Team)",
    } satisfies Localized<string>,
    detail: {
      id: "Membangun aplikasi web full-stack secara kolaboratif bersama tim pengembang PENS.",
      en: "Building full-stack web applications collaboratively with the PENS developer team.",
    } satisfies Localized<string>,
  },
  {
    period: {
      id: "2025 — Sekarang",
      en: "2025 — Present",
    } satisfies Localized<string>,
    name: "Google Developer Groups on Campus (GDGoC) PENS",
    role: {
      id: "Anggota",
      en: "Member",
    } satisfies Localized<string>,
    detail: {
      id: "Eksplorasi teknologi web, cloud, dan machine learning bersama komunitas kampus.",
      en: "Exploring web, cloud, and machine learning technologies with the campus developer community.",
    } satisfies Localized<string>,
  },
  {
    period: {
      id: "2025 — 2026",
      en: "2025 — 2026",
    } satisfies Localized<string>,
    name: "UKM Dirgantara PENS",
    role: {
      id: "Anggota",
      en: "Member",
    } satisfies Localized<string>,
    detail: {
      id: "Kolaborasi teknis dan kegiatan rekayasa lintas disiplin di kampus PENS.",
      en: "Technical collaboration and cross-disciplinary engineering activities at PENS.",
    } satisfies Localized<string>,
  },
  {
    period: {
      id: "2025 — 2026",
      en: "2025 — 2026",
    } satisfies Localized<string>,
    name: {
      id: "Suksesi Pemilihan Ketua Hima Telkom PENS",
      en: "HMTT PENS Chair Election Committee",
    } satisfies Localized<string>,
    role: {
      id: "Divisi Humas",
      en: "Public Relations Division",
    } satisfies Localized<string>,
    detail: {
      id: "Koordinasi komunikasi publik Himpunan Mahasiswa Teknik Telekomunikasi.",
      en: "Coordinated public communications for the Telecommunication Engineering Student Association.",
    } satisfies Localized<string>,
  },
];

export const CAPABILITY_SPECS = [
  {
    code: "01",
    domain: "Networking & Security",
    stack: {
      id: "TCP/IP · Topologi Jaringan · Analisis Paket · OSPF & BGP · GNS3 · Cisco Packet Tracer · Wireshark · CTF · Penetration Testing · Cryptography · pwntools",
      en: "TCP/IP · Network Topology · Packet Analysis · OSPF & BGP · GNS3 · Cisco Packet Tracer · Wireshark · CTF · Penetration Testing · Cryptography · pwntools",
    } satisfies Localized<string>,
  },
  {
    code: "02",
    domain: "Backend & Web",
    stack: {
      id: "Go · Python · C/C++ · TypeScript · JavaScript · Next.js · React · Laravel · FastAPI · PostgreSQL · Supabase",
      en: "Go · Python · C/C++ · TypeScript · JavaScript · Next.js · React · Laravel · FastAPI · PostgreSQL · Supabase",
    } satisfies Localized<string>,
  },
  {
    code: "03",
    domain: "Embedded & IoT",
    stack: {
      id: "ESP32 · Arduino · Sensor Ultrasonik · MQTT · WebSocket · I2C · Wokwi",
      en: "ESP32 · Arduino · Ultrasonic Sensor · MQTT · WebSocket · I2C · Wokwi",
    } satisfies Localized<string>,
  },
  {
    code: "04",
    domain: "Vision, Signal & Infra",
    stack: {
      id: "PyTorch · MMDetection · YOLOv8 · ByteTrack · OpenCV · FFT / PSD · Wavelet · Docker · Linux · VMware · Git & GitHub",
      en: "PyTorch · MMDetection · YOLOv8 · ByteTrack · OpenCV · FFT / PSD · Wavelet · Docker · Linux · VMware · Git & GitHub",
    } satisfies Localized<string>,
  },
];

export const HIDDEN_REPOS = new Set([
  "Learn_Dataset_BDD100K",
  "light-of-river",
]);

export const REPO_OVERRIDES: Record<
  string,
  { description?: Localized<string> }
> = {
  "Go-Back-end": {
    description: {
      id: "Implementasi layanan backend, HTTP routing, dan eksperimen concurrency menggunakan Go.",
      en: "Backend service implementation, HTTP routing, and concurrency experiments built with Go.",
    },
  },
  "Backend-KN": {
    description: {
      id: "Layanan backend untuk sistem Point of Sale (POS) Kasir Nasution.",
      en: "Backend service for the Kasir Nasution Point of Sale (POS) system.",
    },
  },
  OneMusic: {
    description: {
      id: "Aplikasi web pemutar musik responsif berbasis TypeScript.",
      en: "Responsive web music player application built with TypeScript.",
    },
  },
};
