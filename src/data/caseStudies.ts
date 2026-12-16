import type { CaseStudy } from "../types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "tpa-methane",
    indexLabel: "Studi Kasus 01",
    title: "Krisis Overload TPA Perkotaan & Emisi Gas Metana",
    locationContext: "Konteks TPA Regional Perkotaan Indonesia · Infrastruktur Kota",
    roleTitle: "Perancang Kebijakan Pengelolaan Sampah Daerah",
    sdgTags: [
      { code: "SDG 11", label: "Kota & Permukiman Berkelanjutan (Target 11.6)" },
      { code: "SDG 13", label: "Penanganan Perubahan Iklim (Target 13.2)" },
    ],
    imagePath: "/src/assets/images/case_tpa_methane_1797382481935.jpg",
    imageAlt:
      "Fasilitas pengelolaan tempat pemrosesan akhir dengan pipa penangkap gas metana dan lereng bervegetasi",
    keyFacts: [
      { value: "56%", label: "Komposisi sampah organik di kota Indonesia" },
      { value: "28–34x", label: "Daya pemanasan global CH4 dibanding CO2 (100 th)" },
      { value: ">90%", label: "Kapasitas zona aktif beberapa TPA regional terisi" },
    ],
    problemSummary:
      "Setiap hari, ribuan ton sampah tercampur dari rumah tangga dan pasar diangkut langsung ke Tempat Pemrosesan Akhir (TPA) tanpa pemilahan dari sumber. Ketika sampah organik tertimbun tanpa oksigen (anaerob), bakteri metanogenik menghasilkan gas metana (CH4) yang mudah meledak dan memicu pemanasan global, sementara air lindi berisiko mencemari sungai sekitar.",
    dilemma:
      "Anggaran APBD terbatas dan warga menolak perluasan TPA di wilayah mereka. Sebagai perancang kebijakan kota, strategi apa yang paling efektif untuk menurunkan volume ke TPA sekaligus menekan emisi gas rumah kaca?",
    options: [
      {
        id: "tpa-opt-1",
        title: "Wajib Pemilahan Sumber + Pusat Biokonversi Maggot BSF & Kompos Kecamatan",
        roleAction: "Desentralisasi pengolahan organik di hulu",
        summary:
          "Mewajibkan pemilahan organik di pasar dan perumahan, lalu mengolahnya di TPS3R tingkat kecamatan menggunakan biokonversi larva Black Soldier Fly (BSF) dan komposter aerob sebelum truk menuju TPA.",
        impacts: {
          environmental: 92,
          economic: 74,
          social: 81,
        },
        pros: [
          "Memotong hingga 50% timbulan sampah sebelum masuk TPA sehingga memperpanjang umur TPA.",
          "Menghilangkan pembentukan gas metana anaerob sekaligus menghasilkan pakan ternak protein tinggi dari BSF.",
        ],
        tradeOffs: [
          "Memerlukan edukasi warga dan konsistensi penegakan jadwal angkut terpilah selama 6–12 bulan pertama.",
          "Operasional TPS3R butuh manajer terlatih agar tidak menimbulkan bau.",
        ],
        analysisSummary:
          "Pendekatan hulu ini paling selaras dengan prinsip Ekonomi Sirkular dan target SDG 11.6 serta SDG 13 karena mencegah terbentuknya gas metana sejak awal.",
      },
      {
        id: "tpa-opt-2",
        title: "Pembangunan PLTSa (Pembangkit Listrik Tenaga Sampah / Insinerator Skala Besar)",
        roleAction: "Teknologi pengolahan termal terpusat di hilir",
        summary:
          "Membangun fasilitas pembakaran sampah suhu tinggi di TPA untuk membangkitkan listrik dan mereduksi volume timbunan secara cepat.",
        impacts: {
          environmental: 54,
          economic: 42,
          social: 58,
        },
        pros: [
          "Mereduksi volume fisik sampah hingga 85–90% tanpa menuntut perubahan perilaku pemilahan warga secara instan.",
          "Menghasilkan pasokan listrik tambahan ke jaringan kota.",
        ],
        tradeOffs: [
          "Biaya investasi dan tipping fee sangat mahal bagi APBD.",
          "Sampah Indonesia berkadar air tinggi (>55% organik basah), sehingga pembakaran tidak efisien dan berisiko melepaskan emisi dioksin jika kontrol suhu tidak ketat.",
        ],
        analysisSummary:
          "Solusi berteknologi tinggi yang cepat mereduksi volume, tetapi berisiko secara finansial dan ekologis bila sampah organik basah belum dipilah dari plastik.",
      },
      {
        id: "tpa-opt-3",
        title: "Pemasangan Pipa Penangkap Gas Metana (Landfill Gas Capture) + Sanitary Landfill",
        roleAction: "Rekayasa mitigasi gas di zona TPA eksisting",
        summary:
          "Memasang jaringan pipa vertikal pada gunungan sampah lama untuk menyedot gas metana dan membakarnya (flaring) atau memanfaatkannya menjadi energi listrik skala kawasan.",
        impacts: {
          environmental: 68,
          economic: 65,
          social: 62,
        },
        pros: [
          "Menangani emisi metana dari timbunan sampah historis dan mencegah ledakan gas di TPA.",
          "Relatif lebih murah dibanding membangun pembangkit insinerasi baru.",
        ],
        tradeOffs: [
          "Tidak mengurangi laju sampah baru yang terus datang setiap hari (TPA tetap akan penuh).",
          "Efisiensi penangkapan gas pada TPA terbuka lama umumnya hanya berkisar 40–60%.",
        ],
        analysisSummary:
          "Sangat efektif sebagai langkah mitigasi darurat pada TPA yang sudah menumpuk, namun harus dipasangkan dengan pengurangan sampah dari sumber.",
      },
    ],
    samplePromptHint:
      "Contoh: Saya mengusulkan insentif pengurangan retribusi kebersihan bagi RW yang berhasil mengolah 100% sampah organiknya di bank kompos lokal, dibantu aplikasi pelacakan volume oleh karang taruna.",
  },
  {
    id: "sachet-microplastic",
    indexLabel: "Studi Kasus 02",
    title: "Sampah Kemasan Sachet & Mikroplastik di Perairan",
    locationContext: "Estuari Sungai & Pesisir Nusantara · Ekosistem Akuatik",
    roleTitle: "Koordinator Koalisi Pemuda & Pengawas Kebijakan EPR",
    sdgTags: [
      { code: "SDG 14", label: "Ekosistem Lautan (Target 14.1)" },
      { code: "SDG 12", label: "Konsumsi & Produksi Bertanggung Jawab (Target 12.5)" },
    ],
    imagePath: "/src/assets/images/case_sachet_ocean_1797382481244.jpg",
    imageAlt:
      "Penghalang apung sungai di perairan Indonesia yang menahan sampah kemasan plastik di dekat ekosistem mangrove",
    keyFacts: [
      { value: "<5 mm", label: "Ukuran fragmen mikroplastik hasil fotodegradasi UV" },
      { value: "3+ Lapis", label: "Struktur komposit plastik + foil pada sachet" },
      { value: "Rp 0/kg", label: "Nilai beli rata-rata sachet kotor di pengepul kecil" },
    ],
    problemSummary:
      "Kemasan sekali pakai berukuran kecil (sachet kopi, sampo, bumbu) tersusun atas plastik multilayer (PET/Aluminium Foil/PE) yang tidak laku di lapak rongsokan. Karena tidak bernilai ekonomi untuk dipulung, kemasan ini kerap terbawa drainase menuju sungai dan bermuara di laut, lalu pecah menjadi mikroplastik yang termakan ikan dan mengancam ekosistem mangrove serta pangan manusia.",
    dilemma:
      "Masyarakat berpenghasilan rendah bergantung pada sachet karena harganya terjangkau per transaksi harian, sedangkan produsen enggan mengganti kemasan tanpa regulasi atau insentif. Langkah apa yang harus diprioritaskan?",
    options: [
      {
        id: "sac-opt-1",
        title: "Skema EPR Ketat + Stasiun Isi Ulang (Refill) Komunitas di Warung & Sekolah",
        roleAction: "Intervensi rantai pasok & model bisnis isi ulang",
        summary:
          "Mendorong penerapan Extended Producer Responsibility (EPR) agar produsen mendanai jaringan kios refill mikro di warung tradisional dengan harga per takaran setara sachet, tanpa kemasan sekali pakai.",
        impacts: {
          environmental: 90,
          economic: 78,
          social: 85,
        },
        pros: [
          "Menjaga keterjangkauan harga harian bagi warga sekaligus menghapus timbulan sachet multilayer dari hulu.",
          "Mengubah tanggung jawab biaya limbah dari pemda ke produsen kemasan (polluter pays principle).",
        ],
        tradeOffs: [
          "Membutuhkan standar higienitas dispenser refill yang diaudit rutin.",
          "Perlu perubahan kebiasaan konsumen untuk membawa wadah kecil sendiri.",
        ],
        analysisSummary:
          "Strategi transformatif SDG 12 & 14: tidak sekadar membersihkan sungai, tetapi mendesain ulang sistem distribusi agar sachet tidak lagi diproduksi massal.",
      },
      {
        id: "sac-opt-2",
        title: "Pemasangan Trash Boom Sungai + Konversi Sachet Menjadi RDF Industri Semen",
        roleAction: "Penangkapan di perairan & pemanfaatan energi alternatif",
        summary:
          "Memasang jaring penghalang (trash boom) di muara sungai untuk menangkap kemasan hanyut, lalu mencacah dan mengeringkan sachet menjadi Refuse-Derived Fuel (RDF) pengganti batu bara di tanur semen.",
        impacts: {
          environmental: 64,
          economic: 72,
          social: 68,
        },
        pros: [
          "Segera menahan kebocoran plastik sebelum masuk ke laut lepas.",
          "Memberi nilai ekonomi baru bagi kemasan multilayer yang sulit didaur ulang secara mekanis.",
        ],
        tradeOffs: [
          "Hanya bersifat kuratif di hilir; fragmen mikroplastik berukuran kecil tetap lolos melewati jaring.",
          "Pembakaran RDF tetap menghasilkan emisi karbon fosil dan butuh penyaringan gas buang ketat.",
        ],
        analysisSummary:
          "Solusi transisi yang pragmatis untuk menyelamatkan laut jangka pendek, namun belum menghentikan ketergantungan pada plastik multilayer.",
      },
      {
        id: "sac-opt-3",
        title: "Pelarangan Total Sachet Seketika Tanpa Infrastruktur Pengganti",
        roleAction: "Regulasi pelarangan keras sepihak",
        summary:
          "Melarang peredaran seluruh produk kemasan sachet dalam 3 bulan tanpa menyiapkan opsi isi ulang atau subsidi transisi kemasan.",
        impacts: {
          environmental: 72,
          economic: 38,
          social: 34,
        },
        pros: [
          "Mengirim sinyal regulasi yang tegas kepada industri barang konsumsi.",
        ],
        tradeOffs: [
          "Menimbulkan resistensi sosial tinggi karena keluarga berpenghasilan harian terpaksa membeli kemasan botol besar yang mahal di awal.",
          "Berisiko memicu peralihan ke kemasan plastik tipis ilegal yang sama berbahayanya.",
        ],
        analysisSummary:
          "Kebijakan lingkungan yang mengabaikan keadilan sosial dan ekonomi sering gagal di lapangan. Transisi adil (just transition) wajib menyertakan alternatif terjangkau.",
      },
    ],
    samplePromptHint:
      "Contoh: Membentuk program 'Warung Refill Sekolah & Sekitar' bekerja sama dengan bank sampah untuk menukar sachet bersih menjadi poin isi ulang deterjen dan sabun cair.",
  },
  {
    id: "school-food-ewaste",
    indexLabel: "Studi Kasus 03",
    title: "Limbah Makanan (Food Waste) & E-Waste di Lingkungan SMA",
    locationContext: "Kantin Sekolah, Asrama & Gaya Hidup Digital Remaja",
    roleTitle: "Ketua OSIS & Koordinator Program Sekolah Adiwiyata",
    sdgTags: [
      { code: "SDG 12", label: "Konsumsi & Produksi Bertanggung Jawab (Target 12.3 & 12.5)" },
    ],
    imagePath: "/src/assets/images/case_school_ewaste_1797382481356.jpg",
    imageAlt:
      "Meja laboratorium STEM SMA berisi papan sirkuit terurai, baterai lithium, dan lampu LED untuk edukasi daur ulang e-waste",
    keyFacts: [
      { value: "23–48 kg", label: "Estimasi food waste per siswa per tahun di sekolah" },
      { value: "100%", label: "Risiko lindi beracun jika E-Waste dibuang ke tong biasa" },
      { value: "40x", label: "Konsentrasi emas di PCB gadget dibanding bijih tambang" },
    ],
    problemSummary:
      "Audit lingkungan di sebuah SMA berkapasitas 1.100 siswa menemukan dua masalah tersembunyi: setiap hari kantin membuang puluhan kilogram nasi dan lauk sisa (food waste) karena porsi seragam tidak habis, sementara ratusan kabel charger rusak, powerbank kembung, earphone, dan baterai bekas menumpuk di laci siswa atau dibuang langsung ke tempat sampah umum.",
    dilemma:
      "Sebagai Ketua OSIS dengan dana kegiatan terbatas, bagaimana merancang sistem sekolah yang mampu menekan sisa makanan sekaligus mengamankan limbah elektronik remaja secara aman dan berkelanjutan?",
    options: [
      {
        id: "sch-opt-1",
        title: "Sistem Kantin 'Ambil Secukupnya' + Dropbox E-Waste Berinsentif Mitra Resmi",
        roleAction: "Rekayasa perilaku di kantin & kemitraan pendaur ulang berizin",
        summary:
          "Menerapkan pilihan porsi setengah/penuh di kantin, mengolah sisa organik menjadi kompos kebun biologi, serta memasang kotak dropbox E-Waste terkunci yang diambil rutin oleh pendaur ulang berizin dengan sistem poin kelas.",
        impacts: {
          environmental: 93,
          economic: 84,
          social: 88,
        },
        pros: [
          "Menekan food waste dari hulu (pencegahan porsi berlebih) sebelum sempat menjadi sampah.",
          "Menjamin baterai lithium dan papan PCB tidak pernah tercampur ke truk sampah umum atau dibongkar sembarangan.",
        ],
        tradeOffs: [
          "Membutuhkan koordinasi dengan pedagang kantin agar fleksibel menyediakan variasi ukuran porsi.",
          "Dropbox E-Waste perlu protokol penyimpanan aman (wadah tahan api untuk baterai kembung).",
        ],
        analysisSummary:
          "Kombinasi pencegahan hulu (Target SDG 12.3) dan manajemen limbah B3/elektronik berizin (Target SDG 12.4–12.5) yang paling realistis dan edukatif untuk lingkungan SMA.",
      },
      {
        id: "sch-opt-2",
        title: "Lokakarya Pembongkaran Gadget Bekas Mandiri di Kelas Prakarya",
        roleAction: "Proyek DIY ekstraksi komponen di sekolah",
        summary:
          "Mengajak siswa membongkar baterai laptop, lampu CFL, dan papan PCB di kelas untuk mengambil komponen tembaga tanpa peralatan keselamatan khusus.",
        impacts: {
          environmental: 45,
          economic: 52,
          social: 60,
        },
        pros: [
          "Menumbuhkan rasa ingin tahu siswa terhadap anatomi perangkat keras elektronik.",
        ],
        tradeOffs: [
          "Sangat berbahaya! Risiko kebocoran sel lithium (kebakaran), paparan debu timbal solder, dan uap merkuri jika lampu/baterai rusak saat dibongkar.",
          "Sisa komponen yang tidak terpakai tetap menjadi limbah B3 tak tertangani.",
        ],
        analysisSummary:
          "Edukasi perbaikan perangkat (repair) aman dilakukan hanya pada komponen pasif bertegangan rendah, namun pembongkaran baterai lithium atau komponen B3 di sekolah sangat berisiko.",
      },
      {
        id: "sch-opt-3",
        title: "Denda Uang Bagi Siswa yang Tidak Menghabiskan Makanan",
        roleAction: "Sanksi finansial di kantin",
        summary:
          "Memberlakukan denda Rp 5.000 bagi setiap siswa yang menyisakan makanan di piring tanpa mengubah variasi porsi kantin.",
        impacts: {
          environmental: 58,
          economic: 62,
          social: 41,
        },
        pros: [
          "Menimbulkan efek jera instan dalam 1–2 minggu pertama.",
        ],
        tradeOffs: [
          "Memicu konflik antara pengawas piket dan siswa, serta membuat siswa menyembunyikan sisa makanan ke tisu/plastik.",
          "Tidak menyelesaikan masalah E-Waste sama sekali.",
        ],
        analysisSummary:
          "Pendekatan hukuman tanpa memperbaiki pilihan porsi dan infrastruktur pemilahan sering kali memindahkan masalah, bukan membangun kesadaran.",
      },
    ],
    samplePromptHint:
      "Contoh: Membuat 'Audit Piring Bersih' per angkatan selama 2 minggu dan program 'Repair Clinic' oleh ekskul Robotik untuk menyelamatkan kabel/perangkat yang masih bisa diperbaiki.",
  },
];
