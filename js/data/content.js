export const siteData = {
  gateCardsLeft: [
    {
      num: 'I',
      title: 'Prolog',
      desc: 'Tentang cara saya memandang data, sistem, bacaan filsafat, catur, dan kalistenik.',
      href: '#prolog',
    },
    {
      num: 'II',
      title: 'Karya',
      desc: 'Tiga proyek pilihan: JustCallQuant, Asset Tracker Journal, dan Griya Hayya.',
      href: '#karya',
    },
  ],
  gateCardsRight: [
    {
      num: 'III',
      title: 'Jejak',
      desc: 'Riwayat pendidikan, pengalaman magang di KP2MI, serta perjalanan organisasi.',
      href: '#jejak',
    },
    {
      num: 'IV',
      title: 'Kontak',
      desc: 'Terhubung lewat GitHub, LinkedIn, Instagram, atau surat elektronik.',
      href: '#memento',
    },
  ],

  aboutParagraphs: [
    'Saya Adli Ardhius Salam, mahasiswa Data Science di BINUS Online sekaligus pengembang perangkat lunak yang tertarik pada titik temu antara data, sistem backend, dan cara berpikir reflektif. Bagi saya, merancang arsitektur kode dan menyelami filsafat sama-sama tentang mencari kejelasan di tengah kompleksitas.',
    'Di luar layar, saya melatih cara pandang lewat buku seperti <em>Meditations</em> dan <em>Thus Spoke Zarathustra</em>, mengasah kesabaran di papan catur, serta menjaga disiplin diri lewat kalistenik. Ketiganya punya pola yang sama: hasil yang baik selalu lahir dari proses yang pelan dan konsisten.',
  ],

  skills: [
    {
      index: 'I',
      title: 'Data & Analytics',
      items: ['Python (Pandas, NumPy, Scikit-learn)', 'Matplotlib & Seaborn', 'Data Cleaning & Preprocessing', 'Microsoft Fabric (Dasar)'],
    },
    {
      index: 'II',
      title: 'Backend & Web',
      items: ['JavaScript (ES Modules)', 'Node.js & Express.js', 'Prisma ORM, MySQL & PostgreSQL', 'HTML, CSS & REST API'],
    },
    {
      index: 'III',
      title: 'Mobile & Tools',
      items: ['Dart / Flutter (Riverpod, Freezed)', 'C / C++', 'Git, GitHub & Postman', 'Linux (CachyOS) & uv'],
    },
  ],

  projects: [
    {
      num: '01',
      status: 'In Progress',
      title: 'JustCallQuant',
      summary: 'Aplikasi screening kuantitatif multi-aset dan simulasi kondisi makroekonomi berbasis terminal user interface.',
      features: [
        'Arsitektur modular MVC untuk tampilan Terminal User Interface',
        'Screening multi-aset dan eksplorasi kondisi pasar',
      ],
      stack: ['Python', 'Textual', 'Rich', 'PyFiglet', 'uv'],
      repo: 'https://github.com/itsardhiussalam',
    },
    {
      num: '02',
      status: 'BNCC Project',
      title: 'Asset Tracker Journal',
      summary: 'Aplikasi web full-stack untuk mencatat dan melacak jurnal transaksi aset (SPOT BUY, LONG, SHORT) dengan antarmuka Glassmorphism.',
      features: [
        'Pencatatan dan pengelolaan jurnal transaksi aset',
        'Modal detail transaksi dan notifikasi interaktif',
      ],
      stack: ['JavaScript', 'Express.js', 'Prisma ORM', 'MySQL', 'CSS Glassmorphism'],
      repo: 'https://github.com/itsardhiussalam',
    },
    {
      num: '03',
      status: 'D3 Final Project',
      title: 'Griya Hayya',
      summary: 'Platform web kesehatan tradisional yang dibangun sebagai proyek akhir D3 Manajemen Informatika di Politeknik Negeri Malang.',
      features: [
        'Informasi dan manajemen konten kesehatan tradisional berbasis web',
        'Deployment dengan domain khusus griyahayya.my.id',
      ],
      stack: ['Laravel', 'PHP', 'MySQL', 'Docker'],
      repo: 'https://github.com/itsardhiussalam',
    },
  ],

  journey: [
    {
      period: 'AGUSTUS 2026 — SEKARANG',
      role: 'S1 Data Science (Ekstensi)',
      org: 'Bina Nusantara (BINUS) Online',
      note: 'Memperdalam statistika, pemodelan data, dan analitik kuantitatif.',
    },
    {
      period: '2026 — SEKARANG',
      role: 'Anggota Aktif (Backend Development)',
      org: 'Bina Nusantara Computer Club (BNCC)',
      note: 'Aktif dalam komunitas pengembangan backend serta terlibat sebagai panitia BNCC TechDive 2026.',
    },
    {
      period: 'SEPTEMBER 2025 — MEI 2026',
      role: 'Mobile Developer & Data Verification Intern (MagangHub)',
      org: 'Kementerian Pelindungan Pekerja Migran Indonesia (KP2MI)',
      note: 'Pengembangan aplikasi mobile Flutter, pembersihan dan verifikasi data, administrasi, inventaris aset, serta desain grafis dan video.',
    },
    {
      period: 'LULUS SEPTEMBER 2025',
      role: 'D3 Manajemen Informatika — IPK 3,81',
      org: 'Politeknik Negeri Malang (PSDKU Pamekasan)',
      note: 'Menyelesaikan proyek akhir platform web kesehatan tradisional Griya Hayya.',
    },
    {
      period: 'RIWAYAT ORGANISASI D3',
      role: 'Wakil Menteri Kesejahteraan Mahasiswa (Adkesma)',
      org: 'Politeknik Negeri Malang',
      note: 'Berkontribusi dalam advokasi dan kesejahteraan mahasiswa selama masa studi diploma.',
    },
  ],

  socials: [
    { label: 'GitHub', href: 'https://github.com/itsardhiussalam' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Email', href: 'mailto:email@example.com' },
  ],
};