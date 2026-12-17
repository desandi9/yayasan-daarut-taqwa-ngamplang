export type AppSlugId = 'piindung' | 'gorut';

export type AppPath =
  | '/'
  | '/privacy/piindung'
  | '/privacy/gorut'
  | '/delete-account/piindung'
  | '/delete-account/gorut';

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface ProgramItem {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
}

export interface LegalitasItem {
  label: string;
  value: string;
  tabular?: boolean;
}

export interface AppProduct {
  id: AppSlugId;
  name: string;
  category: string;
  description: string;
  authorizationNote: string;
  privacyPath: '/privacy/piindung' | '/privacy/gorut';
  deleteAccountPath: '/delete-account/piindung' | '/delete-account/gorut';
  responsibilities: string[];
}

export interface PrivacyPolicySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  developerConfirmationNote?: string;
}

export interface PrivacyPolicyDocument {
  appId: AppSlugId;
  appName: string;
  slug: '/privacy/piindung' | '/privacy/gorut';
  deleteAccountSlug: '/delete-account/piindung' | '/delete-account/gorut';
  lastUpdated: string;
  summary: string;
  sections: PrivacyPolicySection[];
}

export interface DeleteAccountDocument {
  appId: AppSlugId;
  appName: string;
  slug: '/delete-account/piindung' | '/delete-account/gorut';
  privacySlug: '/privacy/piindung' | '/privacy/gorut';
  summary: string;
  steps: string[];
  developerConfirmationNote: string;
}

export const SITE_URL = 'https://daaruttaqwa.web.id';

export const FOUNDATION_INFO = {
  name: 'Yayasan Daarut Taqwa Ngamplang',
  shortName: 'Daarut Taqwa Ngamplang',
  heroSubtitle:
    'Membangun kebermanfaatan melalui pendidikan, sosial, kemanusiaan, dan keagamaan.',
  aboutLead:
    'Yayasan Daarut Taqwa Ngamplang adalah lembaga yang bergerak di bidang sosial, kemanusiaan, pendidikan, dan keagamaan. Yayasan ini hadir untuk memberikan kontribusi nyata bagi masyarakat melalui program pembinaan, pelayanan, dan pemberdayaan.',
  aboutSupporting:
    'Berkedudukan di Kabupaten Garut, Jawa Barat, yayasan mengedepankan prinsip amanah, profesionalitas, dan keterbukaan informasi dalam menyelenggarakan pelayanan kepada masyarakat.',
  visi: 'Menjadi yayasan yang amanah, profesional, dan bermanfaat dalam bidang sosial, kemanusiaan, pendidikan, dan keagamaan.',
  misi: [
    'Menyelenggarakan kegiatan sosial yang bermanfaat bagi masyarakat',
    'Mendukung kegiatan pendidikan dan pembinaan',
    'Menguatkan peran keagamaan dalam kehidupan sosial',
    'Mendorong pemberdayaan umat secara berkelanjutan',
    'Mengelola layanan dan program secara amanah dan profesional',
  ],
  address:
    'Kampung Ngamplang, Kel. Cibodas, Kec. Cikajang, Kab. Garut, Jawa Barat 44171',
  phoneDisplay: '081461230523',
  phoneHref: 'tel:+6281461230523',
  email: 'yayasandaaruttaqwangamplang@gmail.com',
  domisili: 'Garut, Jawa Barat',
  aktaNomor: 'Nomor 43',
  aktaTanggal: '08 Desember 2022',
  notaris: 'Heri Hendriyana, S.H., M.H.',
} as const;

export const MEDIA_ASSETS = {
  logo: '/images/logo-yayasan.webp',
  logoPng: '/images/logo-yayasan.png',
  heroCampus: '/images/hero-ilustrasi.webp',
  aboutLearning: '/images/tentang-ilustrasi.webp',
  programsCare: '/images/program-ilustrasi.webp',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Beranda', href: '/#beranda', sectionId: 'beranda' },
  { label: 'Tentang', href: '/#tentang', sectionId: 'tentang' },
  { label: 'Program', href: '/#program', sectionId: 'program' },
  { label: 'Legalitas', href: '/#legalitas', sectionId: 'legalitas' },
  { label: 'Aplikasi', href: '/#aplikasi', sectionId: 'aplikasi' },
  { label: 'Kontak', href: '/#kontak', sectionId: 'kontak' },
];

export const PROGRAMS: ProgramItem[] = [
  {
    index: '01',
    id: 'sosial',
    title: 'Sosial',
    subtitle: 'Bidang Pelayanan Sosial',
    description:
      'Ruang lingkup kegiatan sosial yang diarahkan untuk menghadirkan manfaat, kepedulian, serta penguatan kebersamaan di tengah masyarakat.',
    focusAreas: [
      'Penyelenggaraan kegiatan sosial kemasyarakatan',
      'Penguatan kepedulian dan pemberdayaan warga',
    ],
  },
  {
    index: '02',
    id: 'kemanusiaan',
    title: 'Kemanusiaan',
    subtitle: 'Bidang Kepedulian Kemanusiaan',
    description:
      'Ruang lingkup kegiatan kemanusiaan untuk mendukung solidaritas, pelayanan kepada sesama, dan perhatian bagi masyarakat yang membutuhkan.',
    focusAreas: [
      'Dukungan kegiatan kepedulian kemanusiaan',
      'Pelayanan dan solidaritas sosial bagi sesama',
    ],
  },
  {
    index: '03',
    id: 'pendidikan',
    title: 'Pendidikan',
    subtitle: 'Bidang Pendidikan & Pembinaan',
    description:
      'Ruang lingkup kegiatan pendidikan dan pembinaan guna mendukung pengembangan ilmu pengetahuan, literasi, serta pembentukan akhlak mulia.',
    focusAreas: [
      'Dukungan kegiatan pendidikan dan pembelajaran',
      'Pembinaan karakter dan pengembangan kapasitas',
    ],
  },
  {
    index: '04',
    id: 'keagamaan',
    title: 'Keagamaan',
    subtitle: 'Bidang Penguatan Keagamaan',
    description:
      'Ruang lingkup kegiatan keagamaan untuk menguatkan nilai-nilai keislaman, pembinaan spiritual, dan peran keagamaan dalam kehidupan sosial.',
    focusAreas: [
      'Pembinaan dan penguatan nilai keagamaan',
      'Dukungan aktivitas keislaman di lingkungan masyarakat',
    ],
  },
];

export const LEGALITAS_ITEMS: LegalitasItem[] = [
  { label: 'Nama Yayasan', value: FOUNDATION_INFO.name },
  { label: 'Akta Pendirian', value: FOUNDATION_INFO.aktaNomor, tabular: true },
  { label: 'Tanggal Pendirian', value: FOUNDATION_INFO.aktaTanggal, tabular: true },
  { label: 'Notaris', value: FOUNDATION_INFO.notaris },
  { label: 'Domisili', value: FOUNDATION_INFO.domisili },
];

export const DIGITAL_APPS: AppProduct[] = [
  {
    id: 'piindung',
    name: 'PIINDUNG',
    category: 'Platform Digital',
    description:
      'Platform digital untuk mendukung layanan dan kebutuhan operasional secara lebih efektif.',
    authorizationNote:
      'Dipublikasikan melalui otorisasi resmi Yayasan Daarut Taqwa Ngamplang. Yayasan menyediakan identitas penerbit dan saluran komunikasi resmi, sementara pengelolaan teknis serta operasional sistem dijalankan bersama tim pengembang/pengelola aplikasi sesuai pembagian tanggung jawab yang ditetapkan.',
    privacyPath: '/privacy/piindung',
    deleteAccountPath: '/delete-account/piindung',
    responsibilities: [
      'Otorisasi publikasi organisasi melalui Yayasan Daarut Taqwa Ngamplang',
      'Operasional teknis dan pemeliharaan sistem ditangani tim pengembang/pengelola aplikasi',
      'Tersedia halaman Kebijakan Privasi dan panduan Permintaan Penghapusan Akun resmi',
    ],
  },
  {
    id: 'gorut',
    name: 'GORUT',
    category: 'Aplikasi Digital',
    description:
      'Aplikasi digital untuk mendukung akses layanan dan pengelolaan informasi secara modern.',
    authorizationNote:
      'Dipublikasikan melalui otorisasi resmi Yayasan Daarut Taqwa Ngamplang. Yayasan berperan sebagai lembaga penerbit resmi dan kontak koordinasi kelembagaan, sedangkan pengembangan teknis dan pengelolaan operasional aplikasi dilaksanakan bersama tim pengembang/pengelola terkait.',
    privacyPath: '/privacy/gorut',
    deleteAccountPath: '/delete-account/gorut',
    responsibilities: [
      'Otorisasi publikasi organisasi melalui Yayasan Daarut Taqwa Ngamplang',
      'Pengembangan fitur dan operasional harian ditangani tim pengembang/pengelola aplikasi',
      'Tersedia halaman Kebijakan Privasi dan panduan Permintaan Penghapusan Akun resmi',
    ],
  },
];

function createTransparentPrivacySections(
  appName: string,
  appDescription: string,
  deleteAccountSlug: '/delete-account/piindung' | '/delete-account/gorut'
): PrivacyPolicySection[] {
  return [
    {
      id: 'identitas-penerbit',
      number: '01',
      title: 'Identitas Penerbit & Pembagian Tanggung Jawab',
      paragraphs: [
        `Kebijakan Privasi ini berlaku bagi aplikasi ${appName} (${appDescription}) yang dipublikasikan melalui otorisasi organisasi resmi ${FOUNDATION_INFO.name}.`,
        `${FOUNDATION_INFO.name} berkedudukan di ${FOUNDATION_INFO.address}, didirikan berdasarkan Akta Pendirian ${FOUNDATION_INFO.aktaNomor} tanggal ${FOUNDATION_INFO.aktaTanggal} di hadapan Notaris ${FOUNDATION_INFO.notaris}.`,
        `Pembagian tanggung jawab: ${FOUNDATION_INFO.name} bertindak sebagai lembaga penerbit resmi dan saluran komunikasi kelembagaan, sedangkan pengembangan teknis, pengelolaan server/sistem, serta operasional harian ${appName} dijalankan sesuai otorisasi bersama tim pengembang atau pengelola aplikasi terkait.`,
      ],
    },
    {
      id: 'jenis-data',
      number: '02',
      title: 'Data yang Dikumpulkan & Izin Aplikasi',
      paragraphs: [
        `Aplikasi ${appName} hanya memproses informasi yang diperlukan untuk menjalankan fungsi layanan sebagaimana ditampilkan kepada pengguna di dalam aplikasi serta pada bagian Keamanan Data (Data Safety) di halaman distribusi resmi.`,
        'Dokumen ini tidak mengasumsikan atau mencantumkan jenis data yang belum diverifikasi secara teknis pada versi rilis aplikasi.',
      ],
      developerConfirmationNote: `Perlu Konfirmasi Pengembang ${appName}: Sebelum publikasi penuh ke Google Play Store, tim pengembang wajib mengonfirmasi dan merinci secara persis (1) apakah aplikasi mendukung pendaftaran akun, (2) daftar pasti data pribadi/perangkat yang dikumpulkan (misalnya nama, email, nomor telepon, lokasi, atau log diagnostik), serta (3) izin perangkat yang diminta agar selaras 100% dengan deklarasi Google Play Data Safety.`,
    },
    {
      id: 'penggunaan-data',
      number: '03',
      title: 'Tujuan Penggunaan Informasi',
      paragraphs: [
        `Apabila aplikasi ${appName} memproses informasi yang diberikan pengguna, penggunaan informasi tersebut dibatasi untuk mendukung penyediaan fitur utama aplikasi, penanganan dukungan pengguna, menjaga keamanan layanan, serta memenuhi kewajiban hukum yang berlaku.`,
      ],
      developerConfirmationNote: `Perlu Konfirmasi Pengembang ${appName}: Tim pengembang perlu memastikan seluruh tujuan pemrosesan data khusus fitur (seperti notifikasi, autentikasi, atau analitik) telah dicocokkan dengan perilaku aktual aplikasi.`,
    },
    {
      id: 'pihak-ketiga',
      number: '04',
      title: 'Layanan Pihak Ketiga & SDK',
      paragraphs: [
        `${FOUNDATION_INFO.name} tidak memperjualbelikan data pribadi pengguna kepada pihak mana pun.`,
        `Daftar layanan pihak ketiga, penyedia infrastruktur cloud, atau SDK yang terintegrasi secara teknis di dalam ${appName} hanya ditetapkan berdasarkan konfigurasi aktual dari tim pengembang aplikasi.`,
      ],
      developerConfirmationNote: `Perlu Konfirmasi Pengembang ${appName}: Cantumkan daftar aktual penyedia layanan pihak ketiga atau SDK (apabila digunakan, misalnya penyedia hosting, autentikasi, analitik, atau layanan peta) beserta tautan kebijakan privasi masing-masing pihak ketiga.`,
    },
    {
      id: 'penyimpanan-retensi',
      number: '05',
      title: 'Keamanan, Penyimpanan & Retensi Data',
      paragraphs: [
        `Penerbit bersama tim pengembang ${appName} berkomitmen menjaga kerahasiaan dan keamanan informasi pengguna secara wajar sesuai praktik keamanan sistem informasi yang berlaku.`,
        'Jangka waktu penyimpanan (retensi) serta penghapusan data mengikuti kebutuhan operasional layanan yang sah serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia.',
      ],
      developerConfirmationNote: `Perlu Konfirmasi Pengembang ${appName}: Tim pengembang wajib mengonfirmasi durasi retensi data spesifik, metode enkripsi transmisi/penyimpanan, serta pengecualian penyimpanan data (jika ada kewajiban pencatatan transaksi atau hukum).`,
    },
    {
      id: 'hak-pengguna',
      number: '06',
      title: 'Hak Pengguna & Penghapusan Akun',
      paragraphs: [
        `Pengguna aplikasi ${appName} berhak mengajukan pertanyaan mengenai data pribadi, permintaan koreksi, maupun permintaan penghapusan akun dan data terkait (apabila aplikasi menyediakan fitur akun).`,
        `Panduan dan saluran aktif pengajuan permintaan penghapusan akun tersedia pada halaman khusus ${SITE_URL}${deleteAccountSlug}, atau langsung melalui saluran resmi yayasan yang aktif di bawah ini.`,
      ],
    },
    {
      id: 'privasi-anak-perubahan',
      number: '07',
      title: 'Privasi Anak & Pembaruan Kebijakan',
      paragraphs: [
        'Kami tidak secara sengaja mengumpulkan data pribadi dari anak di bawah umur tanpa persetujuan orang tua atau wali yang sah sesuai ketentuan yang berlaku. Jika terdapat kekeliruan pengumpulan data, harap hubungi kontak resmi kami agar dapat segera ditindaklanjuti.',
        'Kebijakan Privasi ini dapat diperbarui sewaktu-waktu menyesuaikan pembaruan teknis aplikasi maupun hasil konfirmasi tim pengembang. Versi terbaru akan selalu ditampilkan pada halaman ini.',
      ],
    },
    {
      id: 'kontak-layanan',
      number: '08',
      title: 'Saluran Layanan & Kontak Resmi',
      paragraphs: [
        `Untuk pertanyaan privasi, verifikasi penerbit, maupun permintaan penghapusan data terkait aplikasi ${appName}, silakan hubungi saluran resmi yang aktif:`,
      ],
      bullets: [
        `Lembaga Penerbit: ${FOUNDATION_INFO.name}`,
        `Alamat Sekretariat: ${FOUNDATION_INFO.address}`,
        `Email Resmi: ${FOUNDATION_INFO.email}`,
        `Telepon / WhatsApp Resmi: ${FOUNDATION_INFO.phoneDisplay}`,
      ],
    },
  ];
}

export const PRIVACY_POLICIES: Record<AppSlugId, PrivacyPolicyDocument> = {
  piindung: {
    appId: 'piindung',
    appName: 'PIINDUNG',
    slug: '/privacy/piindung',
    deleteAccountSlug: '/delete-account/piindung',
    lastUpdated: '17 Desember 2026',
    summary:
      'Kebijakan Privasi resmi untuk aplikasi PIINDUNG yang dipublikasikan melalui otorisasi Yayasan Daarut Taqwa Ngamplang.',
    sections: createTransparentPrivacySections(
      'PIINDUNG',
      'platform digital untuk mendukung layanan dan kebutuhan operasional secara lebih efektif',
      '/delete-account/piindung'
    ),
  },
  gorut: {
    appId: 'gorut',
    appName: 'GORUT',
    slug: '/privacy/gorut',
    deleteAccountSlug: '/delete-account/gorut',
    lastUpdated: '17 Desember 2026',
    summary:
      'Kebijakan Privasi resmi untuk aplikasi GORUT yang dipublikasikan melalui otorisasi Yayasan Daarut Taqwa Ngamplang.',
    sections: createTransparentPrivacySections(
      'GORUT',
      'aplikasi digital untuk mendukung akses layanan dan pengelolaan informasi secara modern',
      '/delete-account/gorut'
    ),
  },
};

export const DELETE_ACCOUNT_DOCS: Record<AppSlugId, DeleteAccountDocument> = {
  piindung: {
    appId: 'piindung',
    appName: 'PIINDUNG',
    slug: '/delete-account/piindung',
    privacySlug: '/privacy/piindung',
    summary:
      'Panduan resmi pengajuan permintaan penghapusan akun dan data terkait untuk pengguna aplikasi PIINDUNG melalui saluran layanan aktif Yayasan Daarut Taqwa Ngamplang.',
    steps: [
      'Siapkan identitas akun yang terdaftar pada aplikasi PIINDUNG (seperti alamat email atau nomor telepon yang digunakan saat pendaftaran).',
      'Susun permintaan penghapusan akun menggunakan penyusun draf di bawah ini, atau kirim pesan langsung melalui Email Resmi atau WhatsApp Resmi yayasan.',
      'Pengurus yayasan akan meneruskan permintaan yang telah diterima kepada tim pengembang/pengelola teknis PIINDUNG untuk diverifikasi dan ditindaklanjuti sesuai prosedur yang berlaku.',
    ],
    developerConfirmationNote:
      'Perlu Konfirmasi Pengembang PIINDUNG: Pastikan status dukungan pendaftaran akun, rincian data yang dihapus secara permanen, data yang mungkin tetap disimpan berdasarkan kewajiban hukum (jika ada), serta estimasi waktu penyelesaian penghapusan telah dikonfirmasi oleh tim pengembang PIINDUNG.',
  },
  gorut: {
    appId: 'gorut',
    appName: 'GORUT',
    slug: '/delete-account/gorut',
    privacySlug: '/privacy/gorut',
    summary:
      'Panduan resmi pengajuan permintaan penghapusan akun dan data terkait untuk pengguna aplikasi GORUT melalui saluran layanan aktif Yayasan Daarut Taqwa Ngamplang.',
    steps: [
      'Siapkan identitas akun yang terdaftar pada aplikasi GORUT (seperti alamat email atau nomor telepon yang digunakan saat pendaftaran).',
      'Susun permintaan penghapusan akun menggunakan penyusun draf di bawah ini, atau kirim pesan langsung melalui Email Resmi atau WhatsApp Resmi yayasan.',
      'Pengurus yayasan akan meneruskan permintaan yang telah diterima kepada tim pengembang/pengelola teknis GORUT untuk diverifikasi dan ditindaklanjuti sesuai prosedur yang berlaku.',
    ],
    developerConfirmationNote:
      'Perlu Konfirmasi Pengembang GORUT: Pastikan status dukungan pendaftaran akun, rincian data yang dihapus secara permanen, data yang mungkin tetap disimpan berdasarkan kewajiban hukum (jika ada), serta estimasi waktu penyelesaian penghapusan telah dikonfirmasi oleh tim pengembang GORUT.',
  },
};
