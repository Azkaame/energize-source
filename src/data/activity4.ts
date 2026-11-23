/* Konten Activity 4 — "Manfaat dan tantangan hilirisasi nikel serta kendaraan listrik" */

export const A4_INTRO =
  "Kamu sudah menyelidiki bentuk energi, asal energi, dan sumber energi listrik. Sekarang kamu akan menelusuri satu rantai panjang: dari nikel yang ditambang di Indonesia sampai menjadi kendaraan listrik yang berjalan di jalan raya. Tugasmu bukan menyimpulkan cepat, melainkan mengumpulkan bukti tentang manfaat sekaligus tantangannya.";

export const A4_RECALL_QUESTION =
  "Sebelum melanjutkan, tuliskan kembali dengan bahasamu sendiri: apa masalah utama yang sedang kita selidiki pada e-modul ini?";

export const A4_CHAIN = [
  { id: "n1", emoji: "⛏️", label: "Nikel ditambang", note: "Bijih nikel diambil dari wilayah pertambangan." },
  { id: "n2", emoji: "🏭", label: "Diolah (hilirisasi)", note: "Bijih diolah menjadi bahan setengah jadi bernilai tambah." },
  { id: "n3", emoji: "🧪", label: "Bahan baku baterai", note: "Bahan olahan masuk ke rantai produksi baterai." },
  { id: "n4", emoji: "🔋", label: "Baterai", note: "Baterai menyimpan energi dalam bentuk energi kimia." },
  { id: "n5", emoji: "⚡", label: "Motor listrik", note: "Energi listrik diubah menjadi energi gerak." },
  { id: "n6", emoji: "🚗", label: "Kendaraan listrik", note: "Kendaraan digunakan untuk transportasi sehari-hari." },
];

export const A4_CHAIN_QUESTIONS = [
  { id: "k1", text: "Pada tahap mana energi disimpan, dan dalam bentuk energi apa?" },
  { id: "k2", text: "Mengapa nikel dapat dikaitkan dengan pengembangan kendaraan listrik?" },
];

export const A4_ARTICLE = {
  title: "Hilirisasi Nikel dan Ekosistem Baterai Kendaraan Listrik",
  paragraphs: [
    "Pemerintah menyebut hilirisasi sebagai upaya mengolah bahan mentah di dalam negeri agar nilai tambahnya meningkat, industri dalam negeri menguat, dan lapangan kerja bertambah. Nikel menjadi salah satu mineral yang berkaitan dengan pengembangan industri baterai kendaraan listrik.",
    "Di sisi lain, lembaga kajian tata kelola sumber daya alam mengingatkan bahwa pertambangan dan pengolahan nikel memerlukan energi besar serta berpotensi menimbulkan dampak lingkungan dan sosial apabila tata kelolanya lemah. Pengelolaan baterai setelah masa pakai juga menjadi persoalan yang perlu disiapkan sejak awal.",
  ],
  links: [
    {
      title: "Menteri Bahlil Optimis Indonesia Jadi Pionir Ekosistem Baterai Kendaraan Listrik",
      source: "Kementerian ESDM",
      url: "https://www.esdm.go.id/en/media-center/news-archives/menteri-bahlil-optimis-indonesia-jadi-pionir-ekosistem-baterai-kendaraan-listrik",
    },
    {
      title: "Ambisi Transisi Energi Indonesia: Hilirisasi Nikel dan Tantangan Tata Kelola",
      source: "Natural Resource Governance Institute",
      url: "https://resourcegovernance.org/id/articles/indonesia-energy-transition-ambitions-nickel-downstreaming-and-beyond",
    },
  ],
  findings: [
    { id: "f1", text: "Manfaat yang disebutkan pada sumber informasi" },
    { id: "f2", text: "Tantangan yang disebutkan pada sumber informasi" },
    { id: "f3", text: "Informasi yang masih perlu kamu cari" },
  ],
};

export type A4Card = {
  id: string;
  emoji: string;
  text: string;
  category: "manfaat" | "tantangan" | "dicari";
  feedback: string;
};

export const A4_CATEGORIES = [
  { id: "manfaat", emoji: "🟢", label: "Manfaat" },
  { id: "tantangan", emoji: "🟠", label: "Tantangan" },
  { id: "dicari", emoji: "🔵", label: "Masih Perlu Dicari" },
] as const;

export const A4_CARDS: A4Card[] = [
  {
    id: "c1",
    emoji: "💰",
    text: "Nilai tambah nikel meningkat karena diolah di dalam negeri.",
    category: "manfaat",
    feedback: "Tepat. Peningkatan nilai tambah adalah tujuan utama hilirisasi.",
  },
  {
    id: "c2",
    emoji: "🏭",
    text: "Tumbuhnya industri baterai dan pengolahan di dalam negeri.",
    category: "manfaat",
    feedback: "Tepat. Industri pengolahan menjadi bagian dari ekosistem baterai nasional.",
  },
  {
    id: "c3",
    emoji: "👷",
    text: "Terbukanya lapangan kerja dan peluang investasi.",
    category: "manfaat",
    feedback: "Tepat. Pemerintah menyebut hilirisasi membuka lapangan kerja baru.",
  },
  {
    id: "c4",
    emoji: "🌳",
    text: "Perubahan lingkungan akibat kegiatan pertambangan dan pengolahan.",
    category: "tantangan",
    feedback: "Tepat. Pertambangan memiliki risiko terhadap lahan dan lingkungan sekitar.",
  },
  {
    id: "c5",
    emoji: "🏘️",
    text: "Dampak terhadap masyarakat di sekitar wilayah tambang.",
    category: "tantangan",
    feedback: "Tepat. Aspek sosial dan keadilan bagi warga sekitar perlu diperhatikan.",
  },
  {
    id: "c6",
    emoji: "♻️",
    text: "Pengelolaan baterai setelah masa pakainya berakhir.",
    category: "tantangan",
    feedback: "Tepat. Limbah baterai perlu dikelola agar tidak menimbulkan masalah baru.",
  },
  {
    id: "c7",
    emoji: "⚡",
    text: "Bagaimana sumber listrik memengaruhi manfaat lingkungan kendaraan listrik?",
    category: "dicari",
    feedback: "Tepat. Kamu membutuhkan data bauran energi untuk menjawabnya.",
  },
  {
    id: "c8",
    emoji: "🔋",
    text: "Apakah semua jenis baterai kendaraan listrik membutuhkan nikel?",
    category: "dicari",
    feedback: "Tepat. Jenis baterai berbeda-beda, sehingga perlu data teknologi baterai.",
  },
  {
    id: "c9",
    emoji: "🔍",
    text: "Bagaimana dampak kendaraan listrik bila seluruh rantai produksinya diperhitungkan?",
    category: "dicari",
    feedback: "Tepat. Penilaian menyeluruh memerlukan data dari hulu hingga hilir.",
  },
];

export const A4_INTERIM_STANCE = {
  question: "Setelah memilah bukti, pilih pendapat sementaramu.",
  options: [
    "Kendaraan listrik perlu dikembangkan tanpa banyak pertimbangan karena lebih ramah lingkungan.",
    "Kendaraan listrik tidak perlu dikembangkan karena masih memiliki dampak lingkungan.",
    "Kendaraan listrik dapat dikembangkan, tetapi manfaat dan dampaknya harus dipertimbangkan berdasarkan bukti.",
    "Saya belum dapat menentukan sebelum memperoleh informasi tambahan.",
  ],
};

export type A4Case = {
  id: string;
  title: string;
  context: string;
  a: string;
  b: string;
  question: string;
  feedback: string;
};

export const A4_CASES: A4Case[] = [
  {
    id: "case1",
    title: "Kasus 1 — Kendaraan Listrik dan Lingkungan",
    context:
      "Kendaraan listrik sering disebut ramah lingkungan karena tidak menggunakan bensin saat digunakan.",
    a: "Kendaraan listrik pasti ramah lingkungan karena tidak menggunakan bensin saat digunakan.",
    b: "Kendaraan listrik dapat membantu mengurangi penggunaan bahan bakar fosil pada tahap penggunaan, tetapi manfaat lingkungannya perlu dilihat bersama sumber listrik, bahan baku baterai, dan proses produksinya.",
    question: "Pernyataan mana yang menurutmu lebih kuat?",
    feedback:
      "Pernyataan B lebih kuat. Penilaian dampak lingkungan tidak cukup hanya melihat tahap penggunaan; sumber listrik, bahan baku baterai, proses produksi, dan pengelolaan baterai bekas juga perlu diperhitungkan.",
  },
  {
    id: "case2",
    title: "Kasus 2 — Nikel dan Kendaraan Listrik",
    context:
      "Indonesia mengembangkan ekosistem baterai kendaraan listrik sebagai bagian dari hilirisasi nasional.",
    a: "Karena Indonesia memiliki nikel, semua nikel Indonesia harus digunakan untuk membuat baterai kendaraan listrik.",
    b: "Nikel merupakan salah satu mineral yang berkaitan dengan industri baterai, sehingga pengembangannya perlu dipertimbangkan bersama kebutuhan industri dan pengelolaan lingkungan.",
    question: "Pernyataan mana yang lebih tepat berdasarkan informasi yang kamu pelajari?",
    feedback:
      "Pernyataan B lebih tepat. Memiliki sumber daya nikel tidak berarti seluruhnya diarahkan untuk satu penggunaan; kebutuhan ekonomi, teknologi, lingkungan, dan masyarakat perlu dipertimbangkan bersama.",
  },
  {
    id: "case3",
    title: "Kasus 3 — Hilirisasi",
    context:
      "Pemerintah menyatakan hilirisasi dapat meningkatkan nilai tambah, menarik investasi, dan menciptakan lapangan kerja.",
    a: "Hilirisasi nikel pasti menguntungkan Indonesia sehingga dampak lingkungannya tidak perlu menjadi pertimbangan utama.",
    b: "Hilirisasi dapat memberikan manfaat ekonomi dan industri, tetapi pelaksanaannya tetap perlu mempertimbangkan dampak lingkungan dan sosial.",
    question: "Pernyataan mana yang lebih dapat dipertanggungjawabkan?",
    feedback:
      "Pernyataan B lebih kuat. Manfaat ekonomi tidak otomatis menghilangkan kemungkinan dampak lingkungan atau sosial. Inilah ciri masalah sosiosaintifik: beberapa kepentingan perlu dipertimbangkan bersamaan.",
  },
];

export const A4_CASE_OPTIONS = [
  "Pernyataan A",
  "Pernyataan B",
  "Keduanya sama kuat",
  "Belum dapat menentukan",
];

export const A4_EVIDENCE_TABLE = [
  { id: "e1", question: "Apa manfaat kendaraan listrik?" },
  { id: "e2", question: "Mengapa nikel berkaitan dengan kendaraan listrik?" },
  { id: "e3", question: "Apa manfaat hilirisasi?" },
  { id: "e4", question: "Apa tantangan lingkungannya?" },
];

export const A4_CLARIFICATION =
  "Hilirisasi adalah pengolahan bahan mentah menjadi produk bernilai tambah di dalam negeri. Nikel berkaitan dengan industri baterai kendaraan listrik, sehingga hilirisasi nikel dapat memperkuat ekonomi dan industri nasional. Namun, manfaat tersebut berjalan bersama tantangan lingkungan dan sosial. Keputusan yang baik disusun dari klaim, bukti, dan alasan — bukan dari pendapat tanpa dasar.";

export const A4_QUIZ = [
  {
    id: "q1",
    question: "Hilirisasi nikel berarti ...",
    options: [
      "mengekspor seluruh nikel dalam bentuk mentah",
      "mengolah nikel menjadi produk bernilai tambah di dalam negeri",
      "menghentikan seluruh kegiatan pertambangan",
      "mengimpor baterai dari negara lain",
    ],
    correct: 1,
  },
  {
    id: "q2",
    question: "Pada rantai nikel–kendaraan listrik, energi disimpan dalam bentuk energi ...",
    options: ["kimia pada baterai", "cahaya pada lampu", "kalor pada mesin", "bunyi pada klakson"],
    correct: 0,
  },
  {
    id: "q3",
    question: "Pernyataan berikut yang termasuk tantangan hilirisasi nikel adalah ...",
    options: [
      "meningkatnya nilai tambah bahan mentah",
      "terbukanya lapangan kerja baru",
      "perlunya pengelolaan limbah dan dampak lingkungan",
      "menguatnya industri dalam negeri",
    ],
    correct: 2,
  },
  {
    id: "q4",
    question: "Menilai kendaraan listrik secara adil berarti meninjau ...",
    options: [
      "hanya tahap penggunaan kendaraan",
      "hanya harga kendaraan",
      "seluruh rantai mulai bahan baku, produksi, sumber listrik, hingga limbah baterai",
      "hanya kecepatan kendaraan",
    ],
    correct: 2,
  },
  {
    id: "q5",
    question: "Keputusan berbasis bukti disusun dari ...",
    options: [
      "klaim, bukti, dan alasan",
      "pendapat paling populer",
      "informasi tanpa sumber",
      "perkiraan pribadi saja",
    ],
    correct: 0,
  },
];

export const A4_CHALLENGE_QUESTIONS = [
  { id: "ch1", text: "Tuliskan klaimmu terhadap isu kendaraan listrik dan hilirisasi nikel di Indonesia." },
  { id: "ch2", text: "Sebutkan minimal dua bukti dari sumber informasi yang mendukung klaimmu." },
  { id: "ch3", text: "Jelaskan alasan yang menghubungkan bukti tersebut dengan klaimmu." },
];

export const A4_LIKERT_SCALE = ["STS", "TS", "S", "SS"];

export const A4_LIKERT_STATEMENTS = [
  { id: "r1", text: "Saya dapat menjelaskan hubungan nikel dengan kendaraan listrik." },
  { id: "r2", text: "Saya dapat membedakan manfaat dan tantangan hilirisasi nikel." },
  { id: "r3", text: "Saya dapat menilai kekuatan sebuah pernyataan berdasarkan bukti." },
];
