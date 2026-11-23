/* Konten Activity 2 — "Dari mana energi yang kita gunakan berasal?" */

export const A2_INTRO =
  "Setiap hari kita menyalakan lampu, mengisi daya HP, dan melihat kendaraan listrik berjalan di jalan raya. Namun, dari mana sebenarnya energi itu berasal, dan bagaimana bentuknya berubah sebelum sampai ke alat yang kita gunakan? Pada kegiatan ini kamu akan menyelidiki sumber energi dan perubahan bentuk energi di sekitarmu.";

/* ------------------------------- Bagian 1 -------------------------------- */

export const A2_SOURCE_OPTIONS = [
  { id: "matahari", emoji: "☀️", label: "Matahari" },
  { id: "angin", emoji: "💨", label: "Angin" },
  { id: "air", emoji: "💧", label: "Air" },
  { id: "bensin", emoji: "⛽", label: "Bensin" },
  { id: "baterai", emoji: "🔋", label: "Baterai" },
  { id: "stopkontak", emoji: "⚡", label: "Stop Kontak" },
];

export const A2_PREDICTION_QUESTION =
  "Menurutmu, apakah semua sumber energi di atas dapat dimanfaatkan dengan cara yang sama?";

export const A2_PREDICTION_OPTIONS = ["Ya", "Tidak", "Belum yakin"];

export const A2_PREDICTION_FEEDBACK =
  "Bagus! Sekarang mari kita lakukan penyelidikan untuk membuktikan dugaanmu.";

/* ------------------------------- Bagian 2 -------------------------------- */

export const A2_ANIMATIONS = [
  {
    id: "an1",
    title: "Matahari",
    chain: ["☀ Matahari", "Panel Surya", "Energi Listrik", "Lampu", "Energi Cahaya"],
    note: "Energi cahaya matahari diubah panel surya menjadi energi listrik, lalu menjadi energi cahaya pada lampu.",
  },
  {
    id: "an2",
    title: "Bensin",
    chain: ["⛽ Bensin", "Mesin", "Energi Gerak", "Motor Bergerak"],
    note: "Energi kimia bensin diubah mesin menjadi energi gerak sehingga motor dapat berjalan.",
  },
  {
    id: "an3",
    title: "Baterai",
    chain: ["🔋 Baterai", "Motor Listrik", "Energi Gerak", "Mobil Listrik Bergerak"],
    note: "Energi kimia baterai diubah menjadi energi listrik, lalu motor listrik mengubahnya menjadi energi gerak.",
  },
];

export const A2_OBSERVE_HINTS = [
  "Apa sumber energi setiap alat?",
  "Bagaimana perubahan energinya?",
  "Apakah semua alat mengalami perubahan energi yang sama?",
];

export const A2_OBSERVE_QUESTIONS = [
  { id: "o1", text: "Apa persamaan ketiga contoh tersebut?" },
  { id: "o2", text: "Apa perbedaannya?" },
  { id: "o3", text: "Mengapa energi harus berubah bentuk agar suatu alat dapat bekerja?" },
];

/* ------------------------------- Bagian 3 -------------------------------- */

export const A2_DRAG_SOURCES = ["listrik", "baterai", "bensin"];

export const A2_DRAG_CHANGES = [
  "listrik → cahaya",
  "listrik → gerak",
  "kimia → gerak",
  "listrik → panas",
  "kimia → listrik → gerak",
];

export const A2_DRAG_ITEMS = [
  { id: "t1", emoji: "💡", label: "Lampu", source: "listrik", change: "listrik → cahaya" },
  { id: "t2", emoji: "🌀", label: "Kipas", source: "listrik", change: "listrik → gerak" },
  {
    id: "t3",
    emoji: "🚙",
    label: "Mobil listrik",
    source: "baterai",
    change: "kimia → listrik → gerak",
  },
  { id: "t4", emoji: "🏍️", label: "Motor bensin", source: "bensin", change: "kimia → gerak" },
  { id: "t5", emoji: "🍚", label: "Rice cooker", source: "listrik", change: "listrik → panas" },
];

export const A2_DRAG_FEEDBACK =
  "Hebat! Setiap alat memiliki sumber energi yang berbeda, tetapi semuanya memerlukan perubahan energi agar dapat bekerja.";

/* ------------------------------- Bagian 4 -------------------------------- */

export const A2_ARTICLE = {
  title: "Dari Mana Energi untuk Kendaraan Listrik Berasal?",
  paragraphs: [
    "Kendaraan listrik tidak menggunakan bensin saat dijalankan, tetapi tetap memerlukan energi listrik untuk mengisi baterainya. Pemerintah Indonesia mendorong pengembangan kendaraan listrik sebagai bagian dari upaya mengurangi ketergantungan pada energi fosil dan mempercepat transisi menuju energi yang lebih bersih.",
    "Di sisi lain, pemerintah juga terus meningkatkan pemanfaatan energi baru terbarukan (EBT) melalui pengembangan pembangkit listrik tenaga air, panas bumi, surya, dan sumber energi bersih lainnya. Dengan demikian, manfaat kendaraan listrik terhadap lingkungan juga dipengaruhi oleh sumber listrik yang digunakan untuk mengisi baterainya.",
  ],
  links: [
    {
      title: "Pacu Energi Bersih, Pemerintah Perkuat Ekosistem Kendaraan Listrik",
      source: "Kementerian ESDM",
      url: "https://www.esdm.go.id/id/media-center/arsip-berita",
    },
    {
      title: "Bauran EBT di Sektor Listrik Lampaui Target RUKN",
      source: "Kementerian ESDM",
      url: "https://www.esdm.go.id/id/media-center/arsip-berita",
    },
  ],
  questions: [
    {
      id: "a1",
      text: "Mengapa pemerintah Indonesia terus mengembangkan kendaraan listrik sebagai bagian dari transisi energi?",
    },
    {
      id: "a2",
      text: "Apakah kendaraan listrik akan memberikan manfaat lingkungan yang sama apabila listrik untuk mengisi baterainya masih berasal dari pembangkit berbahan bakar fosil? Jelaskan alasanmu berdasarkan informasi yang telah kamu baca.",
    },
    {
      id: "a3",
      text: "Menurutmu, mengapa pemerintah juga terus meningkatkan penggunaan energi baru terbarukan bersamaan dengan pengembangan kendaraan listrik?",
    },
  ],
};

/* ------------------------------- Bagian 5 -------------------------------- */

export const A2_CONCEPT_QUESTIONS = [
  { id: "c1", text: "Apa yang dimaksud sumber energi?" },
  { id: "c2", text: "Mengapa energi dapat berubah bentuk?" },
  { id: "c3", text: "Mengapa perubahan energi penting agar suatu alat dapat bekerja?" },
];

export const A2_PEER_ANSWERS = [
  {
    name: "Teman A",
    text: "Sumber energi itu segala sesuatu yang bisa menghasilkan energi, misalnya matahari, air, bensin, dan baterai.",
  },
  {
    name: "Teman B",
    text: "Energi harus berubah bentuk dulu supaya sesuai dengan cara kerja alatnya. Contohnya energi kimia baterai jadi listrik lalu jadi gerak.",
  },
];

export const A2_CLARIFICATION =
  "Sumber energi merupakan segala sesuatu yang dapat menghasilkan energi untuk melakukan usaha atau menyebabkan perubahan. Dalam kehidupan sehari-hari, energi dapat berasal dari matahari, air, angin, bahan bakar fosil, maupun baterai. Agar dapat dimanfaatkan, energi harus mengalami perubahan bentuk sesuai dengan fungsi alat yang digunakan. Oleh karena itu, setiap alat memiliki sumber energi dan perubahan energi yang berbeda-beda.";

export const A2_CLARIFICATION_CHAIN = [
  "Energi Kimia (Baterai)",
  "Energi Listrik",
  "Motor Listrik",
  "Energi Gerak",
  "Mobil Bergerak",
];

export const A2_CLARIFICATION_EXTRA = ["Energi Panas", "Energi Bunyi"];

export const A2_DID_YOU_KNOW =
  "Kendaraan listrik tidak menghasilkan emisi dari knalpot saat digunakan. Namun, dampak keseluruhannya juga dipengaruhi oleh sumber listrik yang digunakan untuk mengisi baterai. Oleh karena itu, pengembangan kendaraan listrik perlu disertai peningkatan penggunaan energi baru terbarukan agar manfaatnya terhadap lingkungan semakin besar.";

/* ------------------------------- Bagian 6 -------------------------------- */

export const A2_EVAL_INTRO =
  "Hebat! Kamu telah menyelesaikan Activity 2. Sekarang saatnya menguji pemahamanmu tentang sumber energi dan perubahan energi. Ingat, evaluasi ini bukan hanya mengukur hafalan, tetapi kemampuanmu menganalisis informasi untuk mengambil keputusan yang tepat.";

export const A2_STEPS = [
  "Mengamati",
  "Menyelidiki",
  "Menghubungkan Informasi",
  "Menemukan Konsep",
  "Evaluasi Formatif",
];

export const A2_QUIZ = [
  {
    id: "q1",
    question:
      "Sebuah mobil listrik diisi dayanya menggunakan listrik yang berasal dari pembangkit listrik tenaga surya (PLTS). Perubahan energi yang terjadi hingga mobil dapat bergerak adalah ...",
    options: [
      "Energi cahaya → energi listrik → energi kimia → energi gerak",
      "Energi cahaya → energi panas → energi gerak → energi listrik",
      "Energi listrik → energi cahaya → energi kimia → energi gerak",
      "Energi kimia → energi listrik → energi cahaya → energi gerak",
    ],
    correct: 0,
  },
  {
    id: "q2",
    question:
      "Kendaraan A menggunakan bensin dan Kendaraan B menggunakan baterai. Persamaan kedua kendaraan tersebut adalah ...",
    options: [
      "Sama-sama memerlukan energi agar dapat bergerak.",
      "Sama-sama menggunakan energi listrik sebagai sumber utama.",
      "Sama-sama menghasilkan energi baru selama digunakan.",
      "Sama-sama tidak mengalami perubahan energi.",
    ],
    correct: 0,
  },
  {
    id: "q3",
    question:
      "Seorang siswa mengatakan, “Mobil listrik pasti lebih ramah lingkungan daripada mobil bensin.” Berdasarkan pembelajaran yang telah kamu lakukan, pernyataan tersebut ...",
    options: [
      "Selalu benar karena mobil listrik tidak menggunakan bensin.",
      "Benar apabila listrik untuk mengisi baterai berasal dari sumber energi yang lebih bersih.",
      "Salah karena semua kendaraan menghasilkan emisi yang sama.",
      "Salah karena kendaraan listrik tidak memerlukan energi.",
    ],
    correct: 1,
  },
  {
    id: "q4",
    question:
      "Mengapa energi pada baterai harus mengalami perubahan menjadi energi lain sebelum kendaraan dapat bergerak?",
    options: [
      "Agar energi dapat disimpan kembali.",
      "Karena setiap alat bekerja dengan memanfaatkan bentuk energi tertentu.",
      "Karena energi akan hilang ketika digunakan.",
      "Agar baterai menjadi lebih ringan.",
    ],
    correct: 1,
  },
  {
    id: "q5",
    question: "Kesimpulan yang paling tepat berdasarkan Activity 2 adalah ...",
    options: [
      "Semua sumber energi memberikan dampak lingkungan yang sama.",
      "Kendaraan listrik tidak memerlukan energi ketika digunakan.",
      "Sumber energi memengaruhi cara kerja alat dan dampaknya terhadap lingkungan.",
      "Energi hanya dapat dimanfaatkan dalam bentuk listrik.",
    ],
    correct: 2,
  },
];

export const A2_CHALLENGE_TITLE = "Studi Kasus: Kota A dan Kota B";

export const A2_CHALLENGE_STORY =
  "Pemerintah Kota A menggunakan PLTS (Pembangkit Listrik Tenaga Surya) untuk mengisi baterai bus listrik. Sementara itu, Pemerintah Kota B masih menggunakan PLTU batu bara sebagai sumber listrik utama untuk mengisi baterai bus listrik. Kedua kota sama-sama mulai menggunakan bus listrik sebagai transportasi umum.";

export const A2_CHALLENGE_QUESTIONS = [
  {
    id: "ch1",
    text: "Menurutmu, kota manakah yang lebih berpotensi mengurangi emisi gas rumah kaca? Jelaskan alasanmu berdasarkan konsep sumber energi dan perubahan energi.",
  },
  {
    id: "ch2",
    text: "Mengapa kendaraan listrik tidak dapat langsung disebut ramah lingkungan tanpa mengetahui sumber listrik yang digunakan?",
  },
  {
    id: "ch3",
    text: "Jika kamu menjadi wali kota, sumber energi apa yang akan kamu prioritaskan untuk mendukung kendaraan listrik? Berikan alasan ilmiah.",
  },
];

export const A2_RUBRIC = [
  {
    aspect: "Ketepatan konsep",
    levels: [
      "Banyak konsep belum tepat",
      "Sebagian konsep tepat",
      "Hampir seluruh konsep tepat",
      "Seluruh konsep tepat dan lengkap",
    ],
  },
  {
    aspect: "Alasan ilmiah",
    levels: [
      "Tidak berdasarkan konsep",
      "Alasan kurang kuat",
      "Alasan logis berdasarkan konsep",
      "Alasan logis, ilmiah, dan didukung bukti",
    ],
  },
  {
    aspect: "Pengambilan keputusan",
    levels: [
      "Tidak ada alasan",
      "Alasan sederhana",
      "Alasan sesuai konsep",
      "Keputusan tepat disertai argumentasi ilmiah",
    ],
  },
];

export const A2_RUBRIC_NOTE =
  "Nilai tidak langsung muncul. Jawaban akan divalidasi oleh guru menggunakan rubrik penilaian.";

export const A2_LIKERT_SCALE = ["STS", "TS", "S", "SS"];

export const A2_LIKERT_STATEMENTS = [
  {
    id: "r1",
    text: "Saya dapat menjelaskan bahwa sumber energi memengaruhi cara kerja suatu alat.",
  },
  { id: "r2", text: "Saya memahami bahwa energi dapat berubah dari satu bentuk ke bentuk lainnya." },
  {
    id: "r3",
    text: "Saya menyadari bahwa manfaat kendaraan listrik juga dipengaruhi oleh sumber listrik yang digunakan.",
  },
];

export const A2_OPEN_REFLECTION =
  "Tuliskan satu pemahaman baru yang kamu peroleh setelah mempelajari Activity 2. Menurutmu, mengapa penting mengetahui asal sumber energi sebelum menilai suatu teknologi sebagai ramah lingkungan?";

export const A2_BADGE = "Energy Investigator";
