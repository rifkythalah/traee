import type {
  AdminMetric,
  AdminUserRecord,
  CollectionPoint,
  ManagedItem,
  Transaction,
  WasteCategory,
} from "@/lib/types";

export const wasteCategories: WasteCategory[] = [
  {
    id: "botol-plastik",
    name: "Botol Plastik",
    unit: "kg",
    price: 4500,
    description: "Botol air mineral, gelas plastik, dan kemasan PET bersih.",
  },
  {
    id: "kardus",
    name: "Kardus",
    unit: "kg",
    price: 3200,
    description: "Kardus kering, terlipat rapi, dan tidak tercampur sampah organik.",
  },
  {
    id: "minyak-jelantah",
    name: "Minyak Jelantah",
    unit: "liter",
    price: 6500,
    description: "Minyak bekas rumah tangga yang telah disaring dari sisa makanan.",
  },
  {
    id: "kaleng",
    name: "Kaleng Aluminium",
    unit: "kg",
    price: 8500,
    description: "Kaleng minuman dan kemasan aluminium dalam kondisi bersih.",
  },
];

export const collectionPoints: CollectionPoint[] = [
  {
    id: "cp-admin-1",
    name: "Drop Point Klojen Hijau",
    district: "Klojen",
    address: "Jl. Semeru No. 21, Klojen, Kota Malang",
    hours: "08.00 - 17.00",
    services: ["Setor mandiri", "Plastik", "Minyak jelantah"],
    latitude: -7.981298,
    longitude: 112.630322,
    owner: "admin",
    status: "aktif",
    description:
      "Titik resmi buatan admin untuk warga yang ingin setor langsung ke lokasi.",
    createdBy: "Admin Malang Pusat",
    googleMapsUrl: "https://www.google.com/maps?q=-7.981298,112.630322",
  },
  {
    id: "cp-admin-2",
    name: "Pos Sektor Lowokwaru",
    district: "Lowokwaru",
    address: "Jl. Soekarno Hatta No. 9, Lowokwaru, Kota Malang",
    hours: "09.00 - 16.00",
    services: ["Setor mandiri", "Kardus", "Kaleng"],
    latitude: -7.952734,
    longitude: 112.615084,
    owner: "admin",
    status: "aktif",
    description:
      "Titik admin untuk drop-off warga dan basis armada pickup wilayah utara Malang.",
    createdBy: "Admin Lowokwaru",
    googleMapsUrl: "https://www.google.com/maps?q=-7.952734,112.615084",
  },
  {
    id: "cp-warga-1",
    name: "Titik Jemput Dinoyo RW 03",
    district: "Lowokwaru",
    address: "Jl. MT Haryono Gang 11 RW 03, Dinoyo, Kota Malang",
    hours: "Menunggu konfirmasi admin",
    services: ["Pickup botol plastik", "Pickup kardus"],
    latitude: -7.947991,
    longitude: 112.611109,
    owner: "masyarakat",
    status: "menunggu penjemputan",
    description:
      "Titik dibuat masyarakat untuk dijemput admin karena volume barang sudah terkumpul.",
    createdBy: "Nur Aisyah",
    googleMapsUrl: "https://www.google.com/maps?q=-7.947991,112.611109",
  },
  {
    id: "cp-warga-2",
    name: "Titik Jemput Sawojajar 2",
    district: "Kedungkandang",
    address: "Jl. Danau Toba Blok C2, Sawojajar, Kota Malang",
    hours: "Pickup dijadwalkan 19 Juni 2026",
    services: ["Pickup minyak jelantah", "Pickup kardus"],
    latitude: -8.012648,
    longitude: 112.658355,
    owner: "masyarakat",
    status: "dijadwalkan",
    description:
      "Titik buatan warga untuk request pickup barang bekas oleh admin.",
    createdBy: "Laras Putri",
    googleMapsUrl: "https://www.google.com/maps?q=-8.012648,112.658355",
  },
];

export const transactions: Transaction[] = [
  {
    id: "TRX-240601",
    citizenName: "Nur Aisyah",
    type: "penjemputan",
    locationName: "Dinoyo RW 03",
    schedule: "Senin, 17 Juni 2026 - 10.00",
    status: "dijadwalkan",
    payout: 38500,
    notes: "Botol plastik dan kardus dari titik warga area Dinoyo.",
    items: [
      { categoryId: "botol-plastik", weight: 4.5 },
      { categoryId: "kardus", weight: 5.5 },
    ],
  },
  {
    id: "TRX-240602",
    citizenName: "Dimas Ramadhan",
    type: "setor",
    locationName: "Drop Point Klojen Hijau",
    schedule: "Selasa, 18 Juni 2026 - 13.30",
    status: "selesai",
    payout: 26000,
    notes: "Setor minyak jelantah ke titik admin wilayah Klojen.",
    items: [{ categoryId: "minyak-jelantah", weight: 4 }],
  },
  {
    id: "TRX-240603",
    citizenName: "Laras Putri",
    type: "penjemputan",
    locationName: "Sawojajar 2",
    schedule: "Rabu, 19 Juni 2026 - 09.00",
    status: "menunggu",
    payout: 0,
    notes: "Menunggu konfirmasi armada untuk pengambilan pertama.",
    items: [
      { categoryId: "kardus", weight: 8 },
      { categoryId: "kaleng", weight: 1.5 },
    ],
  },
];

export const adminMetrics: AdminMetric[] = [
  {
    label: "Titik pickup warga",
    value: "12",
    helper: "7 menunggu, 5 sudah dijadwalkan",
  },
  {
    label: "Drop point admin",
    value: "4",
    helper: "2 titik utama dan 2 titik pendukung",
  },
  {
    label: "Transaksi berjalan",
    value: "19",
    helper: "11 pickup, 8 setor mandiri",
  },
  {
    label: "Nilai tukar cair",
    value: "Rp 8,7 jt",
    helper: "Akumulasi pencairan Kota Malang",
  },
];

export const adminUserRecords: AdminUserRecord[] = [
  {
    id: "usr-001",
    username: "nuraisyah",
    email: "nuraisyah@gmail.com",
    locationAddress: "Jl. MT Haryono Gang 11 RW 03, Dinoyo, Kota Malang",
    createdAt: "12 Januari 2026",
    points: 320,
    phone: "0812-1111-2233",
    status: "aktif",
  },
  {
    id: "usr-002",
    username: "larasputri",
    email: "laras.putri@gmail.com",
    locationAddress: "Jl. Danau Toba Blok C2, Sawojajar, Kota Malang",
    createdAt: "28 Januari 2026",
    points: 275,
    phone: "0813-8765-4321",
    status: "aktif",
  },
  {
    id: "usr-003",
    username: "dimasramadhan",
    email: "dimas.ramadhan@mail.com",
    locationAddress: "Jl. Cengger Ayam No. 14, Lowokwaru, Kota Malang",
    createdAt: "04 Februari 2026",
    points: 180,
    phone: "0812-2200-9090",
    status: "baru",
  },
  {
    id: "usr-004",
    username: "salsabila",
    email: "salsabila.mahendra@gmail.com",
    locationAddress: "Jl. Raya Tlogomas No. 8, Lowokwaru, Kota Malang",
    createdAt: "19 Februari 2026",
    points: 145,
    phone: "0812-4545-8899",
    status: "perlu verifikasi",
  },
  {
    id: "usr-005",
    username: "bagassaputra",
    email: "bagas.saputra@gmail.com",
    locationAddress: "Jl. Ikan Piranha Atas No. 2, Blimbing, Kota Malang",
    createdAt: "07 Maret 2026",
    points: 410,
    phone: "0812-1234-6543",
    status: "aktif",
  },
];

export const adminManagedItems: ManagedItem[] = [
  {
    id: "item-001",
    name: "Kardus",
    sellPrice: 10000,
    unit: "kg",
    description: "Kardus bersih, kering, dan tidak tercampur sampah organik.",
    stockStatus: "tersedia",
  },
  {
    id: "item-002",
    name: "Botol Plastik",
    sellPrice: 8000,
    unit: "kg",
    description: "Botol plastik PET bening, sudah dipisahkan dari tutup.",
    stockStatus: "tersedia",
  },
  {
    id: "item-003",
    name: "Minyak Jelantah",
    sellPrice: 12000,
    unit: "liter",
    description: "Minyak bekas rumah tangga yang telah disaring.",
    stockStatus: "terbatas",
  },
  {
    id: "item-004",
    name: "Kaleng Aluminium",
    sellPrice: 15000,
    unit: "kg",
    description: "Kaleng minuman dan aluminium ringan yang sudah dibersihkan.",
    stockStatus: "tersedia",
  },
];

export const environmentalHighlights = [
  {
    title: "Titik hijau dibuat warga",
    description:
      "Masyarakat bisa membuat titik lokasi pickup agar admin menjemput barang langsung ke lokasi.",
  },
  {
    title: "Titik biru dibuat admin",
    description:
      "Admin dapat menambah titik drop-off resmi agar warga punya lokasi setor yang jelas di peta.",
  },
  {
    title: "Transaksi dan CRUD terpisah",
    description:
      "Halaman admin fokus ke kelola titik, harga, dan transaksi; halaman masyarakat fokus ke request pickup dan riwayat.",
  },
];

export const tokopediaHighlights = [
  "UI lebih ringan dan mudah dipahami warga",
  "Akses admin tetap terpisah dari halaman publik masyarakat",
  "Informasi inti ditampilkan langsung sejak landing page",
];

export const workflowSteps = [
  "Masyarakat membuka landing page untuk memahami layanan pengumpulan barang bekas.",
  "Saat barang siap diambil, masyarakat membuat titik lokasi pickup di wilayah Kota Malang.",
  "Admin login lalu memantau titik pickup warga dan mengatur penjemputan.",
  "Admin juga menyediakan titik setor resmi untuk masyarakat yang ingin datang langsung.",
  "Setelah verifikasi barang, nilai tukar dikonversi menjadi uang.",
];

export const citizenGuideSteps = [
  {
    number: "01",
    title: "Buka landing page dan pahami layanan",
    description:
      "Masyarakat membuka RecycleHub untuk melihat penjelasan layanan, jenis barang bekas yang diterima, dan manfaat aplikasi bagi lingkungan sekitar.",
    highlight:
      "Tahap awal ini membantu warga memahami bahwa barang bekas dapat dikumpulkan dan ditukar menjadi nilai ekonomi.",
  },
  {
    number: "02",
    title: "Pilah barang bekas dari rumah",
    description:
      "Pisahkan botol plastik, kardus, minyak jelantah, dan barang bekas lain agar proses penjemputan atau setor mandiri lebih cepat dan tertata.",
    highlight:
      "Barang yang sudah dipilah memudahkan admin menghitung estimasi nilai tukar dan menentukan layanan yang tepat.",
  },
  {
    number: "03",
    title: "Lihat titik lokasi pada peta",
    description:
      "Cek marker pada WebGIS untuk mengetahui titik pickup warga yang aktif dan titik setor resmi admin di wilayah Kota Malang.",
    highlight:
      "Marker hijau menunjukkan titik warga, sedangkan marker biru menunjukkan lokasi resmi dari admin.",
  },
  {
    number: "04",
    title: "Tentukan cara penyaluran barang",
    description:
      "Jika barang ingin dijemput, masyarakat membuat titik pickup. Jika ingin datang langsung, masyarakat dapat menuju drop point admin terdekat.",
    highlight:
      "Alur ini memberi dua pilihan layanan agar sesuai dengan kebutuhan warga di lapangan.",
  },
  {
    number: "05",
    title: "Tunggu verifikasi dan proses transaksi",
    description:
      "Admin memverifikasi lokasi, jadwal, dan jenis barang yang dikumpulkan. Setelah barang diterima, nilai tukar diproses sesuai kategori.",
    highlight:
      "Status penjemputan dan transaksi menjadi lebih mudah dipantau karena semua titik dicatat dalam sistem.",
  },
  {
    number: "06",
    title: "Dapatkan manfaat ekonomi dan lingkungan",
    description:
      "Barang bekas yang sebelumnya tidak terkelola berubah menjadi pemasukan tambahan sekaligus membantu mengurangi timbunan limbah di lingkungan warga.",
    highlight:
      "RecycleHub menutup alur dengan manfaat nyata: lingkungan lebih bersih dan barang bekas punya nilai tambah.",
  },
];

export const websiteHighlights = [
  {
    title: "Menghubungkan warga dan petugas pengumpul",
    description:
      "Website ini mempertemukan masyarakat yang memiliki barang bekas dengan admin pengelola pengumpulan dalam satu alur yang jelas.",
  },
  {
    title: "Berbasis lokasi dan kebutuhan lapangan",
    description:
      "Setiap titik pickup maupun drop point divisualisasikan melalui WebGIS agar proses penjemputan lebih terstruktur.",
  },
  {
    title: "Mendorong ekonomi sirkular di Kota Malang",
    description:
      "Botol plastik, kardus, dan minyak jelantah tidak lagi berakhir sebagai limbah, tetapi dikonversi menjadi nilai ekonomi.",
  },
];

export const problemStatements = [
  "Barang bekas rumah tangga sering tercampur dengan sampah lain karena warga tidak tahu harus disalurkan ke mana.",
  "Proses pengumpulan manual membuat petugas sulit memetakan lokasi penjemputan secara efisien.",
  "Kurangnya informasi lokasi drop point membuat masyarakat enggan memilah dan menukarkan barang bekas.",
];

export const benefitStatements = [
  "Mempermudah warga menemukan layanan pengumpulan barang bekas di Kota Malang.",
  "Membantu admin memantau titik pickup dan titik setor dalam satu peta interaktif.",
  "Mengurangi timbunan limbah sekaligus menambah nilai ekonomi bagi masyarakat.",
];

export const appGoals = [
  "Menyediakan kanal digital pengumpulan barang bekas yang mudah digunakan warga.",
  "Mempercepat koordinasi penjemputan melalui visualisasi lokasi berbasis WebGIS.",
  "Mendorong budaya pemilahan sampah dan ekonomi sirkular di lingkungan perkotaan.",
];

export const faqItems = [
  {
    question: "Apa fungsi utama website ini?",
    answer:
      "Website ini membantu masyarakat Kota Malang menyalurkan barang bekas melalui titik pickup warga maupun titik setor resmi yang dikelola admin.",
  },
  {
    question: "Barang apa saja yang bisa dikumpulkan?",
    answer:
      "Contoh barang yang dapat dikumpulkan antara lain botol plastik, kardus, minyak jelantah, dan beberapa kategori barang bekas lain yang memiliki nilai tukar.",
  },
  {
    question: "Bagaimana cara kerja peta WebGIS?",
    answer:
      "Peta menampilkan titik lokasi di Kota Malang. Marker hijau menunjukkan titik pickup yang dibuat masyarakat, sedangkan marker biru menunjukkan titik drop point milik admin.",
  },
  {
    question: "Bagaimana cara masuk ke halaman admin?",
    answer:
      "Halaman admin diakses langsung melalui URL /admin. Area tersebut dipisahkan dari landing page masyarakat agar tampilan publik tetap fokus pada informasi layanan.",
  },
];

export const footerLinks = [
  "Layanan Pengumpulan Barang Bekas Kota Malang",
  "Email: recyclehub.malang@example.com",
  "WhatsApp: 0812-0000-1234",
  "Jam layanan: Senin - Sabtu, 08.00 - 17.00 WIB",
];

export const malangBoundary: [number, number][] = [
  [-7.942, 112.590],
  [-7.953, 112.610],
  [-7.955, 112.639],
  [-7.973, 112.663],
  [-8.002, 112.675],
  [-8.028, 112.666],
  [-8.050, 112.642],
  [-8.056, 112.612],
  [-8.040, 112.584],
  [-8.008, 112.570],
  [-7.973, 112.571],
  [-7.949, 112.579],
];

export const citizenCollectionPoints = collectionPoints.filter(
  (point) => point.owner === "masyarakat",
);

export const adminCollectionPoints = collectionPoints.filter(
  (point) => point.owner === "admin",
);

export function getCategoryById(categoryId: string) {
  return wasteCategories.find((category) => category.id === categoryId);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
