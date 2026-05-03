const AdminShared = {
  currentPage: '',

  init(page) {
    this.currentPage = page;
    this.injectSidebar();
    this.injectTopbar();
    this.injectModals();
    this.injectToast();
  },

  injectSidebar() {
    const el = document.getElementById('admin-sidebar');
    if (!el) return;
    const links = [
      { group: 'Menu Utama', items: [
        { page:'dashboard', icon:'📊', label:'Dashboard' }
      ]},
      { group: 'Manajemen Data', items: [
        { page:'students', icon:'🎓', label:'Data Siswa', badge:'2437' },
        { page:'teachers', icon:'👨‍🏫', label:'Data Guru' },
        { page:'ppdb', icon:'📝', label:'PPDB', badge:'127' },
      ]},
      { group: 'Konten Website', items: [
        { page:'news', icon:'📰', label:'Berita' },
        { page:'gallery', icon:'🖼️', label:'Galeri' },
        { page:'achievements', icon:'🏆', label:'Prestasi' },
      ]},
      { group: 'Pengaturan', items: [
        { page:'settings', icon:'⚙️', label:'Pengaturan' },
      ]},
    ];

    let nav = '';
    links.forEach(g => {
      nav += `<div class="sidebar-nav-group"><div class="sidebar-nav-label">${g.group}</div>`;
      g.items.forEach(i => {
        const active = i.page === this.currentPage ? ' active' : '';
        const badge = i.badge ? `<span class="link-badge">${i.badge}</span>` : '';
        nav += `<a href="${i.page}.html" class="sidebar-link${active}"><span class="link-icon">${i.icon}</span> ${i.label} ${badge}</a>`;
      });
      nav += `</div>`;
    });

    el.innerHTML = `
      <div class="sidebar-header">
        <img src="../assets/images/logo.png" alt="Logo">
        <div class="sidebar-brand"><strong>SMKN 1 Merauke</strong><span>Admin Panel</span></div>
      </div>
      <div class="sidebar-user">
        <img src="https://api.dicebear.com/7.x/initials/svg?seed=AD&backgroundColor=2563eb&textColor=ffffff" alt="Admin">
        <div><div class="user-name">Administrator</div><div class="user-role">Super Admin</div></div>
      </div>
      <nav class="sidebar-nav">${nav}</nav>
      <div class="sidebar-footer">
        <a href="../index.html"><span>🌐</span> Lihat Website</a>
        <a href="login.html" onclick="sessionStorage.clear()"><span>🚪</span> Logout</a>
      </div>`;
  },

  injectTopbar() {
    const el = document.getElementById('admin-topbar');
    if (!el) return;
    const titles = {
      dashboard:'Dashboard', students:'Data Siswa', teachers:'Data Guru',
      news:'Berita & Pengumuman', gallery:'Galeri Foto', achievements:'Data Prestasi',
      ppdb:'PPDB', settings:'Pengaturan'
    };
    el.innerHTML = `
      <div class="topbar-left">
        <button class="topbar-toggle" id="sidebar-toggle" aria-label="Toggle sidebar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <div><h2 style="font-size:1rem;font-weight:700;color:var(--admin-text);line-height:1.2;">${titles[this.currentPage]||'Dashboard'}</h2><p style="font-size:0.75rem;color:var(--admin-text-muted);">Selamat datang kembali, Admin</p></div>
      </div>
      <div class="topbar-right">
        <button class="theme-toggle" id="theme-toggle" title="Toggle Dark Mode">🌙</button>
        <button class="topbar-notification" onclick="AdminApp.toast('info','Notifikasi','3 pendaftar PPDB baru hari ini')">🔔<span class="notification-badge">3</span></button>
        <div class="topbar-user"><img src="https://api.dicebear.com/7.x/initials/svg?seed=AD&backgroundColor=2563eb&textColor=ffffff" alt="Admin"><span>Admin</span></div>
      </div>`;
    
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
      document.getElementById('admin-sidebar').classList.toggle('open');
      document.querySelector('.sidebar-overlay')?.classList.toggle('open');
    });
    document.querySelector('.sidebar-overlay')?.addEventListener('click', () => {
      document.getElementById('admin-sidebar').classList.remove('open');
      document.querySelector('.sidebar-overlay')?.classList.remove('open');
    });
  },

  injectModals() {
    const el = document.getElementById('admin-modals');
    if (!el) return;
    el.innerHTML = `
    <!-- Student Modal -->
    <div class="admin-modal-overlay" id="modal-student"><div class="admin-modal">
      <div class="admin-modal-header"><h3 id="modal-student-title">Tambah Siswa Baru</h3><button class="admin-modal-close" onclick="AdminApp.closeModal('modal-student')">✕</button></div>
      <div class="admin-modal-body"><form id="form-student">
        <div class="form-row"><div class="form-group"><label class="form-label">NIS *</label><input class="form-input" placeholder="202401xxx" required></div><div class="form-group"><label class="form-label">Nama Lengkap *</label><input class="form-input" placeholder="Nama siswa" required></div></div>
        <div class="form-row"><div class="form-group"><label class="form-label">Kelas *</label><select class="form-input"><option>X AKL 1</option><option>X OTKP 1</option><option>X BDP 1</option><option>X PKM 1</option><option>X TKJ 1</option><option>XI AKL 1</option><option>XI TKJ 1</option><option>XII AKL 1</option><option>XII BDP 1</option></select></div><div class="form-group"><label class="form-label">Program Keahlian *</label><select class="form-input"><option>AKL</option><option>OTKP</option><option>BDP</option><option>PKM</option><option>TKJ</option></select></div></div>
        <div class="form-row"><div class="form-group"><label class="form-label">Jenis Kelamin</label><select class="form-input"><option value="L">Laki-laki</option><option value="P">Perempuan</option></select></div><div class="form-group"><label class="form-label">Status</label><select class="form-input"><option>Aktif</option><option>Tidak Aktif</option><option>Lulus</option></select></div></div>
        <div class="form-group"><label class="form-label">Alamat</label><textarea class="form-input form-textarea" rows="2" placeholder="Alamat lengkap"></textarea></div>
        <div class="form-group"><label class="form-label">No. HP Orang Tua</label><input class="form-input" placeholder="08xxxxxxxxxx"></div>
      </form></div>
      <div class="admin-modal-footer"><button class="btn btn-secondary btn-md" onclick="AdminApp.closeModal('modal-student')">Batal</button><button class="btn btn-primary btn-md" onclick="AdminApp.saveAndClose('modal-student','Data siswa disimpan')">💾 Simpan</button></div>
    </div></div>

    <!-- Teacher Modal -->
    <div class="admin-modal-overlay" id="modal-teacher"><div class="admin-modal">
      <div class="admin-modal-header"><h3 id="modal-teacher-title">Tambah Guru Baru</h3><button class="admin-modal-close" onclick="AdminApp.closeModal('modal-teacher')">✕</button></div>
      <div class="admin-modal-body"><form id="form-teacher">
        <div class="form-row"><div class="form-group"><label class="form-label">NIP</label><input class="form-input" placeholder="19xxxxxxxxxx"></div><div class="form-group"><label class="form-label">Nama Lengkap *</label><input class="form-input" placeholder="Nama guru" required></div></div>
        <div class="form-row"><div class="form-group"><label class="form-label">Jabatan *</label><select class="form-input"><option>Guru Mata Pelajaran</option><option>Wali Kelas</option><option>Ka. Jurusan</option><option>Waka Kurikulum</option><option>Waka Kesiswaan</option></select></div><div class="form-group"><label class="form-label">Mata Pelajaran</label><input class="form-input" placeholder="Contoh: Matematika"></div></div>
        <div class="form-group"><label class="form-label">Status</label><select class="form-input"><option>PNS</option><option>Honorer</option><option>PPPK</option></select></div>
      </form></div>
      <div class="admin-modal-footer"><button class="btn btn-secondary btn-md" onclick="AdminApp.closeModal('modal-teacher')">Batal</button><button class="btn btn-primary btn-md" onclick="AdminApp.saveAndClose('modal-teacher','Data guru disimpan')">💾 Simpan</button></div>
    </div></div>

    <!-- News Modal -->
    <div class="admin-modal-overlay" id="modal-news"><div class="admin-modal">
      <div class="admin-modal-header"><h3 id="modal-news-title">Tulis Berita Baru</h3><button class="admin-modal-close" onclick="AdminApp.closeModal('modal-news')">✕</button></div>
      <div class="admin-modal-body"><form id="form-news">
        <div class="form-group"><label class="form-label">Judul *</label><input class="form-input" placeholder="Judul berita" required></div>
        <div class="form-row"><div class="form-group"><label class="form-label">Kategori</label><select class="form-input"><option>Berita</option><option>Pengumuman</option><option>Prestasi</option></select></div><div class="form-group"><label class="form-label">Status</label><select class="form-input"><option>Draft</option><option>Published</option></select></div></div>
        <div class="form-group"><label class="form-label">Konten *</label><textarea class="form-input form-textarea" rows="5" placeholder="Tulis isi berita..." required></textarea></div>
        <div class="form-group"><label class="form-label">Upload Gambar</label><input class="form-input" type="file" accept="image/*"></div>
      </form></div>
      <div class="admin-modal-footer"><button class="btn btn-secondary btn-md" onclick="AdminApp.closeModal('modal-news')">Batal</button><button class="btn btn-primary btn-md" onclick="AdminApp.saveAndClose('modal-news','Berita disimpan')">📰 Publikasikan</button></div>
    </div></div>

    <!-- Achievement Modal -->
    <div class="admin-modal-overlay" id="modal-achievement"><div class="admin-modal">
      <div class="admin-modal-header"><h3>Tambah Prestasi Baru</h3><button class="admin-modal-close" onclick="AdminApp.closeModal('modal-achievement')">✕</button></div>
      <div class="admin-modal-body"><form>
        <div class="form-group"><label class="form-label">Nama Prestasi *</label><input class="form-input" placeholder="Juara 1 LKS Akuntansi" required></div>
        <div class="form-row"><div class="form-group"><label class="form-label">Tingkat</label><select class="form-input"><option>Kabupaten</option><option>Provinsi</option><option>Nasional</option></select></div><div class="form-group"><label class="form-label">Medali</label><select class="form-input"><option>Emas</option><option>Perak</option><option>Perunggu</option></select></div></div>
        <div class="form-row"><div class="form-group"><label class="form-label">Tahun</label><input class="form-input" type="number" value="2026"></div><div class="form-group"><label class="form-label">Peserta</label><input class="form-input" placeholder="Nama siswa / tim"></div></div>
      </form></div>
      <div class="admin-modal-footer"><button class="btn btn-secondary btn-md" onclick="AdminApp.closeModal('modal-achievement')">Batal</button><button class="btn btn-primary btn-md" onclick="AdminApp.saveAndClose('modal-achievement','Prestasi ditambahkan')">💾 Simpan</button></div>
    </div></div>

    <!-- Gallery Modal -->
    <div class="admin-modal-overlay" id="modal-gallery"><div class="admin-modal">
      <div class="admin-modal-header"><h3>Upload Foto Baru</h3><button class="admin-modal-close" onclick="AdminApp.closeModal('modal-gallery')">✕</button></div>
      <div class="admin-modal-body"><form>
        <div class="form-group"><label class="form-label">Judul Foto *</label><input class="form-input" placeholder="Upacara Hari Pendidikan" required></div>
        <div class="form-group"><label class="form-label">Kategori</label><select class="form-input"><option>Akademik</option><option>Ekskul</option><option>Acara</option><option>PKL</option></select></div>
        <div class="form-group"><label class="form-label">Upload Foto *</label><input class="form-input" type="file" accept="image/*" required></div>
      </form></div>
      <div class="admin-modal-footer"><button class="btn btn-secondary btn-md" onclick="AdminApp.closeModal('modal-gallery')">Batal</button><button class="btn btn-primary btn-md" onclick="AdminApp.saveAndClose('modal-gallery','Foto diupload')">📤 Upload</button></div>
    </div></div>

    <!-- Delete Modal -->
    <div class="admin-modal-overlay" id="modal-delete"><div class="admin-modal modal-sm">
      <div class="admin-modal-body" style="padding:2rem;">
        <div class="delete-confirm-icon">🗑️</div>
        <div class="delete-confirm-text"><h3>Hapus Data?</h3><p>Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.</p></div>
      </div>
      <div class="admin-modal-footer" style="justify-content:center;">
        <button class="btn btn-secondary btn-md" onclick="AdminApp.closeModal('modal-delete')">Batal</button>
        <button class="btn btn-md" style="background:var(--danger);color:white;" onclick="AdminApp.closeModal('modal-delete');AdminApp.toast('success','Berhasil','Data telah dihapus (demo)')">🗑️ Ya, Hapus</button>
      </div>
    </div></div>`;

    document.querySelectorAll('.admin-modal-overlay').forEach(ov => {
      ov.addEventListener('click', e => { if (e.target === ov) AdminApp.closeModal(ov.id); });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') document.querySelectorAll('.admin-modal-overlay.open').forEach(m => AdminApp.closeModal(m.id));
    });
  },

  injectToast() {
    if (!document.getElementById('admin-toast')) {
      const d = document.createElement('div');
      d.id = 'admin-toast';
      d.setAttribute('aria-live','polite');
      d.style.cssText = 'position:fixed;bottom:1.5rem;right:1.5rem;z-index:9999;display:flex;flex-direction:column;gap:0.5rem;';
      document.body.appendChild(d);
    }
  }
};
