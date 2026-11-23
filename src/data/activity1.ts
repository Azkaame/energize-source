/* Konten Activity 1 — "Mengapa benda di sekitar kita dapat bekerja dan bergerak?" */

export const A1_OBJECTS = [
  { emoji: "📱", label: "HP" },
  { emoji: "💡", label: "Lampu" },
  { emoji: "🪭", label: "Kipas" },
  { emoji: "🚲", label: "Sepeda listrik" },
  { emoji: "🚗", label: "Mobil listrik" },
];

export const A1_PREDICTION_QUESTION =
  "Menurutmu, benda manakah yang dapat bekerja tanpa memerlukan energi?";

export const A1_PREDICTION_OPTIONS = ["HP", "Lampu", "Kipas", "Mobil listrik", "Tidak ada"];

export const A1_VIDEO = {
  id: "6GplawseLDE",
  url: "https://youtu.be/6GplawseLDE",
  title: "Mengapa kendaraan listrik dapat bergerak?",
};

export const A1_VIDEO_GUIDES = [
  "Perhatikan bagaimana kendaraan listrik dapat bergerak.",
  "Amati dari mana energi kendaraan tersebut berasal.",
  "Perhatikan apa yang terjadi ketika energi pada kendaraan mulai berkurang.",
];

export const A1_VIDEO_QUESTIONS = [
  { id: "v1", text: "Mengapa kendaraan pada video tersebut dapat bergerak?" },
  { id: "v2", text: "Dari mana sumber energi kendaraan tersebut berasal?" },
  {
    id: "v3",
    text: "Apakah kendaraan berbahan bakar bensin dan kendaraan listrik sama-sama membutuhkan energi? Jelaskan.",
  },
  {
    id: "v4",
    text: "Menurutmu, apakah energi benar-benar hilang ketika baterai kendaraan habis? Jelaskan alasanmu.",
  },
];

export const A1_DRAG_ITEMS = [
  { id: "d1", emoji: "📱", label: "HP", answer: "Baterai" },
  { id: "d2", emoji: "💡", label: "Lampu", answer: "Listrik" },
  { id: "d3", emoji: "🛵", label: "Motor", answer: "Bensin" },
  { id: "d4", emoji: "🚙", label: "Mobil listrik", answer: "Baterai" },
  { id: "d5", emoji: "🪭", label: "Kipas", answer: "Listrik" },
];

export const A1_ENERGY_SOURCES = ["Baterai", "Listrik", "Bensin"];

export const A1_ARTICLE = {
  title: "Mengapa Indonesia Mengembangkan Kendaraan Listrik?",
  paragraphs: [
    "Pemerintah Indonesia mendorong penggunaan kendaraan listrik sebagai bagian dari transisi energi. Kendaraan listrik diharapkan dapat mengurangi penggunaan bahan bakar fosil sekaligus menurunkan emisi gas rumah kaca di kota-kota besar.",
    "Indonesia memiliki cadangan nikel terbesar di dunia. Nikel merupakan bahan utama pembuatan baterai kendaraan listrik, sehingga pemerintah membangun industri baterai terintegrasi dari penambangan, pengolahan, hingga produksi sel baterai di dalam negeri.",
    "Meskipun demikian, pembangunan industri baterai juga memerlukan energi dan sumber daya alam dalam jumlah besar. Karena itu, pengembangan kendaraan listrik selalu dibahas bersama upaya meningkatkan pemanfaatan energi baru terbarukan.",
  ],
  links: [
    {
      title: "Indonesia Bangun Industri Baterai Listrik Terintegrasi",
      source: "Kementerian ESDM",
      url: "https://www.esdm.go.id/id/media-center/arsip-berita",
    },
    {
      title: "Optimisme Indonesia Menjadi Pionir Ekosistem Baterai Kendaraan Listrik",
      source: "Kementerian ESDM",
      url: "https://www.esdm.go.id/id/media-center/arsip-berita",
    },
  ],
  question:
    "Mengapa pemerintah Indonesia tetap mendorong penggunaan kendaraan listrik meskipun pembuatan baterainya juga membutuhkan energi dan sumber daya alam?",
};

export const A1_INVESTIGATION_TABLE = [
  { benda: "Lampu", sumber: "Listrik", hasil: "Menghasilkan cahaya" },
  { benda: "Sepeda listrik", sumber: "Baterai", hasil: "Bergerak" },
  { benda: "Mobil listrik", sumber: "Baterai", hasil: "Bergerak" },
  { benda: "Kipas angin", sumber: "Listrik", hasil: "Baling-baling berputar" },
];

export const A1_CONCEPT_QUESTIONS = [
  { id: "k1", text: "Mengapa semua benda tersebut dapat bekerja?" },
  { id: "k2", text: "Apa yang terjadi apabila energi pada benda tersebut habis?" },
  {
    id: "k3",
    text: "Berdasarkan hasil pengamatanmu, bagaimana pengertian energi menurutmu?",
  },
];

export const A1_PEER_ANSWERS = [
  {
    name: "Siswa A",
    text: "Energi itu sesuatu yang dibutuhkan benda supaya bisa menyala atau bergerak. Kalau energinya habis, bendanya berhenti.",
  },
  {
    name: "Siswa B",
    text: "Menurutku energi adalah kemampuan untuk melakukan usaha. Energi bisa berubah bentuk, misalnya dari baterai jadi gerak.",
  },
  {
    name: "Siswa C",
    text: "Energi tidak terlihat, tetapi hasilnya terlihat. Contohnya lampu jadi terang dan kipas jadi berputar.",
  },
];

export const A1_CLARIFICATION =
  "Berdasarkan hasil pengamatan dan investigasi yang telah dilakukan, dapat disimpulkan bahwa energi merupakan kemampuan untuk melakukan usaha atau menyebabkan terjadinya perubahan. Energi memungkinkan berbagai benda bekerja, misalnya lampu menghasilkan cahaya, kipas angin berputar, dan kendaraan bergerak. Energi tidak dapat diciptakan maupun dimusnahkan, tetapi dapat berubah dari satu bentuk ke bentuk lainnya.";

export const A1_ENERGY_CHAIN = [
  "Baterai",
  "Energi Listrik",
  "Motor Listrik",
  "Energi Gerak",
  "Sepeda/Mobil Bergerak",
];

export const A1_DID_YOU_KNOW =
  "Ketika sepeda atau mobil listrik bergerak, energi yang tersimpan dalam baterai tidak hilang, tetapi berubah menjadi energi gerak, panas, dan bunyi. Perubahan energi seperti ini juga terjadi pada banyak alat yang kita gunakan setiap hari.";

export const A1_FACTS = [
  {
    label: "Fakta 1",
    text: "Kendaraan listrik menghasilkan emisi lebih rendah saat digunakan dibanding kendaraan berbahan bakar bensin.",
  },
  {
    label: "Fakta 2",
    text: "Produksi baterai kendaraan listrik membutuhkan nikel sehingga perlu dikelola secara bertanggung jawab agar dampak lingkungannya dapat diminimalkan.",
  },
];

export const A1_ISSUE_OPTIONS = ["Ya", "Tidak", "Ya, dengan syarat"];

export const A1_STEPS = [
  "Mengamati",
  "Menyelidiki",
  "Menemukan Konsep",
  "Menghubungkan Isu",
  "Evaluasi Formatif",
];

export type A1QuizItem = {
  id: string;
  question: string;
  intro?: string[];
  options: string[];
  correct: number;
};

export const A1_QUIZ: A1QuizItem[] = [
  {
    id: "a1q1",
    question: "Sepeda listrik dapat bergerak karena terjadi perubahan energi ....",
    options: [
      "Energi listrik → energi kimia",
      "Energi kimia → energi listrik → energi gerak",
      "Energi gerak → energi panas",
      "Energi panas → energi listrik",
    ],
    correct: 1,
  },
  {
    id: "a1q2",
    question: "Persamaan ketiga aktivitas tersebut adalah ....",
    intro: ["Lampu menyala", "Kipas angin berputar", "Mobil listrik bergerak"],
    options: [
      "Memerlukan energi agar dapat berfungsi.",
      "Menghasilkan energi baru.",
      "Mengubah energi menjadi massa.",
      "Menghasilkan bahan bakar.",
    ],
    correct: 0,
  },
  {
    id: "a1q3",
    question: "Mengapa kendaraan listrik tetap membutuhkan energi?",
    options: [
      "Agar warna mobil tidak berubah.",
      "Agar baterai menjadi lebih berat.",
      "Karena motor listrik memerlukan energi untuk menghasilkan gerak.",
      "Karena roda memerlukan udara.",
    ],
    correct: 2,
  },
  {
    id: "a1q4",
    question: "Ketika baterai sepeda listrik habis, kendaraan berhenti karena ....",
    options: [
      "Rodanya rusak.",
      "Energi yang digunakan untuk menggerakkan motor sudah tidak tersedia.",
      "Jalannya menanjak.",
      "Lampunya mati.",
    ],
    correct: 1,
  },
  {
    id: "a1q5",
    question: "Kesimpulan yang paling tepat mengenai energi adalah ....",
    options: [
      "Energi hanya dimiliki kendaraan listrik.",
      "Energi dapat diciptakan.",
      "Energi memungkinkan benda melakukan usaha atau menyebabkan perubahan.",
      "Energi akan hilang ketika digunakan.",
    ],
    correct: 2,
  },
];

export const A1_CHALLENGE_STORY =
  "Dina berangkat ke sekolah menggunakan sepeda listrik sejauh 5 km. Saat perjalanan pulang, baterai hampir habis sehingga Dina memutuskan mengurangi kecepatan dan mematikan lampu yang tidak diperlukan.";

export const A1_CHALLENGE_QUESTIONS = [
  {
    id: "ch1",
    text: "Mengapa sepeda listrik Dina tetap membutuhkan energi meskipun tidak menggunakan bensin?",
  },
  {
    id: "ch2",
    text: "Jelaskan perubahan energi yang terjadi pada sepeda listrik ketika digunakan!",
  },
  {
    id: "ch3",
    text: "Apa yang dapat dilakukan Dina agar energi pada baterai digunakan lebih efisien?",
  },
];

export const A1_LIKERT_STATEMENTS = [
  {
    id: "r1",
    text: "Saya memahami bahwa semua benda memerlukan energi agar dapat berfungsi.",
  },
  { id: "r2", text: "Saya dapat menjelaskan perubahan energi pada kendaraan listrik." },
  { id: "r3", text: "Saya mulai menyadari pentingnya menggunakan energi secara bijaksana." },
];

export const A1_LIKERT_SCALE = ["STS", "TS", "S", "SS"];
