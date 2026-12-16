import type { WasteCategoryId, WasteCategoryMeta, WasteItem } from "../types";

export const WASTE_CATEGORIES: WasteCategoryMeta[] = [
  {
    id: "organik",
    shortcut: "1",
    name: "Organik",
    shortLabel: "Organik",
    description: "Material hayati yang dapat terurai secara biologis (kompos/biogas).",
    accentBg: "bg-emerald-600",
    accentText: "text-emerald-700",
    accentBorder: "border-emerald-300",
    badgeBg: "bg-emerald-50",
  },
  {
    id: "anorganik",
    shortcut: "2",
    name: "Anorganik Daur Ulang",
    shortLabel: "Daur Ulang",
    description: "Material bersih bernilai ekonomi untuk daur ulang mekanis.",
    accentBg: "bg-sky-600",
    accentText: "text-sky-700",
    accentBorder: "border-sky-300",
    badgeBg: "bg-sky-50",
  },
  {
    id: "b3",
    shortcut: "3",
    name: "B3 (Berbahaya & Beracun)",
    shortLabel: "Limbah B3",
    description: "Mengandung zat kimia reaktif, korosif, mudah terbakar, atau beracun.",
    accentBg: "bg-rose-600",
    accentText: "text-rose-700",
    accentBorder: "border-rose-300",
    badgeBg: "bg-rose-50",
  },
  {
    id: "ewaste",
    shortcut: "4",
    name: "E-Waste (Elektronik)",
    shortLabel: "E-Waste",
    description: "Perangkat listrik/elektronik rusak berisi sirkuit & logam berat.",
    accentBg: "bg-amber-600",
    accentText: "text-amber-700",
    accentBorder: "border-amber-300",
    badgeBg: "bg-amber-50",
  },
  {
    id: "residu",
    shortcut: "5",
    name: "Residu",
    shortLabel: "Residu",
    description: "Terkontaminasi atau komposit sulit daur ulang; berakhir di TPA/RDF.",
    accentBg: "bg-slate-700",
    accentText: "text-slate-700",
    accentBorder: "border-slate-300",
    badgeBg: "bg-slate-100",
  },
];

export const CATEGORY_MAP: Record<WasteCategoryId, WasteCategoryMeta> = {
  organik: WASTE_CATEGORIES[0],
  anorganik: WASTE_CATEGORIES[1],
  b3: WASTE_CATEGORIES[2],
  ewaste: WASTE_CATEGORIES[3],
  residu: WASTE_CATEGORIES[4],
};

export const WASTE_ITEMS: WasteItem[] = [
  // ORGANIK
  {
    id: "org-banana",
    name: "Kulit Pisang & Sisa Buah Kantin",
    category: "organik",
    materialNote: "Biomassa tinggi air & karbohidrat mudah terurai",
    explanation:
      "Kulit buah adalah biomassa organik alami yang mudah diuraikan mikroorganisme aerob menjadi kompos atau diolah larva Black Soldier Fly (BSF) tanpa meninggalkan racun.",
    iconKey: "banana",
  },
  {
    id: "org-leaf",
    name: "Daun Kering & Ranting Taman Sekolah",
    category: "organik",
    materialNote: "Material karbonat lignoselulosa",
    explanation:
      "Daun kering dan ranting merupakan sumber karbon (elemen cokelat) yang sangat ideal untuk menyeimbangkan rasio C:N dalam pembuatan kompos di sekolah.",
    iconKey: "leaf",
  },
  {
    id: "org-coffee",
    name: "Ampas Kopi & Kantong Teh Kertas Tanpa Steples",
    category: "organik",
    materialNote: "Residu hayati kaya nitrogen",
    explanation:
      "Ampas kopi mengandung nitrogen dan mineral mikro yang mempercepat proses pengomposan. Pastikan tidak ada steples logam atau kantong teh berbahan nilon plastik.",
    iconKey: "coffee",
  },
  {
    id: "org-rice",
    name: "Nasi Sisa & Lauk Sayuran",
    category: "organik",
    materialNote: "Limbah pangan mudah membusuk (putrescible)",
    explanation:
      "Sisa makanan masuk kategori Organik. Jika dibuang ke TPA bercampur plastik, ia menghasilkan gas metana (CH4); jika dipilah, dapat menjadi biogas atau kompos.",
    iconKey: "banana",
  },
  {
    id: "org-eggshell",
    name: "Cangkang Telur & Sisa Sayur Dapur",
    category: "organik",
    materialNote: "Kalsium karbonat alami + serat tumbuhan",
    explanation:
      "Cangkang telur yang diremukkan memperkaya kalsium pada kompos organik sehingga membantu menyeimbangkan pH tanah.",
    iconKey: "leaf",
  },
  {
    id: "org-juice-pulp",
    name: "Ampas Perasan Jeruk & Kelapa Parut",
    category: "organik",
    materialNote: "Serat nabati alami tanpa bahan aditif sintetis",
    explanation:
      "Ampas buah dan kelapa adalah limbah organik murni yang cepat terdegradasi melalui pengomposan atau biodigester anaerob.",
    iconKey: "banana",
  },

  // ANORGANIK DAUR ULANG
  {
    id: "anorg-pet",
    name: "Botol Air Mineral PET Bersih (Dipipihkan)",
    category: "anorganik",
    materialNote: "Polietilena Tereftalat (Kode #1) tanpa sisa cairan",
    explanation:
      "Botol PET yang sudah dibilas bersih dan dipipihkan sangat bernilai di industri daur ulang untuk dicacah menjadi serpihan (flakes) bahan baku serat tekstil atau botol baru.",
    iconKey: "bottle",
  },
  {
    id: "anorg-cardboard",
    name: "Kardus Paket E-Commerce Kering",
    category: "anorganik",
    materialNote: "Karton bergelombang bersih bebas minyak",
    explanation:
      "Kardus kering bebas lemak dan pelapis plastik dapat langsung diproses kembali di pabrik kertas (pulping) hingga beberapa siklus daur ulang.",
    iconKey: "box",
  },
  {
    id: "anorg-can",
    name: "Kaleng Minuman Aluminium Kosong",
    category: "anorganik",
    materialNote: "Logam aluminium murni bernilai tinggi",
    explanation:
      "Aluminium dapat didaur ulang tanpa penurunan kualitas secara terus-menerus dan menghemat hingga 95% energi dibanding menambang bauksit baru.",
    iconKey: "can",
  },
  {
    id: "anorg-glass",
    name: "Botol Kaca Sirup Bening (Sudah Dibilas)",
    category: "anorganik",
    materialNote: "Silika kaca inert dapat dilebur ulang",
    explanation:
      "Kaca bening yang bersih memiliki tingkat pemulihan 100% saat dilebur ulang menjadi botol baru tanpa kehilangan kemurnian material.",
    iconKey: "glass",
  },
  {
    id: "anorg-hdpe",
    name: "Botol Sampo HDPE (Kode #2) Bersih",
    category: "anorganik",
    materialNote: "High-Density Polyethylene padat dan stabil",
    explanation:
      "Plastik HDPE #2 memiliki struktur rantai polimer rapat dan aman untuk didaur ulang secara mekanis menjadi pipa, pot, atau kemasan non-pangan.",
    iconKey: "bottle",
  },
  {
    id: "anorg-hvs",
    name: "Kertas HVS Bekas Ujian & Buku Tulis",
    category: "anorganik",
    materialNote: "Serat selulosa putih bersih tidak berminyak",
    explanation:
      "Kertas HVS kering yang tidak terkontaminasi makanan atau pelapis laminasi plastik dapat didaur ulang menjadi kertas daur ulang atau karton.",
    iconKey: "box",
  },

  // B3 (BAHAN BERBAHAYA & BERACUN)
  {
    id: "b3-battery",
    name: "Baterai Alkaline AAA Bekas Jam & Remote",
    category: "b3",
    materialNote: "Mengandung elektrolit alkali, seng, & mangan dioksida",
    explanation:
      "Baterai bekas masuk kategori B3 rumah tangga karena korosi selongsongnya dapat membocorkan logam berat dan elektrolit basa ke tanah serta air tanah.",
    iconKey: "battery",
  },
  {
    id: "b3-medicine",
    name: "Obat Tablet & Sirup Kedaluwarsa",
    category: "b3",
    materialNote: "Senyawa farmasi aktif berbahaya bagi biota air",
    explanation:
      "Obat kedaluwarsa adalah limbah B3 medis/rumah tangga. Membuangnya ke kloset atau tanah mencemari ekosistem perairan dan memicu resistensi antibiotik.",
    iconKey: "pill",
  },
  {
    id: "b3-aerosol",
    name: "Kaleng Aerosol Pengharum Ruangan / Obat Nyamuk",
    category: "b3",
    materialNote: "Tabung bertekanan + propelan mudah meledak",
    explanation:
      "Meskipun berbahan logam, kaleng aerosol bekas tergolong B3 karena masih menyimpan gas propelan bertekanan dan residu pestisida/kimia yang rawan meledak saat dipres.",
    iconKey: "spray",
  },
  {
    id: "b3-paint",
    name: "Kaleng Cat Akrilik/Minyak & Sisa Thinner",
    category: "b3",
    materialNote: "Pelarut organik volatil (VOC) & logam pigmen",
    explanation:
      "Pelarut kimia pada cat dan thinner mudah terbakar serta beracun bagi organisme akuatik sehingga harus ditangani melalui pengumpul limbah B3 khusus.",
    iconKey: "spray",
  },
  {
    id: "b3-insecticide",
    name: "Botol Bekas Cairan Pembersih Lantai Keras / Pemutih",
    category: "b3",
    materialNote: "Natrium hipoklorit / asam korosif kuat",
    explanation:
      "Wadah pembersih kimia keras atau pestisida mengandung residu bahan korosif/toksik sehingga tidak boleh dicampur ke tempat sampah daur ulang biasa.",
    iconKey: "pill",
  },
  {
    id: "b3-thermometer",
    name: "Termometer Air Raksa (Merkuri) Pecah",
    category: "b3",
    materialNote: "Logam cair merkuri (Hg) neurotoksik",
    explanation:
      "Merkuri adalah racun saraf persisten yang menguap pada suhu ruang dan terakumulasi dalam rantai makanan; wajib diamankan dalam wadah tertutup berlabel B3.",
    iconKey: "pill",
  },

  // E-WASTE (LIMBAH ELEKTRONIK)
  {
    id: "ew-cable",
    name: "Kabel Charger USB & Adaptor Rusak",
    category: "ewaste",
    materialNote: "Konduktor tembaga, PVC, dan komponen solder timah",
    explanation:
      "Kabel dan adaptor elektronik masuk E-Waste. Komponen elektroniknya harus diproses di fasilitas daur ulang elektronik agar tembaga dapat dipulihkan tanpa membakar selubung PVC.",
    iconKey: "cable",
  },
  {
    id: "ew-phone",
    name: "Ponsel Lama Mati Total",
    category: "ewaste",
    materialNote: "Papan sirkuit PCB, emas mikro, & baterai lithium",
    explanation:
      "Ponsel bekas adalah E-Waste bernilai tinggi sekaligus berisiko: ia mengandung logam berharga (emas, tembaga, kobalt) namun baterainya mudah terbakar jika tertimbun di TPA.",
    iconKey: "phone",
  },
  {
    id: "ew-led",
    name: "Lampu LED & Lampu Hemat Energi (CFL) Mati",
    category: "ewaste",
    materialNote: "Driver elektronik, semikonduktor, & uap merkuri (CFL)",
    explanation:
      "Lampu elektronik tergolong E-Waste (sebagian mengandung uap merkuri pada tipe CFL dan papan driver elektronik pada LED) sehingga dilarang dibuang ke tong kaca biasa.",
    iconKey: "bulb",
  },
  {
    id: "ew-powerbank",
    name: "Powerbank Kembung (Sel Lithium-Ion)",
    category: "ewaste",
    materialNote: "Sel energi lithium berisiko thermal runaway",
    explanation:
      "Powerbank rusak adalah E-Waste berisiko kebakaran tinggi di truk sampah maupun TPA karena sel lithium yang tertekan dapat mengalami korsleting dan menyala.",
    iconKey: "phone",
  },
  {
    id: "ew-ram",
    name: "Motherboard & Keping RAM Komputer Bekas",
    category: "ewaste",
    materialNote: "Fiberglass epoksi, timbal solder, & logam mulia",
    explanation:
      "Papan sirkuit terpadu (PCB) adalah E-Waste yang mengandung timbal/brominated flame retardant sekaligus logam mulia yang hanya boleh diekstrak secara aman oleh pendaur ulang berizin.",
    iconKey: "chip",
  },
  {
    id: "ew-earphone",
    name: "Earphone Kabel & TWS Rusak",
    category: "ewaste",
    materialNote: "Magnet neodymium, baterai mikro, & kabel tembaga",
    explanation:
      "Perangkat audio personal mengandung baterai kecil, magnet, dan sirkuit mikro sehingga termasuk E-Waste yang perlu dikumpulkan di dropbox elektronik.",
    iconKey: "cable",
  },

  // RESIDU
  {
    id: "res-pizza",
    name: "Kotak Pizza Berminyak & Bernoda Keju",
    category: "residu",
    materialNote: "Serat selulosa terkontaminasi lipid (lemak)",
    explanation:
      "Kotak pizza yang berminyak masuk kategori Residu karena minyak tidak dapat dipisahkan dari serat kertas dalam bak bubur kertas (pulping), sehingga merusak satu batch kertas daur ulang.",
    iconKey: "pizza",
  },
  {
    id: "res-sachet",
    name: "Kemasan Sachet Kopi & Deterjen Multilayer",
    category: "residu",
    materialNote: "Laminasi komposit PET + Aluminium Foil + PE",
    explanation:
      "Sachet terbuat dari beberapa lapisan plastik dan logam foil yang direkatkan permanen sehingga sangat sulit dipisahkan dalam daur ulang mekanis konvensional dan masuk kategori Residu.",
    iconKey: "sachet",
  },
  {
    id: "res-diaper",
    name: "Popok Bayi & Pembalut Sekali Pakai",
    category: "residu",
    materialNote: "Polimer penyerap super (SAP) + kontaminasi biologis",
    explanation:
      "Popok sekali pakai mengandung hidrogel sintetis dan limbah biologis manusia sehingga tidak bisa dikomposkan maupun didaur ulang secara mekanis; masuk ke Residu.",
    iconKey: "diaper",
  },
  {
    id: "res-tissue",
    name: "Tisu Bekas Pakai & Serbet Kertas Kotor",
    category: "residu",
    materialNote: "Serat kertas sangat pendek + kontaminasi higienis",
    explanation:
      "Serat selulosa tisu sudah sangat pendek akibat proses pemutihan dan penggunaan, serta sering terkontaminasi minyak/kotoran sehingga tidak layak didaur ulang lagi.",
    iconKey: "tissue",
  },
  {
    id: "res-receipt",
    name: "Struk Belanja Kertas Termal",
    category: "residu",
    materialNote: "Kertas berlapis pelapis kimia BPA/BPS sensitif panas",
    explanation:
      "Struk kasir menggunakan kertas termal berlapis bahan kimia Bisphenol (BPA/BPS) yang mencemari bubur kertas jika dicampur dengan daur ulang kertas HVS.",
    iconKey: "receipt",
  },
  {
    id: "res-papercup",
    name: "Gelas Kertas Kopi Berlapis Plastik/Lilin (PE)",
    category: "residu",
    materialNote: "Kertas berikatan dengan lapisan polietilena anti-bocor",
    explanation:
      "Meski tampak seperti kertas, bagian dalam gelas kopi sekali pakai dilapisi film plastik Polietilena (PE) yang menyatu erat sehingga ditolak oleh fasilitas daur ulang kertas umum.",
    iconKey: "cup",
  },
  {
    id: "res-noodle",
    name: "Bungkus Mi Instan & Snack Berfoil Minyak",
    category: "residu",
    materialNote: "Plastik multilayer tipis (OPP/CPP metalized)",
    explanation:
      "Kemasan snack berfoil dan berminyak memiliki nilai daur ulang sangat rendah akibat lapisan metalized dan kontaminasi bumbu, sehingga masuk Residu (atau bahan bakar alternatif RDF).",
    iconKey: "sachet",
  },
];
