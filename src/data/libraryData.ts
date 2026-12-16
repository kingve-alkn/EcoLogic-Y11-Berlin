import type { FiveRPrinciple, PlasticResinCode } from "../types";

export const PLASTIC_RESIN_CODES: PlasticResinCode[] = [
  {
    code: 1,
    acronym: "PET / PETE",
    polymerName: "Polietilena Tereftalat",
    commonExamples: [
      "Botol air mineral",
      "Botol minuman teh kemasan",
      "Wadah salad bening sekali pakai",
    ],
    safetyLevel: "Aman Sekali Pakai",
    recycleStatus: "Tinggi (Bernilai Ekonomis)",
    recycleFilterGroup: "high",
    chemicalNote:
      "Bening, ringan, dan kedap gas. Jangan dipakai berulang untuk air panas karena dapat melengkung dan mempercepat pelindian antimon (antimony).",
    teenTip:
      "Bilas dan pipihkan botol setelah diminum, lalu pisahkan ke tong Anorganik Daur Ulang agar tidak tercampur sisa cairan manis.",
  },
  {
    code: 2,
    acronym: "HDPE",
    polymerName: "High-Density Polyethylene",
    commonExamples: [
      "Botol sampo & sabun cair",
      "Jeriken susu segar",
      "Tutup galon & botol detergen",
    ],
    safetyLevel: "Aman & Stabil",
    recycleStatus: "Tinggi (Bernilai Ekonomis)",
    recycleFilterGroup: "high",
    chemicalNote:
      "Rantai polimer sangat rapat dan tidak mudah bereaksi secara kimiawi sehingga aman untuk pemakaian berulang dan tahan suhu lebih tinggi dibanding PET.",
    teenTip:
      "Kode #2 dan #5 adalah favorit industri daur ulang karena nilainya stabil. Kosongkan sisa sabun sebelum disetor ke bank sampah.",
  },
  {
    code: 3,
    acronym: "PVC / V",
    polymerName: "Polivinil Klorida",
    commonExamples: [
      "Pipa air & kabel isolasi listrik",
      "Plastik pembungkus (cling wrap) industri",
      "Kartu identitas & jas hujan murah",
    ],
    safetyLevel: "Waspada / Hindari Panas",
    recycleStatus: "Rendah / Sulit Didaur Ulang",
    recycleFilterGroup: "avoid",
    chemicalNote:
      "Mengandung atom klorin dan sering memakai pelentur ftalat (phthalates). Sangat dilarang dibakar karena melepaskan gas dioksin yang sangat karsinogenik.",
    teenTip:
      "Hindari memakai kemasan PVC untuk membungkus makanan panas/berminyak, dan jangan pernah membakar kabel atau pipa bekas.",
  },
  {
    code: 4,
    acronym: "LDPE",
    polymerName: "Low-Density Polyethylene",
    commonExamples: [
      "Kantong belanja fleksibel",
      "Plastik bungkus roti tawar",
      "Lapisan dalam kemasan karton minuman",
    ],
    safetyLevel: "Aman & Stabil",
    recycleStatus: "Menengah (Fasilitas Khusus)",
    recycleFilterGroup: "limited",
    chemicalNote:
      "Fleksibel dan relatif stabil secara kimiawi untuk suhu normal, namun bentuknya yang tipis mudah menyumbat mesin pencacah daur ulang jika kotor.",
    teenTip:
      "Kumpulkan kantong plastik bersih dan kering secara terpisah (ecobrick atau dropbox plastik film), bukan dicampur dengan sampah basah.",
  },
  {
    code: 5,
    acronym: "PP",
    polymerName: "Polipropilena",
    commonExamples: [
      "Kotak makan siang tahan microwave (food grade)",
      "Cup minuman boba & tutup botol air",
      "Sedotan kaku & wadah yogurt",
    ],
    safetyLevel: "Aman & Stabil",
    recycleStatus: "Tinggi (Bernilai Ekonomis)",
    recycleFilterGroup: "high",
    chemicalNote:
      "Titik leleh tinggi (~160°C), tangguh, tahan terhadap minyak dan pelarut lemah. Menjadi standar emas wadah makanan hangat yang aman digunakan berulang.",
    teenTip:
      "Saat membeli tumbler atau kotak bekal kantin, pastikan tercetak segitiga kode #5 (PP) bebas BPA agar aman untuk makanan panas.",
  },
  {
    code: 6,
    acronym: "PS",
    polymerName: "Polistirena (Styrofoam & Kaku)",
    commonExamples: [
      "Wadah makanan styrofoam putih",
      "Sendok garpu plastik rapuh bening",
      "Casing CD & kotak pelindung elektronik",
    ],
    safetyLevel: "Waspada / Hindari Panas",
    recycleStatus: "Rendah / Sulit Didaur Ulang",
    recycleFilterGroup: "avoid",
    chemicalNote:
      "Pada suhu panas atau kontak dengan makanan berlemak/asam, polistirena berisiko melepaskan monomer stirena yang berbahaya bagi sistem saraf dan hormon.",
    teenTip:
      "Tolak wadah styrofoam untuk gorengan atau bakso panas di kantin—bawa kotak makan berbahan PP (#5) atau stainless steel.",
  },
  {
    code: 7,
    acronym: "OTHER / O",
    polymerName: "Lainnya (Polikarbonat, Bioplastik PLA, ABS, Komposit)",
    commonExamples: [
      "Galon air polikarbonat lama (PC)",
      "Casing laptop/mouse (ABS) & kemasan multilayer",
      "Bioplastik pati jagung (PLA)",
    ],
    safetyLevel: "Waspada / Hindari Panas",
    recycleStatus: "Rendah / Sulit Didaur Ulang",
    recycleFilterGroup: "avoid",
    chemicalNote:
      "Kategori serba-ada: mencakup plastik PC yang berpotensi mengandung Bisphenol-A (BPA) hingga bioplastik PLA yang hanya terurai di fasilitas kompos industri bersuhu >58°C.",
    teenTip:
      "Periksa label 'BPA-Free' jika membeli botol olahraga berkode #7. Kemasan sachet multilayer umumnya masuk residu karena gabungan berbagai polimer.",
  },
];

export const FIVE_R_PRINCIPLES: FiveRPrinciple[] = [
  {
    step: 1,
    name: "Refuse (Tolak)",
    englishName: "Pencegahan di Titik Konsumsi",
    summary:
      "Menolak produk sekali pakai yang tidak diperlukan sebelum barang itu masuk ke tas atau rumah kita.",
    schoolExample:
      "Menolak sedotan plastik, kantong kresek tipis, dan sendok sekali pakai saat membeli minuman atau jajan di luar sekolah.",
  },
  {
    step: 2,
    name: "Reduce (Kurangi)",
    englishName: "Efisiensi Konsumsi",
    summary:
      "Mengurangi volume barang baru yang dikonsumsi dan memilih produk tahan lama atau berukuran isi ulang besar.",
    schoolExample:
      "Menggunakan catatan digital/kertas bolak-balik, mengambil porsi makan kantin sesuai kemampuan habis, dan merawat perangkat elektronik agar berumur panjang.",
  },
  {
    step: 3,
    name: "Reuse & Repair (Guna Ulang & Perbaiki)",
    englishName: "Memperpanjang Umur Pakai",
    summary:
      "Memakai kembali wadah berulang kali dan memperbaiki barang rusak daripada langsung membeli baru.",
    schoolExample:
      "Membawa tumbler isi ulang ke dispenser air sekolah, memperbaiki kabel/resleting tas yang rusak, dan bertukar seragam/buku pelajaran layak pakai.",
  },
  {
    step: 4,
    name: "Recycle (Daur Ulang)",
    englishName: "Pemulihan Material Terpilah",
    summary:
      "Memastikan material bersih (PET #1, HDPE #2, PP #5, kardus kering, kaleng aluminium) terpilah dan tidak terkontaminasi minyak/air.",
    schoolExample:
      "Menyetor botol PET bersih tanpa label & tutup terpisah ke Bank Sampah Sekolah untuk dicatat tabungan kelas.",
  },
  {
    step: 5,
    name: "Rot / Recover (Kompos & Pemulihan)",
    englishName: "Mengembalikan Nutrisi ke Alam",
    summary:
      "Mengolah sampah organik sisa makanan dan daun kering secara biologis menjadi kompos atau biogas agar tidak membusuk anaerob di TPA.",
    schoolExample:
      "Menjalankan biopori, komposter aerob, atau unit maggot BSF sekolah untuk menyerap 100% sisa organik kantin.",
  },
];

export const CIRCULAR_VS_LINEAR = [
  {
    dimension: "Alur Material",
    linear: "Ambil (Take) -> Buat (Make) -> Buang (Waste) ke TPA atau laut.",
    circular:
      "Desain ulang -> Pakai berulang -> Perbaiki -> Daur ulang material / Kompos hayati.",
  },
  {
    dimension: "Desain Kemasan",
    linear: "Murah, tipis, multilayer (sachet) tanpa memikirkan akhir masa pakainya.",
    circular:
      "Mono-material mudah didaur ulang (mis. 1 jenis HDPE/PP) atau sistem isi ulang (refill).",
  },
  {
    dimension: "Dampak Emisi & Energi",
    linear:
      "Terus mengekstrak minyak bumi & bijih tambang baru; memicu metana di TPA.",
    circular:
      "Menghemat energi manufaktur (mis. daur ulang aluminium hemat 95% energi) dan menjaga cadangan karbon.",
  },
  {
    dimension: "Peran Pelajar SMA",
    linear: "Konsumen pasif yang membuang seluruh jenis sampah ke satu tong tercampur.",
    circular:
      "Penjaga material: membawa wadah ulang, memilah 5 kategori secara presisi, dan mengkritisi desain kemasan.",
  },
];
