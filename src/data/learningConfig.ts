import {
  ChallengeItem,
  ConceptModule,
  MicrobeId,
  StageIndex,
  SubstrateId,
  TraitContext,
} from '../types/learning';

export interface StageMeta {
  index: StageIndex;
  shortLabel: string;
  fullLabel: string;
  doctorHint: string;
  nutritionistHint: string;
}

export const APP_CONFIG = {
  school: 'SMP Negeri 10 Jember',
  subject: 'IPA · Kelas 9 Fase D',
  topic: 'Pewarisan Sifat & Bioteknologi',
  storageKey: 'mpi_pewarisan_bioteknologi_smpn10jember_v2',
  mascots: {
    doctorName: 'Dokter Genetika',
    doctorRole: 'Pendamping Pewarisan Sifat',
    nutritionistName: 'Ahli Gizi Pangan Lokal',
    nutritionistRole: 'Pendamping Bioteknologi Pangan',
  },
  stages: [
    {
      index: 0,
      shortLabel: '1. Pemantik',
      fullLabel: 'Pemantik Fenomena',
      doctorHint:
        'Amati kemiripan dan perbedaan ciri fisik di keluargamu. Kira-kira, pembawa sifat apa yang diwariskan oleh kedua orang tua?',
      nutritionistHint:
        'Di Jember, kedelai diolah menjadi tempe dan singkong menjadi tape. Bagaimana proses kecil bisa mengubah rasa sekaligus gizinya?',
    },
    {
      index: 1,
      shortLabel: '2. Eksplorasi',
      fullLabel: 'Eksplorasi & Simulasi',
      doctorHint:
        'Coba ubah genotipe induk dan bandingkan sampel 10 vs 100 individu. Perhatikan mengapa sampel kecil sering menyimpang dari rasio 3:1.',
      nutritionistHint:
        'Uji kecocokan mikroorganisme, suhu, dan kebersihan pada tab Lab Fermentasi untuk melihat syarat pangan lokal yang aman dan bergizi.',
    },
    {
      index: 2,
      shortLabel: '3. Penjelasan',
      fullLabel: 'Konsep & Miskonsepsi',
      doctorHint:
        'Hubungkan temuan simulasi tadi dengan struktur sel (Kromosom, DNA, Gen) serta Hukum I dan II Mendel.',
      nutritionistHint:
        'Luruskan anggapan bahwa bioteknologi selalu berarti rekayasa gen canggih—fermentasi lokal adalah bioteknologi konvensional yang sangat bermanfaat.',
    },
    {
      index: 3,
      shortLabel: '4. Penerapan',
      fullLabel: 'Penerapan Kasus',
      doctorHint:
        'Gunakan papan catur Punnett dan logika peluang Mendel untuk menghitung prediksi keturunan pada kasus nyata.',
      nutritionistHint:
        'Pilih prosedur fermentasi yang paling higienis dan tepat guna untuk mendukung ketahanan pangan keluarga di sekitar kita.',
    },
    {
      index: 4,
      shortLabel: '5. Refleksi',
      fullLabel: 'Refleksi & Laporan',
      doctorHint:
        'Bandingkan prediksi awalmu di Babak 1 dengan hasil simulasi. Perubahan pemahaman inilah inti belajar sains.',
      nutritionistHint:
        'Setelah lengkap, unduh laporan PDF sebagai dokumentasi belajarmu untuk didiskusikan bersama guru di kelas.',
    },
  ] as StageMeta[],
  pemantik: {
    title: 'Mengapa Anak Bisa Mirip Orang Tua Tapi Tidak 100% Sama?',
    phenomenon:
      'Di sekitar SMP Negeri 10 Jember, dua kakak-adik dari orang tua yang sama sering memiliki kemiripan bentuk rambut atau lesung pipi sekaligus detail ciri yang berbeda. Di sisi lain, warga sekitar juga terampil mengolah kedelai dan singkong menjadi pangan fermentasi bergizi seperti tempe dan tape.',
    question:
      'Menurutmu, mengapa keturunan bisa mirip induk tetapi tetap memunculkan variasi, dan bagaimana peran mikroorganisme pada pangan fermentasi lokal?',
  },
  traits: [
    {
      id: 'lesung',
      label: 'Lesung Pipi (Contoh Sifat Manusia)',
      dominantTrait: 'Berlesung pipi (B_)',
      recessiveTrait: 'Tanpa lesung pipi (bb)',
    },
    {
      id: 'rambut',
      label: 'Bentuk Rambut (Contoh Sifat Manusia)',
      dominantTrait: 'Rambut bergelombang/ikal (B_)',
      recessiveTrait: 'Rambut lurus (bb)',
    },
    {
      id: 'kacang',
      label: 'Warna Bunga Ercis (Percobaan Mendel)',
      dominantTrait: 'Bunga ungu (B_)',
      recessiveTrait: 'Bunga putih (bb)',
    },
  ] as TraitContext[],
  substrates: [
    {
      id: 'kedelai' as SubstrateId,
      name: 'Kedelai Lokal',
      product: 'Tempe Kedelai',
      idealMicrobe: 'rhizopus' as MicrobeId,
      idealTempMin: 28,
      idealTempMax: 35,
      nutritionGain: 'Protein lebih mudah dicerna, kaya vitamin B12 nabati & isoflavon.',
    },
    {
      id: 'singkong' as SubstrateId,
      name: 'Singkong Jember',
      product: 'Tape Singkong',
      idealMicrobe: 'saccharomyces' as MicrobeId,
      idealTempMin: 26,
      idealTempMax: 32,
      nutritionGain: 'Pati terurai menjadi gula sederhana yang manis & kaya probiotik alami.',
    },
    {
      id: 'susu' as SubstrateId,
      name: 'Susu Segar',
      product: 'Yogurt',
      idealMicrobe: 'lactobacillus' as MicrobeId,
      idealTempMin: 38,
      idealTempMax: 44,
      nutritionGain: 'Laktosa berubah menjadi asam laktat; ramah pencernaan & tinggi kalsium.',
    },
  ],
  microbes: [
    {
      id: 'rhizopus' as MicrobeId,
      name: 'Rhizopus oligosporus (Kapang Tempe)',
      role: 'Membentuk miselium putih yang mengikat biji kedelai dan memecah protein.',
    },
    {
      id: 'saccharomyces' as MicrobeId,
      name: 'Saccharomyces cerevisiae (Ragi Tape)',
      role: 'Mengubah karbohidrat/pati menjadi gula sederhana dan aroma khas fermentasi.',
    },
    {
      id: 'lactobacillus' as MicrobeId,
      name: 'Lactobacillus bulgaricus (Bakteri Asam Laktat)',
      role: 'Mengubah laktosa susu menjadi asam laktat sehingga susu mengental.',
    },
    {
      id: 'none' as MicrobeId,
      name: 'Tanpa Inokulasi Mikroorganisme',
      role: 'Tidak ada mikroba fermentasi yang ditambahkan ke bahan baku.',
    },
  ],
  concepts: [
    {
      id: 'dna',
      heading: '1. Kromosom, DNA, dan Gen',
      summary:
        'Kromosom berada di dalam inti sel dan membawa untaian panjang DNA. Gen adalah segmen fungsional pada DNA yang menyandi sifat tertentu dan berpasangan sebagai alel.',
      keyPoints: [
        'Inti sel manusia umumnya memiliki 46 kromosom (23 pasang) yang berasal dari ayah dan ibu.',
        'Alel dominan (dilambangkan huruf kapital, misal B) menutupi ekspresi alel resesif (huruf kecil, misal b) pada kondisi heterozigot (Bb).',
        'Genotipe adalah susunan gen (BB, Bb, bb), sedangkan fenotipe adalah sifat yang tampak.',
      ],
      misconceptionLabel: 'Pelurusan Miskonsepsi',
      misconceptionText:
        'Ternyata gen bukan benda terpisah di luar DNA, melainkan segmen fungsional pada molekul DNA yang terkemas rapat di dalam kromosom.',
    },
    {
      id: 'mendel',
      heading: '2. Hukum Mendel & Peluang Keturunan',
      summary:
        'Hukum I Mendel (Segregasi) menyatakan pasangan alel memisah secara bebas saat pembentukan gamet. Hukum II Mendel (Asortasi Bebas) menjelaskan penggabungan bebas alel dari sifat yang berbeda.',
      keyPoints: [
        'Pada persilangan monohibrid heterozigot (Bb × Bb), rasio genotipe teoretisnya adalah 1 BB : 2 Bb : 1 bb.',
        'Rasio fenotipe teoretisnya adalah 3 dominan (75%) : 1 resesif (25%).',
        'Pembuahan bersifat acak sehingga hasil nyata pada jumlah individu kecil dapat menyimpang dari rasio rata-rata.',
      ],
      misconceptionLabel: 'Pelurusan Miskonsepsi',
      misconceptionText:
        'Ternyata rasio 3:1 Mendel adalah peluang teoretis, bukan jaminan pasti pada setiap 4 anak. Pada sampel kecil (misal 10 individu), hasil acak bisa menyimpang; makin besar sampel, makin mendekati rasio teoretis.',
    },
    {
      id: 'biotech',
      heading: '3. Bioteknologi Konvensional vs. Modern',
      summary:
        'Bioteknologi memanfaatkan makhluk hidup atau bagiannya untuk menghasilkan barang dan jasa bagi manusia, mencakup teknik fermentasi tradisional hingga rekayasa genetika modern.',
      keyPoints: [
        'Bioteknologi konvensional: memanfaatkan mikroorganisme utuh secara langsung (contoh: tempe dengan Rhizopus, tape dengan Saccharomyces, yogurt dengan Lactobacillus).',
        'Bioteknologi modern: melibatkan rekayasa genetika (DNA rekombinan), kultur jaringan tanaman, atau organisme transgenik di laboratorium.',
        'Keberhasilan fermentasi pangan lokal bergantung pada ketepatan mikroba, suhu inkubasi, dan kebersihan alat/bahan.',
      ],
      misconceptionLabel: 'Pelurusan Miskonsepsi',
      misconceptionText:
        'Ternyata tidak semua bioteknologi harus memakai laboratorium canggih atau rekayasa DNA; pembuatan tempe dan tape dari pangan lokal juga merupakan bioteknologi yang bernilai gizi tinggi.',
    },
  ] as ConceptModule[],
  challenges: [
    {
      id: 'q1',
      category: 'Genetika · Peluang Mendel',
      prompt:
        'Tantangan 1: Dua induk heterozigot (Bb × Bb) disilangkan. Jika muncul 40 keturunan pada data simulasi, berapa perkiraan jumlah keturunan berfenotipe resesif (bb) secara teoretis?',
      options: [
        { value: '10', label: '10 individu (sekitar 25%)' },
        { value: '30', label: '30 individu (sekitar 75%)' },
        { value: '40', label: '40 individu (100%)' },
      ],
      correct: '10',
      explanationOk:
        'Tepat. Pada persilangan Bb × Bb, peluang genotipe bb adalah 1/4 (25%). Dari 40 individu, perkiraan teoretisnya adalah 1/4 × 40 = 10 individu.',
      explanationErr:
        'Kurang tepat. Pasangan gamet dari Bb × Bb menghasilkan rasio genotipe 1 BB : 2 Bb : 1 bb, sehingga peluang bb adalah 1/4 (25%) dari total keturunan.',
    },
    {
      id: 'q2',
      category: 'Bioteknologi & Gizi Lokal',
      prompt:
        'Tantangan 2: Kelompok siswa ingin membuat produk pangan fermentasi sederhana untuk ketahanan pangan lokal di sekitar sekolah. Langkah mana yang paling tepat?',
      options: [
        {
          value: 'a',
          label: 'Memanfaatkan mikroorganisme fermentasi yang sesuai dan menjaga kebersihan proses',
        },
        {
          value: 'b',
          label: 'Menyisipkan gen hewan ke tanaman secara acak tanpa uji keamanan hayati',
        },
        {
          value: 'c',
          label: 'Menghilangkan seluruh mikroba agar fermentasi tetap terjadi',
        },
      ],
      correct: 'a',
      explanationOk:
        'Benar. Bioteknologi konvensional mengandalkan aktivitas mikroorganisme yang tepat pada kondisi higienis agar kualitas gizi dan keamanan pangan terjaga.',
      explanationErr:
        'Belum tepat. Proses fermentasi membutuhkan mikroorganisme yang sesuai serta pengendalian kebersihan agar produk aman dikonsumsi.',
    },
    {
      id: 'q3',
      category: 'Analisis Sampel & Silang Uji',
      prompt:
        'Tantangan 3: Petani ingin memperoleh 100% tanaman berfenotipe dominan (Bb) dari persilangan dua induk homozigot berbeda (BB × bb). Berapa persen keturunan F1 yang memiliki sifat dominan?',
      options: [
        { value: '50', label: '50% dominan, 50% resesif' },
        { value: '75', label: '75% dominan, 25% resesif' },
        { value: '100', label: '100% dominan (seluruhnya bergenotipe Bb)' },
      ],
      correct: '100',
      explanationOk:
        'Tepat sekali. Induk BB hanya membentuk gamet B dan induk bb hanya membentuk gamet b, sehingga seluruh keturunan F1 bergenotipe Bb dan menampakkan fenotipe dominan (100%).',
      explanationErr:
        'Mari tinjau lagi papan catur Punnett: BB hanya memberi alel B, sedangkan bb hanya memberi alel b. Semua kombinasi gamet menghasilkan Bb (100% dominan).',
    },
  ] as ChallengeItem[],
};
