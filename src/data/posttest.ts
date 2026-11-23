export type PosttestStimulus = {
  id: string;
  text: string;
  sources: { label: string; url: string }[];
};

export type PosttestItem = {
  id: string;
  stimulus?: string;
  question: string;
  options: string[];
  correct: number;
};

export type PosttestEssay = {
  id: string;
  question: string;
  hint: string;
};

export const POSTTEST_STIMULI: PosttestStimulus[] = [
  {
    id: "s1",
    text: "Pemerintah Kota Surabaya mulai mengoperasikan bus listrik sebagai salah satu upaya mengurangi emisi gas rumah kaca dan meningkatkan kualitas udara. Penggunaan bus listrik diharapkan dapat mengurangi ketergantungan terhadap bahan bakar fosil. Namun, keberhasilan program tersebut juga dipengaruhi oleh ketersediaan pasokan listrik, infrastruktur pengisian daya, serta sumber energi listrik yang digunakan.",
    sources: [
      { label: "Kementerian Perhubungan Republik Indonesia", url: "https://dephub.go.id/" },
      { label: "International Energy Agency (IEA)", url: "https://www.iea.org/reports/global-ev-outlook-2025" },
    ],
  },
  {
    id: "s2",
    text: "Indonesia merupakan salah satu negara dengan cadangan nikel terbesar di dunia. Nikel menjadi bahan baku utama baterai kendaraan listrik sehingga pemerintah mengembangkan industri hilirisasi untuk meningkatkan nilai tambah ekonomi. Namun, pengembangan tersebut perlu dilakukan dengan memperhatikan pengelolaan lingkungan, efisiensi energi, dan kesejahteraan masyarakat.",
    sources: [
      { label: "Kementerian Koordinator Bidang Perekonomian RI (2025)", url: "https://www.ekon.go.id/" },
      { label: "International Energy Agency", url: "https://www.iea.org/reports/global-ev-outlook-2025" },
    ],
  },
];

export const POSTTEST_ITEMS: PosttestItem[] = [
  {
    id: "p1",
    stimulus: "s1",
    question: "Bus listrik dapat mengangkut penumpang karena ....",
    options: [
      "energi yang tersimpan pada baterai digunakan oleh motor listrik sehingga menghasilkan gerak kendaraan.",
      "energi listrik di dalam baterai berubah menjadi energi gerak setelah melalui sistem penggerak kendaraan.",
      "energi pada baterai dimanfaatkan oleh sistem kelistrikan sehingga kendaraan dapat bergerak sesuai fungsinya.",
      "energi yang tersimpan dalam baterai diubah melalui motor listrik sehingga menghasilkan gerakan kendaraan.",
    ],
    correct: 3,
  },
  {
    id: "p2",
    question: "Ketika bus listrik sedang beroperasi, perubahan energi yang paling tepat adalah ....",
    options: [
      "energi kimia → energi listrik → energi gerak disertai energi panas dan bunyi.",
      "energi listrik → energi kimia → energi gerak disertai energi bunyi.",
      "energi gerak → energi listrik → energi panas.",
      "energi panas → energi gerak → energi bunyi.",
    ],
    correct: 0,
  },
  {
    id: "p3",
    question:
      "Bus listrik memperoleh energi dari baterai yang diisi menggunakan energi listrik. Berdasarkan informasi tersebut, pernyataan yang paling tepat adalah ....",
    options: [
      "manfaat bus listrik dipengaruhi oleh sumber energi listrik yang digunakan untuk mengisi baterai.",
      "seluruh manfaat bus listrik ditentukan oleh kapasitas baterai yang digunakan.",
      "bus listrik tidak dipengaruhi oleh jenis pembangkit listrik.",
      "semua pembangkit listrik menghasilkan dampak lingkungan yang sama.",
    ],
    correct: 0,
  },
  {
    id: "p4",
    question: "Program penggunaan bus listrik merupakan salah satu bentuk transisi energi karena ....",
    options: [
      "seluruh kendaraan bermotor diganti menjadi kendaraan listrik.",
      "penggunaan energi fosil mulai dikurangi menuju sistem energi yang lebih berkelanjutan.",
      "kendaraan listrik tidak lagi membutuhkan energi.",
      "kendaraan listrik dapat menghasilkan energi baru.",
    ],
    correct: 1,
  },
  {
    id: "p5",
    stimulus: "s2",
    question:
      "Sebuah pemerintah daerah berencana membangun pabrik baterai kendaraan listrik. Sebelum proyek tersebut dilaksanakan, informasi yang PALING penting dipertimbangkan adalah ....",
    options: [
      "ketersediaan sumber daya, dampak lingkungan, kebutuhan energi, dan manfaat bagi masyarakat.",
      "harga lahan, jumlah kendaraan listrik, dan banyaknya merek baterai yang dipasarkan.",
      "jumlah kendaraan listrik yang dimiliki masyarakat serta lokasi dealer kendaraan listrik.",
      "desain bangunan pabrik, kapasitas gudang, serta jumlah pekerja yang tersedia.",
    ],
    correct: 0,
  },
  {
    id: "p6",
    question:
      "Perhatikan dua pendapat berikut. Pendapat 1: Indonesia perlu mengembangkan industri baterai agar nilai tambah nikel meningkat. Pendapat 2: Pengembangan industri baterai harus tetap memperhatikan keberlanjutan lingkungan. Kesimpulan yang paling tepat adalah ....",
    options: [
      "industri baterai sebaiknya dihentikan karena berpotensi menimbulkan dampak lingkungan.",
      "industri baterai dapat dikembangkan selama manfaat ekonomi dan perlindungan lingkungan dipertimbangkan secara seimbang.",
      "seluruh industri baterai harus dipindahkan ke luar negeri.",
      "industri baterai hanya layak dikembangkan apabila seluruh listrik berasal dari energi terbarukan.",
    ],
    correct: 1,
  },
  {
    id: "p7",
    question:
      "Dua daerah menggunakan kendaraan listrik. Daerah A: listrik berasal dari PLTU. Daerah B: listrik berasal dari PLTA dan PLTS. Jika tujuan utama penggunaan kendaraan listrik adalah mengurangi emisi, maka ....",
    options: [
      "kedua daerah memberikan manfaat lingkungan yang sama.",
      "daerah A lebih baik karena memiliki pembangkit listrik yang besar.",
      "daerah B berpotensi memberikan manfaat lingkungan lebih besar karena menggunakan listrik rendah emisi.",
      "manfaat kendaraan listrik tidak dipengaruhi sumber listrik.",
    ],
    correct: 2,
  },
  {
    id: "p8",
    question:
      "Berdasarkan seluruh informasi yang telah dipelajari, keputusan yang paling tepat mengenai pengembangan kendaraan listrik di Indonesia adalah ....",
    options: [
      "kendaraan listrik merupakan salah satu solusi transisi energi yang perlu dikembangkan disertai pengelolaan sumber daya dan lingkungan secara bertanggung jawab.",
      "kendaraan listrik harus segera menggantikan seluruh kendaraan konvensional tanpa mempertimbangkan kesiapan daerah.",
      "kendaraan listrik belum layak digunakan karena masih memerlukan baterai.",
      "kendaraan listrik tidak perlu dikembangkan karena Indonesia masih memiliki cadangan bahan bakar fosil.",
    ],
    correct: 0,
  },
];

export const POSTTEST_ESSAYS: PosttestEssay[] = [
  {
    id: "p9",
    question:
      "Sebuah SMP berencana mengganti kendaraan operasional sekolah menjadi kendaraan listrik. Menurutmu, informasi apa saja yang harus dikaji sebelum sekolah mengambil keputusan tersebut?",
    hint: "Jelaskan alasanmu berdasarkan konsep energi dan informasi yang telah dipelajari.",
  },
  {
    id: "p10",
    question:
      "Kamu diminta menjadi anggota tim lingkungan sekolah. Sekolah ingin mendukung transisi energi melalui penggunaan kendaraan listrik. Apakah kamu setuju? Jelaskan keputusanmu dengan minimal tiga alasan ilmiah.",
    hint: "Pertimbangkan konsep energi, manfaat, risiko, serta dampaknya terhadap lingkungan dan masyarakat.",
  },
];

export const POSTTEST_ATTITUDE: { id: string; text: string }[] = [
  { id: "a1", text: "Saya berusaha menghemat penggunaan energi listrik di rumah maupun di sekolah." },
  { id: "a2", text: "Saya merasa bertanggung jawab untuk menjaga lingkungan melalui penggunaan energi yang bijaksana." },
  { id: "a3", text: "Saya tertarik mencari informasi terbaru mengenai energi terbarukan dan kendaraan listrik." },
  { id: "a4", text: "Sebelum menyetujui suatu kebijakan tentang energi, saya merasa perlu memahami fakta dan bukti ilmiahnya terlebih dahulu." },
  { id: "a5", text: "Saya bersedia mengubah kebiasaan sehari-hari apabila dapat membantu menghemat energi." },
  { id: "a6", text: "Saya ingin ikut berpartisipasi dalam kegiatan yang mendukung penggunaan energi secara berkelanjutan di lingkungan sekitar." },
];

/** Skala sikap: STS = 1, TS = 2, S = 4, SS = 5. */
export const ATTITUDE_SCALE: { value: number; short: string; label: string }[] = [
  { value: 1, short: "STS", label: "Sangat Tidak Setuju" },
  { value: 2, short: "TS", label: "Tidak Setuju" },
  { value: 4, short: "S", label: "Setuju" },
  { value: 5, short: "SS", label: "Sangat Setuju" },
];

export type PosttestState = {
  answers: Record<string, number>;
  essays: Record<string, string>;
  attitude: Record<string, number>;
  submitted: boolean;
  score: number;
};

export const POSTTEST_EMPTY: PosttestState = {
  answers: {},
  essays: {},
  attitude: {},
  submitted: false,
  score: 0,
};
