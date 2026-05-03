const AdminData = {
  stats: {
    totalStudents: 2437,
    totalTeachers: 156,
    totalPrograms: 5,
    pendingPPDB: 127,
    studentsTrend: +5.2,
    teachersTrend: +2.1,
    programsTrend: 0,
    ppdbTrend: +12.8
  },

  // Students (20 entries for pagination demo)
  students: [
    { id: 1, nis: '202401001', name: 'Ahmad Fauzan', class: 'X AKL 1', program: 'AKL', gender: 'L', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s1' },
    { id: 2, nis: '202401002', name: 'Siti Nurhaliza', class: 'X OTKP 1', program: 'OTKP', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s2' },
    { id: 3, nis: '202301015', name: 'Daniel Gebze', class: 'XI TKJ 1', program: 'TKJ', gender: 'L', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s3' },
    { id: 4, nis: '202201008', name: 'Grace Mahuze', class: 'XII BDP 1', program: 'BDP', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s4' },
    { id: 5, nis: '202401012', name: 'Yohanes Wambrauw', class: 'X PKM 1', program: 'PKM', gender: 'L', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s5' },
    { id: 6, nis: '202301022', name: 'Maria Sambom', class: 'XI AKL 2', program: 'AKL', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s6' },
    { id: 7, nis: '202201035', name: 'Petrus Ndiken', class: 'XII TKJ 1', program: 'TKJ', gender: 'L', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s7' },
    { id: 8, nis: '202401028', name: 'Rina Handayani', class: 'X OTKP 2', program: 'OTKP', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s8' },
    { id: 9, nis: '202401033', name: 'Markus Kaize', class: 'X TKJ 1', program: 'TKJ', gender: 'L', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s9' },
    { id: 10, nis: '202401040', name: 'Intan Permata', class: 'X AKL 2', program: 'AKL', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s10' },
    { id: 11, nis: '202301045', name: 'Fransiskus Yoku', class: 'XI BDP 1', program: 'BDP', gender: 'L', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s11' },
    { id: 12, nis: '202401050', name: 'Anita Surya', class: 'X PKM 1', program: 'PKM', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s12' },
    { id: 13, nis: '202201052', name: 'Benny Wospakrik', class: 'XII AKL 1', program: 'AKL', gender: 'L', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s13' },
    { id: 14, nis: '202401055', name: 'Dewi Lestari', class: 'X OTKP 1', program: 'OTKP', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s14' },
    { id: 15, nis: '202301060', name: 'Riko Mandowen', class: 'XI TKJ 1', program: 'TKJ', gender: 'L', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s15' },
    { id: 16, nis: '202401065', name: 'Theresia Naa', class: 'X BDP 1', program: 'BDP', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s16' },
    { id: 17, nis: '202201070', name: 'Agustinus Yabansabra', class: 'XII PKM 1', program: 'PKM', gender: 'L', status: 'Lulus', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s17' },
    { id: 18, nis: '202401075', name: 'Fitri Cahyani', class: 'X AKL 1', program: 'AKL', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s18' },
    { id: 19, nis: '202301080', name: 'Dominikus Kabes', class: 'XI OTKP 1', program: 'OTKP', gender: 'L', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s19' },
    { id: 20, nis: '202401085', name: 'Ratna Sari', class: 'X TKJ 1', program: 'TKJ', gender: 'P', status: 'Aktif', photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=s20' },
  ],

  // Teachers
  teachers: [
    { id: 1, nip: '196512011990031001', name: 'Drs. Yohanes Maturbongs, M.Pd', position: 'Kepala Sekolah', subject: '-', status: 'PNS', photo: 'https://api.dicebear.com/7.x/initials/svg?seed=YM&backgroundColor=2563eb&textColor=ffffff' },
    { id: 2, nip: '197806152006041002', name: 'Agus Setiawan, S.Pd', position: 'Waka Kurikulum', subject: 'Matematika', status: 'PNS', photo: 'https://api.dicebear.com/7.x/initials/svg?seed=AS&backgroundColor=10b981&textColor=ffffff' },
    { id: 3, nip: '198003102008012003', name: 'Siti Purnama, S.Pd', position: 'Ka. Jurusan AKL', subject: 'Akuntansi Dasar', status: 'PNS', photo: 'https://api.dicebear.com/7.x/initials/svg?seed=SP&backgroundColor=0ea5e9&textColor=ffffff' },
    { id: 4, nip: '198512202010011004', name: 'Budi Hartono, S.Kom', position: 'Ka. Jurusan TKJ', subject: 'Jaringan Komputer', status: 'PNS', photo: 'https://api.dicebear.com/7.x/initials/svg?seed=BH&backgroundColor=14b8a6&textColor=ffffff' },
    { id: 5, nip: '199001152012042005', name: 'Dewi Puspitasari, S.E', position: 'Ka. Jurusan BDP', subject: 'Bisnis Online', status: 'PNS', photo: 'https://api.dicebear.com/7.x/initials/svg?seed=DP&backgroundColor=f97316&textColor=ffffff' },
    { id: 6, nip: '-', name: 'Robertus Simbolon, S.Pd', position: 'Waka Kesiswaan', subject: 'Bhs. Indonesia', status: 'PNS', photo: 'https://api.dicebear.com/7.x/initials/svg?seed=RS&backgroundColor=f59e0b&textColor=ffffff' },
  ],

  // News
  news: [
    { id: 1, title: 'SMKN 1 Merauke Raih Juara Umum LKS Provinsi', date: '2026-05-02', author: 'Admin', category: 'Berita', status: 'Published' },
    { id: 2, title: 'Workshop Kewirausahaan Digital untuk Siswa XII', date: '2026-04-28', author: 'Admin', category: 'Berita', status: 'Published' },
    { id: 3, title: 'Pendaftaran PPDB 2026/2027 Telah Dibuka', date: '2026-05-01', author: 'Admin', category: 'Pengumuman', status: 'Published' },
    { id: 4, title: 'Jadwal UAS Semester Genap 2025/2026', date: '2026-04-28', author: 'Admin', category: 'Pengumuman', status: 'Draft' },
    { id: 5, title: 'MoU dengan Bank Papua untuk Program Magang', date: '2026-04-25', author: 'Admin', category: 'Berita', status: 'Published' },
  ],

  // Gallery
  gallery: [
    { id: 1, title: 'Upacara Hari Pendidikan', category: 'Acara', date: '2026-04-20', img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=300&h=200&fit=crop' },
    { id: 2, title: 'Praktikum Lab Komputer', category: 'Akademik', date: '2026-04-15', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300&h=200&fit=crop' },
    { id: 3, title: 'Lomba Pramuka', category: 'Ekskul', date: '2026-03-28', img: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=300&h=200&fit=crop' },
    { id: 4, title: 'Ujian Kompetensi Kejuruan', category: 'Akademik', date: '2026-03-20', img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=300&h=200&fit=crop' },
  ],

  // Achievements
  achievements: [
    { id: 1, title: 'Juara 1 LKS Akuntansi Nasional', level: 'Nasional', medal: 'Emas', year: 2024, student: 'Tim AKL' },
    { id: 2, title: 'Juara 1 LKS Bisnis Daring Nasional', level: 'Nasional', medal: 'Emas', year: 2024, student: 'Tim BDP' },
    { id: 3, title: 'Juara 1 Debat Bahasa Inggris Provinsi', level: 'Provinsi', medal: 'Emas', year: 2024, student: 'Tim Debat' },
    { id: 4, title: 'Juara 2 Olimpiade Akuntansi Nasional', level: 'Nasional', medal: 'Perak', year: 2023, student: 'Aisyah Putri' },
  ],

  // PPDB Registrations
  ppdb: [
    { id: 1, name: 'Rizky Pratama', school: 'SMPN 1 Merauke', program: 'TKJ', date: '2026-05-03', status: 'Pending' },
    { id: 2, name: 'Aulia Safitri', school: 'SMPN 2 Merauke', program: 'AKL', date: '2026-05-03', status: 'Pending' },
    { id: 3, name: 'Michael Wambrauw', school: 'SMPN 3 Merauke', program: 'BDP', date: '2026-05-02', status: 'Verified' },
    { id: 4, name: 'Putri Handayani', school: 'MTs N Merauke', program: 'OTKP', date: '2026-05-02', status: 'Verified' },
    { id: 5, name: 'Rafael Gebze', school: 'SMPN 1 Merauke', program: 'PKM', date: '2026-05-01', status: 'Approved' },
  ],

  // Activity Log
  activities: [
    { text: 'Berita baru dipublikasikan: "SMKN 1 Merauke Raih Juara Umum"', time: '5 menit lalu', color: '#2563EB' },
    { text: 'Pendaftar PPDB baru: Rizky Pratama (TKJ)', time: '15 menit lalu', color: '#10B981' },
    { text: 'Data siswa diperbarui: Ahmad Fauzan', time: '1 jam lalu', color: '#F59E0B' },
    { text: 'Foto galeri baru ditambahkan: Upacara Hari Pendidikan', time: '2 jam lalu', color: '#8B5CF6' },
    { text: 'Pendaftar PPDB baru: Aulia Safitri (AKL)', time: '3 jam lalu', color: '#10B981' },
    { text: 'Login admin: admin@smkn1merauke.sch.id', time: '4 jam lalu', color: '#94A3B8' },
  ]
};
