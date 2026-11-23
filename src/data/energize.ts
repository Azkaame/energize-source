import {
  BookOpen,
  Compass,
  FlaskConical,
  ScrollText,
  Search,
  Scale,
  ClipboardCheck,
  Award,
  Battery,
  Car,
  Lightbulb,
  Recycle,
  Gavel,
  BookMarked,
  Medal,
  Trophy,
} from "lucide-react";

export const STUDENT = {
  name: "Khofifah",
  initial: "K",
  className: "VIII SMP",
};

export type Article = {
  id: string;
  number: number;
  category: string;
  title: string;
  institution: string;
  date: string;
  description: string;
  /** Ganti dengan URL resmi artikel bila sudah tersedia. */
  url: string;
};

export const ARTICLES: Article[] = [
  {
    id: "artikel-1",
    number: 1,
    category: "Ekosistem Kendaraan Listrik",
    title:
      "Menteri Bahlil Optimis Indonesia Jadi Pionir Ekosistem Baterai Kendaraan Listrik",
    institution: "Kementerian ESDM",
    date: "5 Agustus 2025",
    description:
      "Pemerintah menilai Indonesia berpeluang menjadi pusat pengembangan ekosistem baterai kendaraan listrik karena ketersediaan bahan baku mineral di dalam negeri.",
    url: "https://www.esdm.go.id/en/media-center/news-archives/menteri-bahlil-optimis-indonesia-jadi-pionir-ekosistem-baterai-kendaraan-listrik",
  },
  {
    id: "artikel-2",
    number: 2,
    category: "Kebijakan Hilirisasi",
    title:
      "Panggil Jajaran Menteri dan Satgas Hilirisasi, Presiden Bahas Tindak Lanjut Proyek Hilirisasi Nasional",
    institution: "Sekretariat Negara Republik Indonesia",
    date: "23 Mei 2025",
    description:
      "Pembahasan tindak lanjut proyek hilirisasi nasional yang mencakup pengolahan mineral di dalam negeri sebagai bagian dari strategi ekonomi dan energi.",
    url: "https://www.setneg.go.id/baca/index/panggil_jajaran_menteri_dan_satgas_hilirisasi_presiden_prabowo_bahas_tindak_lanjut_proyek_hilirisasi_nasional",
  },
  {
    id: "artikel-3",
    number: 3,
    category: "Transisi Energi",
    title:
      "Pengembangan Nikel untuk Baterai Electric Vehicles, Bentuk Dukungan terhadap Transisi Energi Indonesia",
    institution: "Kementerian Koordinator Bidang Perekonomian",
    date: "4 Maret 2025",
    description:
      "Pengolahan nikel untuk baterai kendaraan listrik disebut sebagai salah satu dukungan terhadap upaya transisi energi yang sedang berjalan di Indonesia.",
    url: "https://www.ekon.go.id/publikasi/detail/6230/pengembangan-nikel-untuk-baterai-electric-vehicles-bentuk-dukungan-prancis-untuk-transisi-energi-indonesia",
  },
];

export type Question = {
  id: string;
  number: number;
  text: string;
  placeholder: string;
  withStance?: boolean;
};

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    number: 1,
    text: "Mengapa Indonesia mempercepat pengembangan kendaraan listrik?",
    placeholder:
      "Tuliskan alasanmu berdasarkan informasi dari video dan artikel yang telah kamu pelajari.",
  },
  {
    id: "q2",
    number: 2,
    text: "Mengapa nikel menjadi komoditas penting dalam industri kendaraan listrik?",
    placeholder: "Hubungkan jawabanmu dengan penggunaan nikel pada baterai kendaraan listrik.",
  },
  {
    id: "q3",
    number: 3,
    text: "Apa manfaat yang dapat diperoleh Indonesia melalui program hilirisasi nikel?",
    placeholder: "Sebutkan manfaat yang kamu temukan pada sumber informasi resmi.",
  },
  {
    id: "q4",
    number: 4,
    text: "Menurut pendapatmu, apakah kendaraan listrik merupakan solusi terbaik untuk mendukung transisi energi di Indonesia? Jelaskan alasanmu berdasarkan informasi yang telah dipelajari.",
    placeholder:
      "Tuliskan pendapatmu beserta alasan dan bukti yang mendukung dari sumber yang kamu baca.",
    withStance: true,
  },
  {
    id: "q5",
    number: 5,
    text: "Informasi apa yang masih ingin kamu ketahui sebelum mempelajari materi energi?",
    placeholder: "Tuliskan hal yang masih ingin kamu cari tahu tentang energi dan transisi energi.",
  },
];

export const STANCE_OPTIONS = ["Ya", "Tidak", "Belum dapat menentukan"] as const;
export type Stance = (typeof STANCE_OPTIONS)[number];

export const LEARNING_INFO = [
  { label: "Mata Pelajaran", value: "Ilmu Pengetahuan Alam (IPA)", icon: FlaskConical },
  { label: "Fase", value: "D", icon: Compass },
  { label: "Kelas", value: "VIII SMP", icon: BookOpen },
  { label: "Topik", value: "Energi", icon: ScrollText },
  { label: "Model Pembelajaran", value: "Problem Based Learning (PBL)", icon: Scale },
  { label: "Pendekatan", value: "Socio-Scientific Issues (SSI)", icon: Search },
  {
    label: "Isu Pembelajaran",
    value: "Kendaraan Listrik dan Hilirisasi Nikel sebagai Upaya Transisi Energi Indonesia",
    icon: ClipboardCheck,
  },
];

export const OBJECTIVES = [
  "Menjelaskan pengertian energi dan berbagai bentuk energi.",
  "Menganalisis perubahan dan perpindahan energi dalam kehidupan sehari-hari.",
  "Menghubungkan penggunaan kendaraan listrik dengan kebutuhan dan sumber energi.",
  "Mengidentifikasi manfaat serta dampak pengembangan industri baterai.",
  "Menyusun keputusan terhadap isu transisi energi berdasarkan bukti ilmiah.",
];

export const VIDEO = {
  id: "0KubAzr6jGE",
  url: "https://youtu.be/0KubAzr6jGE",
  title:
    "Keterangan Pers Menteri ESDM Bahlil Lahadalia – Percepatan Hilirisasi dan Ekosistem Baterai Kendaraan Listrik",
  source: "Kementerian Energi dan Sumber Daya Mineral",
};


/* --------------------------- Bukti isu (dashboard) -------------------------- */

export const HERO = {
  title: "Apakah Kendaraan Listrik Benar-Benar Menjadi Solusi Transisi Energi Indonesia?",
  paragraphs: [
    "Indonesia sedang mempercepat penggunaan kendaraan listrik untuk mengurangi emisi gas rumah kaca dan ketergantungan terhadap bahan bakar fosil. Untuk mendukung program tersebut, pemerintah juga mengembangkan industri baterai berbahan baku nikel.",
    "Di sisi lain, berbagai pihak mengingatkan bahwa peningkatan kebutuhan nikel juga dapat menimbulkan tantangan terhadap lingkungan dan masyarakat apabila tidak dikelola secara berkelanjutan.",
  ],
  question: "Lalu, apakah kendaraan listrik benar-benar menjadi solusi terbaik bagi Indonesia?",
  closing:
    "Pertanyaan tersebut akan kamu jawab setelah mempelajari seluruh materi energi melalui e-modul ENERGIZE.",
};

export const EVIDENCE_1 = {
  id: "bukti-1",
  label: "Bukti 1",
  claim: "Kendaraan listrik menjadi bagian dari strategi transisi energi Indonesia.",
  video: {
    id: "0KubAzr6jGE",
    url: "https://youtu.be/0KubAzr6jGE",
    title:
      "Keterangan Pers Menteri ESDM Bahlil Lahadalia — Percepatan Hilirisasi dan Ekosistem Kendaraan Listrik",
    source: "Kementerian ESDM",
  },
  article: {
    title: "Menteri Bahlil Optimis Indonesia Jadi Pionir Ekosistem Baterai Kendaraan Listrik",
    source: "Kementerian ESDM",
    url: "https://www.esdm.go.id/en/media-center/news-archives/menteri-bahlil-optimis-indonesia-jadi-pionir-ekosistem-baterai-kendaraan-listrik",
  },
};

export const EVIDENCE_2 = {
  id: "bukti-2",
  label: "Bukti 2",
  claim: "Pengembangan industri nikel juga menghadapi tantangan lingkungan dan keberlanjutan.",
  article: {
    title: "Ambisi Transisi Energi Indonesia: Hilirisasi Nikel dan Tantangan Tata Kelola",
    source: "Natural Resource Governance Institute",
    url: "https://resourcegovernance.org/id/articles/indonesia-energy-transition-ambitions-nickel-downstreaming-and-beyond",
    summary:
      "Artikel ini menjelaskan bahwa hilirisasi nikel membuka peluang besar bagi Indonesia dalam rantai pasok baterai kendaraan listrik dunia, tetapi juga menekankan pentingnya tata kelola yang baik agar manfaat ekonomi tidak diikuti oleh dampak sosial dan lingkungan yang merugikan.",
  },
};

export const INITIAL_STANCE_OPTIONS = [
  "Kendaraan listrik merupakan solusi terbaik.",
  "Kendaraan listrik bukan solusi terbaik.",
  "Saya belum dapat memutuskan.",
] as const;

/* ------------------------------ Kegiatan 1–5 ------------------------------ */

export type UnitTask =
  | "video"
  | "artikel"
  | "pemantik"
  | "match"
  | "order"
  | "classify"
  | "decision";

export type LearningUnit = {
  id: string;
  number: number;
  slug: string;
  title: string;
  stage: string;
  summary: string;
  icon: typeof Lightbulb;
  duration: string;
  material: { heading: string; paragraphs: string[]; points?: string[] };
  tasks: UnitTask[];
  taskLabels: Record<string, string>;
};

export const LEARNING_UNITS: LearningUnit[] = [
  {
    id: "kp-1",
    number: 1,
    slug: "1",
    title: "Orientasi Masalah: Energi di Sekitar Kita",
    stage: "Orientasi Masalah",
    summary:
      "Mengenali isu kendaraan listrik dan hilirisasi nikel serta konsep dasar energi.",
    icon: Lightbulb,
    duration: "12 menit",
    material: {
      heading: "Pengertian dan Bentuk Energi",
      paragraphs: [
        "Energi adalah kemampuan untuk melakukan usaha. Setiap aktivitas yang kita lakukan, mulai dari berjalan, menyalakan lampu, sampai menjalankan kendaraan, selalu membutuhkan energi.",
        "Energi tidak dapat diciptakan dan tidak dapat dimusnahkan, tetapi dapat berubah bentuk dari satu bentuk ke bentuk lain. Prinsip ini dikenal sebagai hukum kekekalan energi.",
      ],
      points: [
        "Energi kinetik: energi yang dimiliki benda karena gerakannya.",
        "Energi potensial: energi yang tersimpan karena kedudukan atau keadaan benda.",
        "Energi kimia: energi yang tersimpan dalam ikatan zat, misalnya pada baterai dan bahan bakar.",
        "Energi listrik: energi yang berhubungan dengan aliran muatan listrik.",
        "Energi kalor dan energi cahaya: energi yang berpindah dalam bentuk panas dan cahaya.",
      ],
    },
    tasks: ["video", "artikel", "pemantik"],
    taskLabels: {
      video: "Menonton video pengantar isu",
      artikel: "Membaca tiga sumber informasi resmi",
      pemantik: "Menjawab lima pertanyaan pemantik",
    },
  },
  {
    id: "kp-2",
    number: 2,
    slug: "2",
    title: "Perubahan dan Perpindahan Energi",
    stage: "Mengumpulkan Informasi",
    summary: "Mencocokkan peristiwa sehari-hari dengan bentuk perubahan energinya.",
    icon: Battery,
    duration: "10 menit",
    material: {
      heading: "Perubahan Bentuk Energi",
      paragraphs: [
        "Perubahan energi terjadi ketika energi berpindah dari satu bentuk ke bentuk lain. Contohnya, energi kimia pada baterai berubah menjadi energi listrik, lalu berubah lagi menjadi energi gerak pada motor listrik.",
        "Pada setiap perubahan energi, sebagian energi berubah menjadi bentuk yang tidak dimanfaatkan, misalnya kalor. Karena itu, tidak seluruh energi masukan berubah menjadi energi yang berguna.",
      ],
    },
    tasks: ["match"],
    taskLabels: { match: "Mencocokkan peristiwa dengan perubahan energi" },
  },
  {
    id: "kp-3",
    number: 3,
    slug: "3",
    title: "Dari Mana Sumber Energi Listrik Kita Berasal?",
    stage: "Menganalisis Bukti",
    summary: "Membandingkan sumber energi dan menilai dukungannya bagi transisi energi.",
    icon: Car,
    duration: "10 menit",
    material: {
      heading: "Aliran Energi pada Kendaraan Listrik",
      paragraphs: [
        "Kendaraan listrik memperoleh energi dari listrik yang disimpan dalam baterai. Listrik tersebut dihasilkan oleh pembangkit listrik, kemudian disalurkan melalui jaringan listrik hingga sampai ke stasiun pengisian daya.",
        "Karena sumber listriknya berasal dari pembangkit, jenis sumber energi yang digunakan pembangkit ikut menentukan seberapa bersih kendaraan listrik tersebut bagi lingkungan.",
      ],
    },
    tasks: ["order"],
    taskLabels: { order: "Menyelidiki dan menilai sumber energi" },
  },
  {
    id: "kp-4",
    number: 4,
    slug: "4",
    title: "Manfaat dan Tantangan Hilirisasi Nikel serta Kendaraan Listrik",
    stage: "Menganalisis Bukti",
    summary: "Memilah bukti manfaat, tantangan, dan informasi yang masih perlu dicari.",
    icon: Recycle,
    duration: "8 menit",
    material: {
      heading: "Nikel dan Industri Baterai",
      paragraphs: [
        "Nikel merupakan salah satu bahan baku yang digunakan pada beberapa jenis baterai kendaraan listrik. Hilirisasi berarti mengolah bahan mentah menjadi produk bernilai tambah di dalam negeri.",
        "Berdasarkan sumber informasi resmi yang telah kamu baca, program hilirisasi nikel memiliki manfaat, tetapi juga menghadirkan tantangan lingkungan, ekonomi, dan sosial yang perlu dikaji secara ilmiah.",
      ],
    },
    tasks: ["classify"],
    taskLabels: { classify: "Memilah bukti manfaat dan tantangan" },
  },
  {
    id: "kp-5",
    number: 5,
    slug: "5",
    title: "Menyusun Keputusan Berbasis Bukti",
    stage: "Menyusun Keputusan",
    summary: "Menyusun klaim, bukti, dan alasan terhadap isu transisi energi.",
    icon: Gavel,
    duration: "5 menit",
    material: {
      heading: "Klaim, Bukti, dan Alasan",
      paragraphs: [
        "Keputusan ilmiah disusun dari tiga bagian: klaim (pendapat atau posisi), bukti (data atau informasi dari sumber terpercaya), dan alasan (penjelasan yang menghubungkan bukti dengan klaim).",
        "Pada kegiatan ini, kamu menyusun keputusanmu sendiri terhadap isu percepatan kendaraan listrik dan hilirisasi nikel di Indonesia.",
      ],
    },
    tasks: ["decision"],
    taskLabels: { decision: "Menyusun klaim, bukti, dan alasan" },
  },
];

/* ------------------------- Data aktivitas interaktif ------------------------ */

export const MATCH_PAIRS = [
  { id: "m1", event: "Baterai kendaraan listrik menyalakan motor penggerak", answer: "Energi kimia → energi listrik → energi gerak" },
  { id: "m2", event: "Lampu belajar menyala saat sakelar dinyalakan", answer: "Energi listrik → energi cahaya dan kalor" },
  { id: "m3", event: "Panel surya di atap sekolah menghasilkan listrik", answer: "Energi cahaya → energi listrik" },
  { id: "m4", event: "Air terjun memutar turbin pembangkit listrik", answer: "Energi potensial → energi gerak → energi listrik" },
];

export const ORDER_STEPS = [
  { id: "o1", label: "Pembangkit listrik menghasilkan energi listrik" },
  { id: "o2", label: "Energi listrik disalurkan melalui jaringan transmisi" },
  { id: "o3", label: "Stasiun pengisian daya mengisi baterai kendaraan" },
  { id: "o4", label: "Baterai menyimpan energi dalam bentuk energi kimia" },
  { id: "o5", label: "Motor listrik mengubah energi listrik menjadi energi gerak" },
];

export const CLASSIFY_ITEMS = [
  { id: "c1", label: "Bahan mentah diolah di dalam negeri sehingga nilai tambahnya meningkat", group: "manfaat" },
  { id: "c2", label: "Terbukanya lapangan kerja pada industri pengolahan", group: "manfaat" },
  { id: "c3", label: "Penguatan rantai pasok baterai kendaraan listrik nasional", group: "manfaat" },
  { id: "c4", label: "Perlunya pengelolaan limbah industri pengolahan", group: "tantangan" },
  { id: "c5", label: "Kebutuhan energi besar pada proses pengolahan", group: "tantangan" },
  { id: "c6", label: "Perlunya perhatian terhadap dampak sosial di wilayah tambang", group: "tantangan" },
] as const;

/* --------------------------------- Evaluasi -------------------------------- */

export type QuizItem = {
  id: string;
  stimulus?: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};

export const QUIZ: QuizItem[] = [
  {
    id: "e1",
    stimulus: "ps1",
    question:
      "Berdasarkan informasi pada stimulus, pemerintah mendorong penggunaan kendaraan listrik sebagai bagian dari transisi energi. Agar kendaraan listrik dapat berfungsi sebagaimana mestinya, pernyataan yang paling tepat adalah ....",
    options: [
      "kendaraan listrik memerlukan energi yang kemudian diubah menjadi gerak melalui sistem motor listrik.",
      "kendaraan listrik memerlukan energi yang disimpan dalam baterai untuk mendukung seluruh sistem kendaraan bekerja.",
      "kendaraan listrik memerlukan energi agar komponen kelistrikan dan motor dapat menjalankan fungsinya secara terpadu.",
      "kendaraan listrik memerlukan energi yang berasal dari baterai sehingga berbagai komponen dapat bekerja sesuai fungsinya.",
    ],
    correct: 3,
    explanation:
      "Baterai menjadi sumber energi kendaraan listrik sehingga seluruh komponen, termasuk motor dan sistem kelistrikan, dapat bekerja sesuai fungsinya.",
  },
  {
    id: "e2",
    question:
      "Saat sebuah mobil listrik melaju di jalan, terjadi beberapa perubahan energi. Urutan perubahan energi yang paling sesuai adalah ....",
    options: [
      "energi kimia pada baterai → energi listrik → energi gerak disertai sebagian energi panas dan bunyi.",
      "energi kimia pada baterai → energi gerak → energi listrik disertai sebagian energi panas dan bunyi.",
      "energi listrik pada baterai → energi kimia → energi gerak disertai sebagian energi panas dan bunyi.",
      "energi listrik pada baterai → energi panas → energi gerak disertai sebagian energi bunyi.",
    ],
    correct: 0,
    explanation:
      "Energi kimia baterai berubah menjadi energi listrik, lalu motor mengubahnya menjadi energi gerak dengan sebagian menjadi panas dan bunyi.",
  },
  {
    id: "e3",
    question:
      "Perhatikan pernyataan berikut. (1) Kendaraan listrik memperoleh energi dari baterai. (2) Baterai harus diisi ulang menggunakan energi listrik. (3) Sumber pembangkit listrik dapat berbeda di setiap daerah. Berdasarkan informasi tersebut, kesimpulan yang paling tepat adalah ....",
    options: [
      "cara kerja kendaraan listrik tidak dipengaruhi oleh sumber energi listrik yang digunakan.",
      "manfaat kendaraan listrik hanya ditentukan oleh kapasitas baterai yang dimiliki.",
      "sumber energi listrik yang digunakan untuk mengisi baterai dapat memengaruhi manfaat penggunaan kendaraan listrik.",
      "kendaraan listrik hanya dapat digunakan apabila seluruh listrik berasal dari energi terbarukan.",
    ],
    correct: 2,
    explanation:
      "Karena listrik pengisi baterai berasal dari pembangkit yang berbeda-beda, manfaat lingkungan kendaraan listrik bergantung pada sumber listriknya.",
  },
  {
    id: "e4",
    question:
      "Mengapa pengembangan kendaraan listrik dianggap sebagai salah satu bagian dari transisi energi di Indonesia?",
    options: [
      "karena kendaraan listrik mengurangi penggunaan energi dalam seluruh sektor kehidupan.",
      "karena kendaraan listrik mendukung upaya mengurangi ketergantungan pada bahan bakar fosil menuju sistem energi yang lebih berkelanjutan.",
      "karena kendaraan listrik tidak lagi memerlukan sumber energi untuk dapat beroperasi.",
      "karena kendaraan listrik dapat menggantikan seluruh kebutuhan energi nasional.",
    ],
    correct: 1,
    explanation:
      "Transisi energi berarti beralih dari energi fosil menuju sistem energi yang lebih berkelanjutan.",
  },
  {
    id: "e5",
    stimulus: "ps2",
    question:
      "Sebuah sekolah berencana mengganti seluruh sepeda motor operasional menjadi kendaraan listrik. Sebelum keputusan tersebut diambil, informasi manakah yang paling penting dikaji terlebih dahulu?",
    options: [
      "Ketersediaan sumber listrik, infrastruktur pengisian daya, serta dampak penggunaan kendaraan listrik terhadap lingkungan di daerah tersebut.",
      "Harga kendaraan listrik, variasi warna kendaraan, serta jumlah kendaraan listrik yang dijual di wilayah tersebut.",
      "Jumlah kendaraan listrik yang telah dimiliki masyarakat, lokasi dealer kendaraan, serta biaya perawatan tahunan kendaraan.",
      "Merek kendaraan listrik yang paling banyak digunakan, kapasitas bagasi kendaraan, serta desain kendaraan yang tersedia.",
    ],
    correct: 0,
    explanation:
      "Keputusan berbasis bukti mempertimbangkan ketersediaan energi, infrastruktur pengisian daya, dan dampak lingkungannya.",
  },
  {
    id: "e6",
    question:
      "Pendapat 1: “Kendaraan listrik perlu dikembangkan karena dapat mengurangi penggunaan bahan bakar fosil.” Pendapat 2: “Pengembangan kendaraan listrik harus tetap memperhatikan dampak lingkungan akibat produksi baterai.” Berdasarkan kedua pendapat tersebut, simpulan yang paling tepat adalah ....",
    options: [
      "Kendaraan listrik sebaiknya tidak dikembangkan karena proses produksi baterai memerlukan sumber daya alam.",
      "Kendaraan listrik perlu dikembangkan dengan tetap memperhatikan pengelolaan sumber daya dan dampak lingkungannya secara berkelanjutan.",
      "Kendaraan listrik lebih baik digunakan apabila seluruh kendaraan berbahan bakar fosil dihentikan dalam waktu yang bersamaan.",
      "Kendaraan listrik akan memberikan manfaat apabila seluruh listrik di Indonesia berasal dari energi terbarukan.",
    ],
    correct: 1,
    explanation:
      "Kedua pendapat dapat dipadukan: manfaat pengurangan energi fosil tetap dijalankan disertai pengelolaan dampak lingkungan.",
  },
  {
    id: "e7",
    question:
      "Kota A sebagian besar listriknya berasal dari PLTU batu bara, sedangkan Kota B sebagian besar dari PLTA dan PLTS. Jika tujuan utama penggunaan kendaraan listrik adalah mengurangi emisi gas rumah kaca, maka pernyataan yang paling tepat adalah ....",
    options: [
      "Kedua kota memiliki manfaat lingkungan yang sama karena sama-sama menggunakan kendaraan listrik.",
      "Kota A dan Kota B memiliki manfaat yang sama karena kendaraan listrik tidak menghasilkan emisi saat digunakan.",
      "Kota B berpotensi memperoleh manfaat lingkungan yang lebih besar karena sebagian besar listrik berasal dari sumber energi rendah emisi.",
      "Kota A lebih efektif karena pembangkit listrik berbahan bakar fosil mampu menghasilkan energi dalam jumlah lebih besar.",
    ],
    correct: 2,
    explanation:
      "Emisi total bergantung pada sumber pembangkit; listrik rendah emisi memberi manfaat lingkungan lebih besar.",
  },
  {
    id: "e8",
    question:
      "Berdasarkan seluruh informasi yang telah kamu pelajari, pernyataan yang paling tepat mengenai pengembangan kendaraan listrik di Indonesia adalah ....",
    options: [
      "Kendaraan listrik merupakan solusi transisi energi yang perlu dikembangkan dengan mempertimbangkan aspek energi, lingkungan, ekonomi, dan sosial secara seimbang.",
      "Kendaraan listrik merupakan solusi terbaik sehingga seluruh kendaraan berbahan bakar fosil perlu segera diganti tanpa mempertimbangkan kondisi daerah.",
      "Kendaraan listrik belum layak dikembangkan karena masih memerlukan energi listrik untuk mengisi baterainya.",
      "Kendaraan listrik hanya akan memberikan manfaat apabila seluruh industri baterai dihentikan untuk mengurangi dampak lingkungan.",
    ],
    correct: 0,
    explanation:
      "Keputusan sosiosaintifik yang baik menimbang aspek energi, lingkungan, ekonomi, dan sosial secara seimbang.",
  },
];

/* --------------------------------- Lencana -------------------------------- */

export const BADGES = [
  {
    id: "b1",
    name: "Penjelajah Isu",
    description: "Menyelesaikan Kegiatan Pembelajaran 1.",
    icon: Compass,
  },
  {
    id: "b2",
    name: "Pembaca Kritis",
    description: "Membaca seluruh sumber informasi resmi.",
    icon: BookMarked,
  },
  {
    id: "b3",
    name: "Analis Energi",
    description: "Menyelesaikan Kegiatan Pembelajaran 2 dan 3.",
    icon: FlaskConical,
  },
  {
    id: "b4",
    name: "Penimbang Dampak",
    description: "Menyelesaikan Kegiatan Pembelajaran 4.",
    icon: Scale,
  },
  {
    id: "b5",
    name: "Pengambil Keputusan",
    description: "Menyusun keputusan berbasis bukti pada Kegiatan 5.",
    icon: Award,
  },
  {
    id: "b6",
    name: "Ahli Evaluasi",
    description: "Memperoleh nilai evaluasi minimal 80.",
    icon: Trophy,
  },
  {
    id: "b7",
    name: "Tuntas ENERGIZE",
    description: "Menyelesaikan seluruh kegiatan pembelajaran.",
    icon: Medal,
  },
];
