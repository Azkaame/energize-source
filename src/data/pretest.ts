export type PretestStimulus = {
  id: string;
  title: string;
  paragraphs: string[];
  sources: { label: string; url: string }[];
};

export type PretestEssay = {
  id: string;
  intro?: string;
  question: string;
  hint: string;
};

export const PRETEST_STIMULI: PretestStimulus[] = [
  {
    id: "ps1",
    title: "Indonesia Mempercepat Pengembangan Kendaraan Listrik",
    paragraphs: [
      "Pemerintah Indonesia mempercepat pengembangan kendaraan listrik sebagai bagian dari upaya mencapai target Net Zero Emission serta mengurangi ketergantungan terhadap bahan bakar fosil. Selain mendorong penggunaan kendaraan listrik, pemerintah juga membangun industri baterai terintegrasi berbasis nikel dari sektor pertambangan hingga produksi baterai.",
      "Di sisi lain, pemerintah menegaskan bahwa pengembangan industri tersebut harus tetap memperhatikan keberlanjutan lingkungan dan kesejahteraan masyarakat sehingga manfaat ekonomi dapat berjalan seiring dengan perlindungan lingkungan.",
    ],
    sources: [
      {
        label: "Kementerian ESDM RI — Indonesia Bangun Industri Baterai Listrik Terintegrasi",
        url: "https://www.esdm.go.id/id/media-center/arsip-berita/indonesia-bangun-industri-baterai-listrik-terintegrasi-ini-rincian-proyeknya",
      },
    ],
  },
  {
    id: "ps2",
    title: "Informasi 1 — Kendaraan Listrik Mendukung Transisi Energi Indonesia",
    paragraphs: [
      "Pemerintah Indonesia terus mengembangkan kendaraan listrik sebagai bagian dari upaya mencapai target Net Zero Emission tahun 2060. Selain mengurangi ketergantungan terhadap bahan bakar fosil, Indonesia juga membangun ekosistem baterai kendaraan listrik berbasis nikel agar memiliki nilai tambah ekonomi dan meningkatkan daya saing industri nasional.",
      "Informasi 2 — Hilirisasi Nikel Perlu Memperhatikan Keberlanjutan Lingkungan: Indonesia memiliki cadangan nikel yang besar sehingga berpeluang menjadi pemasok utama bahan baku baterai kendaraan listrik dunia. Namun, pengembangan industri nikel juga memerlukan tata kelola yang baik agar manfaat ekonomi berjalan seiring dengan perlindungan lingkungan, efisiensi energi, dan kesejahteraan masyarakat di sekitar kawasan pertambangan.",
    ],
    sources: [
      {
        label: "Kementerian ESDM RI (2025)",
        url: "https://www.esdm.go.id/id/media-center/arsip-berita/indonesia-bangun-industri-baterai-listrik-terintegrasi-ini-rincian-proyeknya",
      },
      {
        label: "Natural Resource Governance Institute (NRGI)",
        url: "https://resourcegovernance.org/articles/indonesia-energy-transition-ambitions-nickel-downstreaming-and-beyond",
      },
    ],
  },
];

export const PRETEST_ESSAYS: PretestEssay[] = [
  {
    id: "pe1",
    intro:
      "Pemerintah Indonesia terus memperluas penggunaan kendaraan listrik sebagai bagian dari transisi energi nasional. Di sisi lain, pembangunan industri baterai kendaraan listrik membutuhkan pengelolaan sumber daya alam, termasuk nikel, secara bertanggung jawab agar manfaat ekonomi tidak menimbulkan dampak lingkungan yang lebih besar.",
    question:
      "Jika pemerintah daerah di tempat tinggalmu berencana mengganti seluruh kendaraan dinas menjadi kendaraan listrik, informasi apa saja yang menurutmu harus dikaji terlebih dahulu agar keputusan yang diambil benar-benar tepat?",
    hint: "Jelaskan alasanmu berdasarkan konsep energi dan informasi pada stimulus (sumber listrik, infrastruktur pengisian daya, biaya, dampak lingkungan).",
  },
  {
    id: "pe2",
    intro:
      "Pendapat A: \u201cPenggunaan kendaraan listrik harus dipercepat karena dapat mengurangi penggunaan bahan bakar fosil dan mendukung transisi energi.\u201d Pendapat B: \u201cPengembangan kendaraan listrik harus dilakukan secara hati-hati karena produksi baterai membutuhkan nikel yang apabila tidak dikelola dengan baik dapat berdampak terhadap lingkungan.\u201d",
    question:
      "Apabila kamu menjadi anggota tim yang diminta memberikan rekomendasi kepada pemerintah daerah, apakah kamu setuju kendaraan listrik terus dikembangkan di Indonesia?",
    hint: "Tuliskan keputusanmu dan berikan minimal tiga alasan ilmiah yang mempertimbangkan manfaat serta risiko.",
  },
];

export const PRETEST_ATTITUDE: { id: string; text: string }[] = [
  { id: "pa1", text: "Saya berusaha menghemat penggunaan energi listrik di rumah maupun di sekolah." },
  { id: "pa2", text: "Saya merasa bertanggung jawab untuk menjaga lingkungan melalui penggunaan energi yang bijaksana." },
  { id: "pa3", text: "Saya tertarik mencari informasi terbaru mengenai energi terbarukan dan kendaraan listrik." },
  { id: "pa4", text: "Sebelum menyetujui suatu kebijakan tentang energi, saya merasa perlu memahami fakta dan bukti ilmiahnya terlebih dahulu." },
  { id: "pa5", text: "Saya bersedia mengubah kebiasaan sehari-hari apabila dapat membantu menghemat energi." },
  { id: "pa6", text: "Saya ingin ikut berpartisipasi dalam kegiatan yang mendukung penggunaan energi secara berkelanjutan di lingkungan sekitar." },
];

export type PretestExtraState = {
  essays: Record<string, string>;
  attitude: Record<string, number>;
};

export const PRETEST_EXTRA_EMPTY: PretestExtraState = { essays: {}, attitude: {} };
