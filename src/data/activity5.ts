/* Konten Activity 5 — "Menentukan solusi untuk transisi energi Indonesia" */

export const A5_PROBLEM_INTRO = [
  "Indonesia sedang mengembangkan kendaraan listrik dan industri baterai melalui hilirisasi nikel sebagai bagian dari transisi energi.",
  "Kebijakan tersebut memiliki berbagai peluang, tetapi juga menghadirkan tantangan lingkungan, ekonomi, dan sosial.",
  "Setelah melakukan berbagai penyelidikan pada Activity 1–4, sekarang kamu memiliki lebih banyak bukti untuk mempertimbangkan persoalan tersebut.",
];

export const A5_MAIN_PROBLEM =
  "Bagaimana Indonesia dapat mengembangkan kendaraan listrik dan industri baterai berbasis nikel sehingga manfaatnya bagi masyarakat dan perekonomian dapat diperoleh tanpa mengabaikan keberlanjutan lingkungan?";

export const A5_RECALL = [
  { id: "e1", emoji: "⚡", label: "Energi", text: "Kendaraan membutuhkan energi agar dapat bekerja." },
  { id: "e2", emoji: "🚗", label: "Kendaraan listrik", text: "Menggunakan energi listrik yang disimpan dalam baterai." },
  { id: "e3", emoji: "🔋", label: "Baterai", text: "Membutuhkan bahan dan teknologi tertentu." },
  { id: "e4", emoji: "⛏️", label: "Nikel", text: "Berkaitan dengan sebagian rantai pasok baterai dan pengembangan industri di Indonesia." },
  { id: "e5", emoji: "🏭", label: "Hilirisasi", text: "Dapat meningkatkan nilai tambah dan pengembangan industri dalam negeri." },
  { id: "e6", emoji: "🌱", label: "Lingkungan", text: "Proses pertambangan, pengolahan, produksi, penggunaan energi, dan pengelolaan baterai tetap perlu diperhatikan." },
  {
    id: "e7",
    emoji: "🔄",
    label: "Transisi energi",
    text: "Kendaraan listrik merupakan salah satu bagian dari upaya elektrifikasi transportasi dan pengurangan ketergantungan terhadap BBM fosil. Pemerintah pada April 2026 kembali menempatkan elektrifikasi transportasi sebagai bagian dari percepatan transisi menuju energi bersih.",
  },
];

export const A5_CRITERIA = [
  { id: "c1", emoji: "🌱", label: "Lingkungan", text: "Solusi perlu mempertimbangkan pengurangan dampak terhadap lingkungan." },
  { id: "c2", emoji: "⚡", label: "Energi", text: "Solusi perlu mendukung penggunaan energi secara efisien dan berkelanjutan." },
  { id: "c3", emoji: "💰", label: "Ekonomi", text: "Solusi perlu mempertimbangkan manfaat ekonomi dan keberlanjutan industri." },
  { id: "c4", emoji: "👥", label: "Masyarakat", text: "Solusi perlu memperhatikan masyarakat yang terdampak dan memperoleh manfaat dari pengembangan industri." },
  { id: "c5", emoji: "🔬", label: "Bukti Ilmiah", text: "Solusi perlu didasarkan pada informasi dan bukti, bukan hanya pendapat." },
  { id: "c6", emoji: "♻️", label: "Keberlanjutan", text: "Solusi perlu mempertimbangkan keberlanjutan dalam jangka panjang." },
];

export const A5_ALTERNATIVES = [
  {
    id: "A",
    emoji: "🚗",
    title: "Mempercepat Penggunaan Kendaraan Listrik",
    overview:
      "Pemerintah mempercepat penggunaan kendaraan listrik melalui pengembangan infrastruktur pengisian daya, kebijakan pendukung, dan peningkatan produksi kendaraan listrik.",
    benefits: [
      "Mengurangi penggunaan BBM pada kendaraan yang beralih ke listrik.",
      "Mendorong perkembangan industri kendaraan listrik.",
      "Meningkatkan kebutuhan terhadap infrastruktur dan teknologi pendukung.",
    ],
    notes: [
      "Dari mana listrik untuk mengisi baterai berasal?",
      "Apakah infrastruktur pengisian daya cukup tersedia?",
      "Bagaimana pengelolaan baterai setelah masa pakai?",
    ],
    source:
      "IESR dalam Indonesia Electric Vehicle Handbook 2025 melaporkan perkembangan adopsi kendaraan listrik, infrastruktur pengisian daya, teknologi baterai, aspek ekonomi, serta dampak lingkungan kendaraan listrik di Indonesia.",
  },
  {
    id: "B",
    emoji: "⛏️",
    title: "Memperkuat Hilirisasi Nikel dan Industri Baterai",
    overview:
      "Indonesia memperkuat pengolahan nikel dan pengembangan rantai pasok baterai dari hulu hingga hilir. Kementerian ESDM melaporkan proyek ekosistem baterai terintegrasi yang mencakup pertambangan nikel, pengolahan, material katoda, sel baterai, hingga fasilitas daur ulang baterai.",
    benefits: [
      "Meningkatkan nilai tambah sumber daya mineral.",
      "Mengembangkan industri baterai dalam negeri.",
      "Membuka peluang investasi dan lapangan kerja.",
      "Memperkuat rantai pasok kendaraan listrik.",
    ],
    notes: [
      "Dampak pertambangan dan pengolahan.",
      "Penggunaan energi dalam proses industri.",
      "Pengelolaan limbah.",
      "Dampak terhadap masyarakat sekitar.",
      "Keberlanjutan setelah sumber daya tambang berkurang.",
    ],
    source:
      "Kementerian ESDM menekankan bahwa hilirisasi perlu dilakukan secara berkelanjutan dan daerah penghasil tidak boleh hanya bergantung pada aktivitas pertambangan.",
  },
  {
    id: "C",
    emoji: "🌱",
    title: "Mengembangkan Kendaraan Listrik Bersamaan dengan Penguatan Keberlanjutan",
    overview:
      "Indonesia tetap mengembangkan kendaraan listrik dan industri baterai, tetapi bersamaan dengan penguatan sumber energi bersih, pengelolaan lingkungan, teknologi baterai, serta daur ulang.",
    benefits: [
      "Pengembangan kendaraan listrik tetap berjalan.",
      "Industri dalam negeri dapat berkembang.",
      "Dampak lingkungan dapat lebih diperhatikan.",
      "Teknologi dan rantai pasok dapat dikembangkan secara lebih berkelanjutan.",
    ],
    notes: [
      "Membutuhkan investasi.",
      "Membutuhkan teknologi.",
      "Membutuhkan kerja sama pemerintah, industri, peneliti, dan masyarakat.",
      "Hasilnya tidak selalu dapat dicapai dalam waktu singkat.",
    ],
    source:
      "IESR menyoroti bahwa pengembangan ekosistem kendaraan listrik membutuhkan perhatian terhadap teknologi baterai, infrastruktur, ekonomi, dan dampak lingkungan secara bersamaan.",
  },
];

export const A5_SCORE_ROWS = [
  { id: "s1", label: "Manfaat bagi lingkungan" },
  { id: "s2", label: "Efisiensi/keberlanjutan energi" },
  { id: "s3", label: "Manfaat ekonomi" },
  { id: "s4", label: "Manfaat bagi masyarakat" },
  { id: "s5", label: "Kekuatan berdasarkan bukti" },
  { id: "s6", label: "Keberlanjutan jangka panjang" },
];

export const A5_SCORE_LEGEND = [
  "1 = sangat kurang",
  "2 = kurang",
  "3 = cukup",
  "4 = baik",
  "5 = sangat baik",
];

export const A5_EVIDENCE = [
  { id: "b1", text: "Kendaraan listrik menggunakan energi listrik yang tersimpan dalam baterai." },
  { id: "b2", text: "Kendaraan listrik dapat mengurangi penggunaan bahan bakar fosil pada tahap penggunaannya." },
  { id: "b3", text: "Indonesia sedang mengembangkan ekosistem baterai kendaraan listrik." },
  { id: "b4", text: "Nikel menjadi bagian dari pengembangan rantai pasok baterai tertentu." },
  { id: "b5", text: "Hilirisasi dapat meningkatkan nilai tambah sumber daya mineral." },
  { id: "b6", text: "Pertambangan dan pengolahan mineral perlu memperhatikan dampak lingkungan." },
  { id: "b7", text: "Baterai yang telah digunakan perlu dikelola dan didaur ulang." },
  { id: "b8", text: "Sumber listrik yang digunakan untuk pengisian kendaraan perlu dipertimbangkan dalam menilai manfaat lingkungan." },
  { id: "b9", text: "Pengembangan kendaraan listrik membutuhkan infrastruktur pengisian daya." },
];

export const A5_STANCES = [
  { id: "p1", text: "Indonesia perlu mempercepat pengembangan kendaraan listrik." },
  { id: "p2", text: "Indonesia perlu memperkuat hilirisasi dan industri baterai terlebih dahulu." },
  { id: "p3", text: "Indonesia perlu mengembangkan kendaraan listrik dan hilirisasi secara bersamaan dengan persyaratan keberlanjutan yang kuat." },
  { id: "p4", text: "Indonesia perlu memperlambat pengembangan sampai informasi dan teknologi pendukung lebih siap." },
];

export const A5_STANCE_REQUIREMENTS = [
  "keputusan",
  "minimal 2 bukti",
  "minimal 1 manfaat",
  "minimal 1 risiko/tantangan",
  "alasan mengapa keputusan tersebut dapat menjadi pilihan yang lebih bertanggung jawab",
];

export const A5_PROBLEM_OPTIONS = [
  { id: "m1", text: "Penggunaan BBM fosil dalam transportasi" },
  { id: "m2", text: "Dampak lingkungan dari pertambangan dan pengolahan nikel" },
  { id: "m3", text: "Ketergantungan industri terhadap bahan baku tertentu" },
  { id: "m4", text: "Pengelolaan baterai setelah masa pakai" },
  { id: "m5", text: "Keterbatasan infrastruktur pengisian kendaraan listrik" },
  { id: "m6", text: "Penggunaan energi listrik yang belum sepenuhnya bersih" },
  { id: "m7", text: "Kurangnya pemahaman masyarakat mengenai kendaraan listrik" },
  { id: "m8", text: "Masalah lainnya" },
];

export const A5_ACTORS = [
  "Pemerintah",
  "Industri",
  "Sekolah",
  "Masyarakat",
  "Peneliti",
  "Pengguna kendaraan",
  "Pihak lain",
];

export const A5_PLAN_FIELDS = [
  { id: "pl1", label: "Apa yang harus dilakukan?" },
  { id: "pl2", label: "Bagaimana cara melaksanakannya?", rows: 4 },
  { id: "pl3", label: "Apa manfaat yang diharapkan?" },
  { id: "pl4", label: "Risiko apa yang mungkin muncul?" },
  { id: "pl5", label: "Bagaimana risiko tersebut dapat dikurangi?" },
];

export const A5_ARGUMENT_FIELDS = [
  { id: "ar1", title: "Klaim", prompt: "Menurut saya, Indonesia sebaiknya ..." },
  { id: "ar2", title: "Bukti", prompt: "Bukti yang mendukung keputusan saya adalah ...", rows: 4 },
  { id: "ar3", title: "Alasan Ilmiah", prompt: "Bukti tersebut mendukung keputusan saya karena ...", rows: 4 },
  { id: "ar4", title: "Tantangan", prompt: "Namun, saya menyadari bahwa keputusan tersebut memiliki tantangan, yaitu ..." },
  { id: "ar5", title: "Solusi", prompt: "Untuk mengatasi tantangan tersebut, saya mengusulkan ...", rows: 4 },
  { id: "ar6", title: "Kesimpulan", prompt: "Dengan demikian ...", rows: 4 },
];

export const A5_CHECKLIST = [
  { id: "ck1", text: "Berdasarkan masalah yang nyata" },
  { id: "ck2", text: "Menggunakan bukti ilmiah" },
  { id: "ck3", text: "Memiliki alasan yang jelas" },
  { id: "ck4", text: "Mempertimbangkan manfaat" },
  { id: "ck5", text: "Mempertimbangkan risiko" },
  { id: "ck6", text: "Memperhatikan lingkungan" },
  { id: "ck7", text: "Memperhatikan masyarakat" },
  { id: "ck8", text: "Dapat dilakukan secara realistis" },
  { id: "ck9", text: "Mempertimbangkan keberlanjutan" },
];

export const A5_RUBRIC = {
  aspects: [
    { aspect: "Pemahaman konsep energi", levels: ["Belum menunjukkan pemahaman", "Pemahaman masih terbatas", "Pemahaman cukup tepat", "Pemahaman sangat tepat"] },
    { aspect: "Penggunaan bukti", levels: ["Tidak menggunakan bukti", "Menggunakan bukti tetapi kurang sesuai", "Menggunakan bukti yang sesuai", "Menggunakan beberapa bukti yang relevan dan kuat"] },
    { aspect: "Penalaran", levels: ["Alasan tidak jelas", "Alasan sebagian terkait", "Alasan cukup logis", "Hubungan bukti dan keputusan sangat logis"] },
    { aspect: "Pertimbangan manfaat", levels: ["Tidak mempertimbangkan", "Mempertimbangkan satu aspek", "Mempertimbangkan beberapa aspek", "Membandingkan berbagai aspek secara jelas"] },
    { aspect: "Pertimbangan risiko", levels: ["Tidak mempertimbangkan", "Menyebutkan risiko", "Menjelaskan risiko", "Menganalisis risiko dan cara menguranginya"] },
    { aspect: "Solusi", levels: ["Tidak sesuai masalah", "Solusi kurang jelas", "Solusi cukup sesuai", "Solusi relevan, realistis, dan berkelanjutan"] },
    { aspect: "Perspektif SSI", levels: ["Satu sudut pandang", "Dua aspek sederhana", "Beberapa aspek", "Mengintegrasikan aspek ilmiah, lingkungan, ekonomi, dan sosial"] },
    { aspect: "Argumentasi ilmiah", levels: ["Tidak runtut", "Kurang runtut", "Cukup runtut", "Sangat runtut dan didukung bukti"] },
  ],
  max: 32,
};

export const A5_CHANGE_QUESTIONS = [
  { id: "ch1", label: "Pada awal pembelajaran, bagaimana pendapatmu tentang kendaraan listrik?" },
  { id: "ch2", label: "Setelah melakukan penyelidikan, bagaimana pendapatmu sekarang?" },
  { id: "ch3", label: "Apa bukti yang paling membuat cara berpikirmu berubah?" },
  { id: "ch4", label: "Apakah sekarang kamu lebih berhati-hati dalam mengambil keputusan mengenai isu energi? Jelaskan." },
];

export const A5_LIKERT_SCALE = ["STS", "TS", "S", "SS"];

export const A5_LIKERT_STATEMENTS = [
  { id: "l1", text: "Saya dapat menggunakan konsep energi untuk memahami masalah kendaraan listrik." },
  { id: "l2", text: "Saya dapat mempertimbangkan manfaat dan risiko suatu pilihan energi." },
  { id: "l3", text: "Saya dapat menggunakan bukti sebelum menentukan keputusan mengenai energi." },
  { id: "l4", text: "Saya menyadari bahwa penggunaan energi memiliki konsekuensi terhadap lingkungan." },
  { id: "l5", text: "Saya bersedia menggunakan energi secara lebih bertanggung jawab." },
  { id: "l6", text: "Saya bersedia mencari informasi terlebih dahulu sebelum mengambil keputusan mengenai isu energi." },
];

export const A5_MISSION_POINTS = [
  "mengamati masalah",
  "menyelidiki konsep energi",
  "menghubungkan energi dengan kendaraan listrik",
  "mencari dan menilai bukti",
  "mempertimbangkan manfaat dan tantangan",
  "membandingkan alternatif",
  "mengambil keputusan",
  "menyusun solusi berdasarkan bukti",
];

export const A5_SOURCES = [
  {
    title: "Indonesia Bangun Industri Baterai Listrik Terintegrasi",
    source: "Kementerian ESDM — 30 Juni 2025",
    url: "https://www.esdm.go.id/id/media-center/arsip-berita/indonesia-bangun-industri-baterai-listrik-terintegrasi",
  },
  {
    title: "Pacu Energi Bersih, Pemerintah Perkuat Ekosistem Kendaraan Listrik",
    source: "Kementerian ESDM — 9 April 2026",
    url: "https://www.esdm.go.id/id/media-center/arsip-berita",
  },
  {
    title: "Indonesia Electric Vehicle Handbook 2025",
    source: "IESR",
    url: "https://iesr.or.id/en/pustaka/indonesia-electric-vehicle-handbook-2025",
  },
  {
    title: "Pengelolaan Emisi Produksi dan Antisipasi Limbah Baterai Kendaraan Listrik",
    source: "IESR",
    url: "https://iesr.or.id/pustaka/pengelolaan-emisi-produksi-dan-antisipasi-limbah-baterai-kendaraan-listrik",
  },
];
