export const cvNavigation = [
  { key: "home", label: "Home", to: "/" },
  { key: "profil", label: "Profil", to: "/profil" },
  { key: "informasi", label: "Informasi Pribadi", to: "/informasi-pribadi" },
  { key: "pendidikan", label: "Pendidikan", to: "/pendidikan" },
  { key: "organisasi", label: "Organisasi", to: "/organisasi" },
  { key: "kemampuan", label: "Kemampuan", to: "/kemampuan" },
  { key: "pengalaman", label: "Pengalaman Kerja", to: "/pengalaman-kerja" },
  { key: "sertifikat", label: "Sertifikat", to: "/sertifikat" },
] as const;

export type CvPageKey = (typeof cvNavigation)[number]["key"];

export const cv = {
  name: "Farhan Hanafi",
  location: "Cipari, Cilacap, Jawa Tengah",
  phone: "088215660319",
  email: "farhanhanafi656@gmail.com",
  profile:
    "Saya merupakan pribadi yang disiplin, bertanggung jawab, dan memiliki semangat kerja tinggi. Memiliki pengalaman kerja di bidang operasional store dan operator produksi pada perusahaan manufaktur. Terbiasa bekerja dengan target, mengikuti SOP perusahaan, mampu bekerja secara individu maupun tim, serta cepat beradaptasi dengan lingkungan kerja baru.",
  personalInformation: [
    { label: "Tempat, Tanggal Lahir", value: "Cilacap, 16 Juni 2007" },
    { label: "Jenis Kelamin", value: "Laki-laki" },
    { label: "Agama", value: "Islam" },
    { label: "Kewarganegaraan", value: "Warga Negara Indonesia (WNI)" },
    { label: "Status Perkawinan", value: "Belum Kawin" },
  ],
  education: {
    school: "SMK Fatahillah Cipari",
    graduated: "Lulus tahun 2025",
    major: "Kompetensi keahlian: Teknik Komputer dan Jaringan",
    descriptions: [
      "Mempelajari kompetensi keahlian di bidang instalasi, konfigurasi, perawatan, dan troubleshooting perangkat keras komputer, jaringan komputer, serta sistem operasi secara mendalam untuk menunjang kebutuhan teknologi informasi modern.",
      "Menguasai pemahaman komprehensif mengenai konfigurasi jaringan LAN/WAN, manajemen server, keamanan jaringan dasar, pengalamatan IP, routing, switching, serta implementasi layanan jaringan berbasis client-server.",
      "Dibekali dengan kemampuan analisis sistem, kedisiplinan kerja tinggi, penerapan standar Keselamatan dan Kesehatan Kerja (K3), serta kemampuan bekerja secara individu maupun tim dalam lingkungan teknis dan profesional.",
      "Terlatih melakukan troubleshooting hardware, software, dan jaringan komputer secara cepat, sistematis, dan akurat untuk memastikan stabilitas serta efisiensi operasional sistem teknologi informasi.",
    ],
  },
  organizations: [
    {
      name: "OSIS - SMK Fatahillah Cipari",
      position: "Seksi Media",
      period: "2023 - 2024",
      descriptions: [
        "Bertanggung jawab dalam pengelolaan media informasi dan dokumentasi kegiatan sekolah.",
        "Membantu pembuatan desain publikasi digital seperti poster, banner, dan media promosi acara sekolah.",
        "Berpartisipasi dalam pengembangan komunikasi informasi organisasi melalui media sosial dan platform digital sekolah.",
        "Bekerja sama dengan anggota OSIS lainnya dalam menyukseskan berbagai kegiatan sekolah dan organisasi.",
      ],
    },
    {
      name: "Pramuka - SMK Fatahillah Cipari",
      position: "Anggota",
      period: "2022 - 2023",
      descriptions: [
        "Aktif mengikuti kegiatan kepramukaan, pelatihan kedisiplinan, dan pengembangan karakter.",
        "Melatih kemampuan kerja sama tim, kepemimpinan, tanggung jawab, dan komunikasi organisasi.",
        "Berpartisipasi dalam kegiatan sosial, perkemahan, dan program pembinaan anggota Pramuka di lingkungan sekolah.",
      ],
    },
  ],
  skills: {
    hard: [
      "Operasional & Pengoperasian mesin produksi",
      "Pengelolaan gudang, store, & inventarisasi",
      "Proses packaging, finishing, & labeling produk",
      "Pemahaman regulasi SOP & Keselamatan kerja (K3)",
      "Pengelolaan bahan masakan sesuai resep.",
    ],
    soft: [
      "Kemampuan efektif & koordinasi lapangan",
      "Kolaborasi & kerja sama tim (Teamwork)",
      "Kedisiplinan tinggi & manajemen waktu",
      "Adaptasi cepat di lingkungan dinamis",
      "Tanggung jawab & ketelitian tinggi",
    ],
  },
  experience: [
    {
      title: "Pramuniaga",
      company: "Plaza Ono Sidareja",
      period: "Februari - Sekarang",
      sector: "Ritel",
      descriptions: [
        "Melayani pelanggan secara ramah, komunikatif, dan profesional dalam proses penjualan maupun pemberian informasi produk di area toko.",
        "Menata dan memastikan display produk tetap rapi, menarik, serta sesuai dengan standar operasional toko guna meningkatkan kenyamanan pelanggan saat berbelanja.",
        "Melakukan pengecekan stok barang, pengisian ulang produk display, serta membantu proses stock opname secara berkala untuk menjaga ketersediaan barang.",
        "Membantu proses transaksi penjualan, pengemasan barang, dan pelayanan pelanggan dengan ketelitian serta kecepatan kerja yang baik.",
        "Menjaga kebersihan dan kerapihan area kerja guna menciptakan lingkungan toko yang nyaman dan kondusif.",
      ],
    },
    {
      title: "Asisten Koki",
      company: "Bakmi Laras (Chinese Food)",
      period: "November 2025 - Januari 2026",
      sector: "Food & Beverage",
      descriptions: [
        "Membantu proses persiapan bahan makanan (food preparation) seperti memotong, membersihkan, dan menyiapkan bahan masakan sesuai standar dapur restoran.",
        "Membantu koki utama dalam proses memasak menu Chinese Food dengan menjaga kualitas rasa, kebersihan, dan konsistensi penyajian makanan.",
        "Menjaga kebersihan area dapur, peralatan masak, serta memastikan standar higienitas dan sanitasi dapur tetap terjaga sesuai prosedur operasional.",
        "Melakukan pengecekan stok bahan baku serta membantu proses penyimpanan bahan makanan agar tetap dalam kondisi baik dan layak digunakan.",
        "Membantu proses plating dan penyajian makanan dengan ketelitian tinggi untuk menjaga kualitas visual dan kepuasan pelanggan.",
      ],
    },
    {
      title: "Operator Produksi Eva",
      company: "PT Porto Indonesia Sejahtera",
      period: "September - November 2025",
      sector: "Manufaktur",
      descriptions: [
        "Mengoperasikan mesin produksi material EVA sesuai prosedur operasional standar (SOP) untuk memastikan proses produksi berjalan lancar dan efisien.",
        "Melakukan pengecekan kualitas hasil produksi secara berkala guna menjaga standar mutu produk dan meminimalkan tingkat cacat produksi.",
        "Membantu proses pemotongan, pencetakan, finishing, serta pengemasan produk dengan ketelitian dan ketepatan kerja yang tinggi.",
        "Menjaga kebersihan area produksi serta menerapkan budaya Keselamatan dan Kesehatan Kerja (K3) selama proses operasional berlangsung.",
        "Berkoordinasi dengan supervisor dan tim produksi dalam menjaga target output harian serta menangani kendala teknis di lapangan.",
        "Terbiasa bekerja dalam sistem target, lingkungan kerja cepat, dan tekanan operasional produksi yang dinamis.",
      ],
    },
    {
      title: "Helper Produksi Internship",
      company: "PT Yuju Indonesia",
      period: "Juni - Desember 2023",
      sector: "Manufaktur",
      descriptions: [
        "Membantu proses operasional produksi sesuai dengan arahan supervisor dan standar operasional perusahaan.",
        "Menyiapkan bahan produksi, membantu proses assembling, serta memastikan kelancaran alur kerja di area produksi.",
        "Melakukan pengecekan sederhana terhadap kualitas produk untuk memastikan hasil produksi sesuai standar perusahaan.",
        "Membantu proses packing, penyortiran, dan penataan produk jadi sebelum didistribusikan ke bagian gudang atau pengiriman.",
        "Menjaga kebersihan dan kerapihan area kerja serta menerapkan prosedur Keselamatan dan Kesehatan Kerja (K3) selama aktivitas produksi berlangsung.",
        "Bekerja sama dengan tim produksi dalam menjaga efektivitas dan efisiensi proses produksi harian.",
      ],
    },
    {
      title: "Freelancer — Fullstack Web Developer",
      company: "",
      period: "Juni 2024 – Sekarang",
      sector: "Jasa",
      descriptions: [
        "Mengembangkan website frontend dan backend sesuai kebutuhan client menggunakan teknologi web modern seperti HTML, CSS, JavaScript, PHP, dan framework pendukung lainnya.",
        "Membuat tampilan website yang responsif, modern, dan user-friendly dengan memperhatikan aspek UI/UX serta performa website.",
        "Mengelola database, autentikasi pengguna, integrasi API, serta fitur dinamis untuk mendukung kebutuhan sistem berbasis web.",
        "Melakukan maintenance, debugging, troubleshooting, dan optimasi website guna memastikan sistem berjalan stabil dan efisien.",
        "Berkomunikasi secara aktif dengan client dalam proses analisis kebutuhan, revisi project, hingga deployment website.",
        "Terbiasa bekerja secara mandiri maupun berbasis target dalam menyelesaikan project website company profile, landing page, portfolio, hingga sistem berbasis CRUD.",
      ],
    },
  ],
  certificates: [
    "Sertifikat Kompetensi Keahlian Teknik Komputer dan Jaringan (TKJ) | SMK Fatahillah Cipari",
    "Sertifikat Juara 3 Lomba Cybersecurity Tingkat Kabupaten Cilacap Tahun 2025 | Bidang: Keamanan Siber / Teknologi Informasi",
    "Sertifikat Praktik Kerja Lapangan (PKL) Selama 6 Bulan di PT Yuju Indonesia | Bidang: Manufaktur / Operasional Produksi",
  ],
} as const;

export const cvEditorial = {
  homeEyebrow: "Curriculum Vitae / Digital & Operasional",
  homeSummary:
    "Berbekal dasar Teknik Komputer dan Jaringan, pengalaman operasional, serta pengalaman mengembangkan website, saya terbiasa belajar cepat, bekerja teliti, dan menyelesaikan kebutuhan secara terstruktur.",
  homeFocusAreas: ["Pengembangan Web", "UI/UX", "Operasional"],
  approachLabel: "Cara saya bekerja",
  approachTitle: "Adaptif di lapangan. Teliti dalam proses.",
  approachDescription:
    "Pengalaman di ritel, layanan makanan, dan manufaktur membentuk cara kerja yang responsif dan mengutamakan kualitas. Latar Teknik Komputer dan Jaringan melengkapi pengalaman lapangan dengan dasar teknis serta pengalaman mengembangkan website.",
  highlights: [
    {
      title: "Layanan & ritel",
      description:
        "Melayani pelanggan, membantu transaksi, serta menjaga kerapian dan ketersediaan produk.",
    },
    {
      title: "Operasional",
      description:
        "Mendukung proses produksi, pengemasan, pengecekan mutu, serta penerapan SOP dan K3.",
    },
    {
      title: "Teknologi & web",
      description:
        "Berbekal pendidikan TKJ dan pengalaman mengembangkan website sesuai kebutuhan klien.",
    },
  ],
  pageIntros: {
    profil:
      "Pengenalan singkat tentang sikap kerja, pengalaman, dan kontribusi yang siap diberikan di lingkungan profesional.",
    informasi:
      "Rangkuman data pribadi dan cara menghubungi Farhan untuk keperluan rekrutmen.",
    pendidikan:
      "Latar Teknik Komputer dan Jaringan yang menjadi fondasi kemampuan teknis serta pemecahan masalah.",
    organisasi:
      "Kegiatan organisasi yang memperkuat disiplin, komunikasi, kolaborasi, dan tanggung jawab.",
    kemampuan:
      "Keterampilan praktis dan sikap kerja untuk mendukung pekerjaan operasional maupun teknis.",
    pengalaman:
      "Pengalaman lintas sektor—ritel, layanan makanan, manufaktur, dan jasa pengembangan web—dengan fokus pada proses, kualitas, dan pelayanan.",
    sertifikat:
      "Dokumen kompetensi yang mencerminkan pembelajaran di bidang jaringan komputer, keamanan siber, dan praktik industri.",
  },
} as const;

export const pageSeo = {
  home: {
    title: "Farhan Hanafi | Personal Curriculum Vitae",
    description: "Curriculum Vitae Farhan Hanafi, Cipari, Cilacap, Jawa Tengah.",
  },
  profil: {
    title: "Profil Singkat | Farhan Hanafi",
    description: "Profil singkat dan ringkasan profesional Farhan Hanafi.",
  },
  informasi: {
    title: "Informasi Pribadi | Farhan Hanafi",
    description: "Informasi pribadi Farhan Hanafi dalam Curriculum Vitae.",
  },
  pendidikan: {
    title: "Riwayat Pendidikan | Farhan Hanafi",
    description: "Riwayat pendidikan dan kompetensi Teknik Komputer dan Jaringan Farhan Hanafi.",
  },
  organisasi: {
    title: "Pengalaman Organisasi | Farhan Hanafi",
    description: "Pengalaman organisasi OSIS dan Pramuka Farhan Hanafi.",
  },
  kemampuan: {
    title: "Kemampuan | Farhan Hanafi",
    description: "Hard skill dan soft skill Farhan Hanafi.",
  },
  pengalaman: {
    title: "Pengalaman Kerja | Farhan Hanafi",
    description: "Riwayat pengalaman kerja Farhan Hanafi di sektor ritel, F&B, manufaktur, dan jasa.",
  },
  sertifikat: {
    title: "Sertifikat | Farhan Hanafi",
    description: "Daftar sertifikat kompetensi, cybersecurity, dan praktik kerja lapangan Farhan Hanafi.",
  },
} satisfies Record<CvPageKey, { title: string; description: string }>;