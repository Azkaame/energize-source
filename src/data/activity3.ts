/* Konten Activity 3 — "Bagaimana Memilih Sumber Energi yang Tepat?" */

export const A3_TITLE = "Bagaimana Memilih Sumber Energi yang Tepat?";

export const A3_INTRO =
  "Pada aktivitas ini, kamu akan menyelidiki berbagai sumber energi yang digunakan di Indonesia. Setelah melakukan investigasi, kamu diharapkan mampu membandingkan kelebihan dan kekurangan setiap sumber energi serta menentukan sumber energi yang paling tepat untuk mendukung transisi energi di Indonesia.";

export const A3_PREDICTION_QUESTION =
  "Jika Indonesia ingin mengurangi penggunaan kendaraan berbahan bakar bensin, sumber energi mana yang menurutmu paling tepat digunakan untuk masa depan?";

export const A3_PREDICTION_OPTIONS = [
  { id: "matahari", emoji: "☀️", label: "Matahari" },
  { id: "air", emoji: "🌊", label: "Air" },
  { id: "angin", emoji: "🌬️", label: "Angin" },
  { id: "panasbumi", emoji: "🌋", label: "Panas bumi" },
  { id: "batubara", emoji: "⛽", label: "Batu bara" },
  { id: "minyak", emoji: "🛢️", label: "Minyak bumi" },
];

export const A3_PREDICTION_FEEDBACK =
  "Menarik! Sekarang mari kita selidiki apakah pilihanmu sudah didukung oleh bukti ilmiah.";

export type A3Source = {
  id: string;
  emoji: string;
  label: string;
  pros: string[];
  cons: string[];
};

export const A3_SOURCES: A3Source[] = [
  {
    id: "matahari",
    emoji: "☀️",
    label: "Matahari",
    pros: [
      "Tidak akan habis.",
      "Tidak menghasilkan emisi saat menghasilkan listrik.",
      "Potensi sangat besar di Indonesia.",
    ],
    cons: ["Bergantung pada intensitas sinar matahari.", "Membutuhkan panel surya."],
  },
  {
    id: "air",
    emoji: "🌊",
    label: "Air",
    pros: ["Energi terbarukan.", "Emisi rendah.", "Dapat menghasilkan listrik dalam jumlah besar."],
    cons: ["Memerlukan bendungan.", "Bergantung pada kondisi air."],
  },
  {
    id: "angin",
    emoji: "🌬️",
    label: "Angin",
    pros: ["Terbarukan.", "Ramah lingkungan."],
    cons: ["Tidak semua wilayah memiliki kecepatan angin yang cukup."],
  },
  {
    id: "panasbumi",
    emoji: "🌋",
    label: "Panas Bumi",
    pros: [
      "Indonesia memiliki potensi yang sangat besar.",
      "Dapat menghasilkan listrik sepanjang waktu.",
    ],
    cons: ["Biaya pembangunan cukup tinggi."],
  },
  {
    id: "batubara",
    emoji: "⛽",
    label: "Batu Bara",
    pros: ["Mudah diperoleh.", "Infrastruktur sudah tersedia."],
    cons: ["Menghasilkan emisi karbon tinggi.", "Termasuk energi tidak terbarukan."],
  },
  {
    id: "minyak",
    emoji: "🛢️",
    label: "Minyak Bumi",
    pros: ["Praktis digunakan."],
    cons: ["Cadangan terbatas.", "Menghasilkan emisi karbon."],
  },
];

export const A3_ARTICLE = {
  title: "Mengapa Indonesia Terus Mengembangkan Energi Baru Terbarukan?",
  paragraphs: [
    "Indonesia sedang melakukan transisi energi, yaitu proses mengurangi ketergantungan pada energi fosil seperti batu bara dan minyak bumi menuju penggunaan energi yang lebih bersih. Salah satu langkah yang dilakukan pemerintah adalah meningkatkan pemanfaatan Energi Baru Terbarukan (EBT), seperti tenaga surya, tenaga air, panas bumi, bioenergi, dan angin.",
    "Dalam Rencana Usaha Penyediaan Tenaga Listrik (RUPTL) PLN 2025–2034, pemerintah menargetkan bahwa sekitar 76% tambahan kapasitas pembangkit listrik baru akan berasal dari EBT dan sistem penyimpanan energi (storage). Kebijakan ini bertujuan memperkuat ketahanan energi nasional sekaligus mendukung pengurangan emisi gas rumah kaca.",
    "Namun, proses transisi energi tidak dapat dilakukan secara langsung. Indonesia masih memanfaatkan pembangkit listrik berbahan bakar fosil untuk memenuhi kebutuhan listrik masyarakat. Oleh karena itu, pengembangan energi baru terbarukan dilakukan secara bertahap, dengan mempertimbangkan kesiapan teknologi, investasi, dan kebutuhan energi nasional.",
  ],
  links: [
    {
      title:
        "Wujud Transformasi Bauran Energi, Pemerintah Targetkan 76% Penambahan Kapasitas Berasal dari Energi Baru Terbarukan dan Storage",
      source: "Direktorat Jenderal EBTKE – Kementerian ESDM",
      label: "Baca artikel resmi EBTKE",
      url: "https://ebtke.esdm.go.id/",
    },
    {
      title:
        "Menteri ESDM Umumkan RUPTL PLN 2025–2034, Serap Lebih dari 1,7 Juta Tenaga Kerja Baru",
      source: "Kementerian Energi dan Sumber Daya Mineral",
      label: "Baca artikel resmi Kementerian ESDM",
      url: "https://www.esdm.go.id/",
    },
  ],
  questions: [
    {
      id: "a1",
      text: "Mengapa pemerintah tidak langsung menghentikan penggunaan pembangkit listrik berbahan bakar fosil meskipun sedang mengembangkan energi baru terbarukan?",
    },
    {
      id: "a2",
      text: "Mengapa pemerintah menargetkan sebagian besar penambahan pembangkit listrik berasal dari energi baru terbarukan dan sistem penyimpanan energi?",
    },
    {
      id: "a3",
      text: "Jika penggunaan kendaraan listrik di Indonesia terus meningkat, mengapa pengembangan energi baru terbarukan juga perlu ditingkatkan?",
    },
    {
      id: "a4",
      text: "Menurutmu, sumber energi manakah yang paling tepat untuk mendukung penggunaan kendaraan listrik di Indonesia? Jelaskan alasanmu berdasarkan informasi dari kedua artikel.",
    },
  ],
};

/* --------------------------- Penilaian sumber ---------------------------- */

export const A3_ASSESS_INSTRUCTION =
  "Bacalah informasi pada setiap kartu sumber energi. Selanjutnya, berikan penilaian berdasarkan bukti yang telah kamu pelajari pada activity ini.";

export type A3AssessSource = {
  id: string;
  emoji: string;
  label: string;
  facts: string[];
};

export const A3_ASSESS_SOURCES: A3AssessSource[] = [
  {
    id: "matahari",
    emoji: "☀️",
    label: "Energi Matahari",
    facts: [
      "Merupakan energi terbarukan.",
      "Tidak menghasilkan emisi saat menghasilkan listrik.",
      "Potensinya besar di Indonesia.",
      "Membutuhkan panel surya.",
    ],
  },
  {
    id: "air",
    emoji: "🌊",
    label: "Energi Air",
    facts: [
      "Merupakan energi terbarukan.",
      "Emisi yang dihasilkan rendah.",
      "Dapat menghasilkan listrik dalam jumlah besar.",
      "Memerlukan bendungan dan bergantung pada kondisi air.",
    ],
  },
  {
    id: "panasbumi",
    emoji: "🌋",
    label: "Energi Panas Bumi",
    facts: [
      "Merupakan energi terbarukan.",
      "Emisi yang dihasilkan rendah.",
      "Indonesia memiliki potensi yang sangat besar.",
      "Biaya pembangunan awal cukup tinggi.",
    ],
  },
  {
    id: "batubara",
    emoji: "⛽",
    label: "Batu Bara",
    facts: [
      "Termasuk energi tidak terbarukan.",
      "Menghasilkan emisi karbon yang tinggi.",
      "Cadangan di Indonesia masih besar.",
      "Infrastruktur pembangkitnya sudah tersedia.",
    ],
  },
  {
    id: "minyak",
    emoji: "🛢️",
    label: "Minyak Bumi",
    facts: [
      "Termasuk energi tidak terbarukan.",
      "Menghasilkan emisi karbon.",
      "Cadangannya terbatas.",
      "Praktis digunakan untuk transportasi.",
    ],
  },
];

export const A3_ASSESS_QUESTIONS = [
  { id: "renew", text: "Apakah termasuk energi terbarukan?", options: ["Ya", "Tidak"] },
  { id: "emisi", text: "Bagaimana tingkat emisinya?", options: ["Rendah", "Sedang", "Tinggi"] },
  { id: "potensi", text: "Bagaimana potensinya di Indonesia?", options: ["Rendah", "Sedang", "Tinggi"] },
  {
    id: "ev",
    text: "Menurutmu, apakah cocok mendukung kendaraan listrik?",
    options: ["Sangat cocok", "Cukup cocok", "Kurang cocok"],
  },
];

export const A3_TABLE_QUESTIONS = [
  {
    id: "t1",
    text: "Mengapa sumber energi dengan emisi rendah lebih banyak dipilih untuk mendukung kendaraan listrik?",
  },
  {
    id: "t2",
    text: "Apakah sumber energi yang potensinya besar selalu menjadi pilihan terbaik? Jelaskan alasanmu.",
  },
  {
    id: "t3",
    text: "Jika pemerintah hanya memilih satu sumber energi, apakah kebutuhan energi Indonesia dapat terpenuhi? Jelaskan berdasarkan hasil investigasimu.",
  },
];

export const A3_CONCEPT_QUESTIONS = [
  { id: "c1", text: "Menurutmu, apa yang dimaksud dengan sumber energi berkelanjutan?" },
  { id: "c2", text: "Mengapa Indonesia perlu mengembangkan lebih dari satu sumber energi?" },
  {
    id: "c3",
    text: "Jika kamu menjadi pengambil kebijakan, sumber energi mana yang akan kamu prioritaskan untuk mendukung kendaraan listrik? Jelaskan alasanmu.",
  },
];

export const A3_PEER_ANSWERS = [
  {
    name: "Siswa A",
    text: "Sumber energi berkelanjutan adalah sumber energi yang tidak habis dan emisinya rendah, sehingga masih bisa dipakai generasi berikutnya. Indonesia perlu banyak sumber energi supaya listrik tetap stabil kalau cuaca berubah.",
  },
  {
    name: "Siswa B",
    text: "Saya akan memprioritaskan panas bumi dan matahari karena potensinya besar di Indonesia dan emisinya rendah, tetapi pembangkit lain tetap dibutuhkan selama masa transisi.",
  },
];

export const A3_CLARIFICATION =
  "Setiap sumber energi memiliki kelebihan dan keterbatasan. Energi baru terbarukan seperti matahari, air, angin, dan panas bumi lebih ramah lingkungan karena menghasilkan emisi yang lebih rendah dan dapat diperbarui secara alami. Namun, pengembangannya memerlukan teknologi, biaya, dan infrastruktur yang memadai. Oleh karena itu, transisi energi di Indonesia dilakukan secara bertahap dengan tetap mempertimbangkan kebutuhan energi masyarakat dan pembangunan nasional.";

export const A3_DID_YOU_KNOW = {
  text: "Indonesia memiliki potensi energi panas bumi sekitar 40% dari total potensi panas bumi dunia dan potensi energi surya yang sangat besar karena berada di wilayah tropis. Potensi tersebut menjadi peluang penting untuk mendukung penggunaan kendaraan listrik dengan energi yang lebih bersih.",
  source: "Direktorat Jenderal EBTKE – Kementerian ESDM",
  url: "https://ebtke.esdm.go.id/",
};

export const A3_QUIZ = [
  {
    id: "q1",
    question: "Kelompok sumber energi berikut yang seluruhnya terbarukan adalah ...",
    options: [
      "Batu bara, gas, minyak bumi",
      "Matahari, air, panas bumi",
      "Gas, angin, batu bara",
      "Minyak bumi, angin, batu bara",
    ],
    correct: 1,
  },
  {
    id: "q2",
    question: "Sumber energi yang paling besar menghasilkan emisi gas rumah kaca adalah ...",
    options: ["Panel surya", "Panas bumi", "Batu bara", "Air"],
    correct: 2,
  },
  {
    id: "q3",
    question: "Indonesia memiliki potensi panas bumi yang besar karena ...",
    options: [
      "berada di daerah tropis",
      "memiliki banyak gunung api",
      "memiliki banyak sungai",
      "memiliki angin yang kencang",
    ],
    correct: 1,
  },
  {
    id: "q4",
    question: "Kendaraan listrik menjadi lebih ramah lingkungan apabila ...",
    options: [
      "baterainya lebih besar",
      "listriknya berasal dari sumber energi terbarukan",
      "kecepatannya lebih tinggi",
      "harganya lebih murah",
    ],
    correct: 1,
  },
  {
    id: "q5",
    question: "Alasan pembangkit fosil belum dapat dihentikan seluruhnya saat ini adalah ...",
    options: [
      "energi terbarukan tidak menghasilkan listrik",
      "pasokan listrik harus tetap stabil selama masa transisi",
      "energi terbarukan dilarang digunakan",
      "listrik fosil tidak menghasilkan emisi",
    ],
    correct: 1,
  },
];

export const A3_CHALLENGE_STORY =
  "Sebuah kabupaten di Indonesia berencana membangun pembangkit listrik baru untuk melayani kebutuhan rumah tangga dan stasiun pengisian kendaraan listrik. Daerah itu memiliki sinar matahari melimpah, satu sungai besar, dan cadangan batu bara yang dekat.";

export const A3_CHALLENGE_QUESTIONS = [
  {
    id: "ch1",
    text: "Sumber energi apa yang kamu sarankan untuk kabupaten tersebut? Sebutkan alasanmu berdasarkan bukti.",
  },
  { id: "ch2", text: "Apa keterbatasan dari pilihanmu dan bagaimana cara mengatasinya?" },
  { id: "ch3", text: "Informasi tambahan apa yang masih kamu perlukan sebelum keputusan diambil?" },
];

export const A3_LIKERT_SCALE = ["STS", "TS", "S", "SS"];

export const A3_LIKERT_STATEMENTS = [
  { id: "r1", text: "Saya dapat membedakan sumber energi terbarukan dan tidak terbarukan." },
  { id: "r2", text: "Saya dapat menilai kelebihan dan keterbatasan sebuah sumber energi." },
  { id: "r3", text: "Saya dapat menghubungkan sumber listrik dengan dampak kendaraan listrik." },
];
