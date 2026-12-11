export interface FeaturedProject {
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  metrics: string;
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    index: "01",
    title: "BDD100K Bit-Depth Detection Benchmark",
    category: "Computer Vision",
    year: "2026",
    summary:
      "Evaluasi degradasi dan restorasi citra (kuantisasi 2–8 bit, bilateral filtering, dan CLAHE) terhadap performa deteksi objek Faster R-CNN pada kondisi Daytime, Dawn/Dusk, dan Night.",
    metrics: "MMDetection · Faster R-CNN · BDD100K",
    stack: ["Python", "PyTorch", "MMDetection", "OpenCV", "Colab A100"],
    repoUrl:
      "https://github.com/username_kamu/bdd100k-bitdepth-detection-benchmark",
  },
  {
    index: "02",
    title: "Gogateway — Lightweight Reverse Proxy",
    category: "Backend Systems",
    year: "2026",
    summary:
      "Reverse proxy dan API gateway berbasis Go untuk manajemen routing request, forwarding header, serta pemisahan beban layanan backend secara ringan.",
    metrics: "Go net/http · Low-overhead Routing",
    stack: ["Go", "HTTP/1.1", "Reverse Proxy", "Networking"],
    repoUrl: "https://github.com/username_kamu/gogateway",
  },
  {
    index: "03",
    title: "Acoustic Anomaly Detection (MIMII)",
    category: "Signal Processing",
    year: "2026",
    summary:
      "Pipeline deteksi anomali suara mesin industri (valve, fan, slider) pada SNR -6dB hingga 6dB menggunakan FFT, STFT, dan Interscale Wavelet Correlation (db4) dengan adaptive Tukey thresholding.",
    metrics: "MIMII Dataset · FFT / STFT / Wavelet db4",
    stack: ["Python", "SciPy", "PyWavelets", "Scikit-learn", "SoundFile"],
    repoUrl: "https://github.com/username_kamu/mimii-acoustic-anomaly",
  },
  {
    index: "04",
    title: "FHSS Transceiver Simulation",
    category: "RF & SDR",
    year: "2026",
    summary:
      "Simulasi transceiver Frequency-Hopping Spread Spectrum di GNU Radio Companion dilengkapi custom Embedded Python block untuk kontrol dehopping sinkron.",
    metrics: "GNU Radio · Custom Dehopping Block",
    stack: ["GNU Radio", "Python", "DSP", "RF Systems"],
    repoUrl: "https://github.com/username_kamu/fhss-gnuradio-transceiver",
  },
];

export const TECH_MATRIX = [
  {
    group: "Backend & Networking",
    items: [
      "Go",
      "FastAPI",
      "Python",
      "REST API",
      "OSPF / BGP",
      "Linux Server",
    ],
  },
  {
    group: "Vision & Signal Processing",
    items: [
      "PyTorch",
      "MMDetection",
      "YOLO",
      "NumPy / SciPy",
      "FFT / STFT / Wavelet",
      "GNU Radio",
    ],
  },
  {
    group: "Web & Tooling",
    items: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Git / GitHub",
      "Vercel",
      "Jupyter / Colab",
    ],
  },
];
