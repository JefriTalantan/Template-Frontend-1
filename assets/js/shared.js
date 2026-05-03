(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navItems = [
    { href: 'index.html', label: 'Beranda', id: 'index.html' },
    { href: 'tentang.html', label: 'Tentang', id: 'tentang.html' },
    { href: 'program.html', label: 'Program', id: 'program.html' },
    { href: 'prestasi.html', label: 'Prestasi', id: 'prestasi.html' },
    { href: 'galeri.html', label: 'Galeri', id: 'galeri.html' },
    { href: 'berita.html', label: 'Berita', id: 'berita.html' },
    { href: 'kontak.html', label: 'Kontak', id: 'kontak.html' },
  ];

  function isActive(id) {
    return currentPage === id || (currentPage === '' && id === 'index.html');
  }

  function buildNavbar() {
    const navLinksHTML = navItems.map(item =>
      `<li role="none"><a href="${item.href}" role="menuitem" class="${isActive(item.id) ? 'active' : ''}">${item.label}</a></li>`
    ).join('');

    return `
    <nav class="navbar" id="navbar" role="navigation" aria-label="Navigasi utama">
      <div class="nav-container">
        <a href="index.html" class="nav-logo" aria-label="SMK Negeri 1 Merauke">
          <img src="assets/images/logo.png" alt="Logo" width="40" height="40">
          <span>SMKN 1 Merauke</span>
        </a>
        <ul class="nav-links" role="menubar">
          ${navLinksHTML}
          <li role="none"><a href="pendaftaran.html" class="nav-cta ${isActive('pendaftaran.html') ? 'active' : ''}">Daftar Sekarang →</a></li>
        </ul>
        <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
    <div class="mobile-drawer-overlay" aria-hidden="true"></div>
    <aside class="mobile-drawer" aria-label="Menu mobile">
      <ul class="nav-links" role="menu">
        ${navLinksHTML}
        <li role="none"><a href="pendaftaran.html" class="nav-cta" style="margin-top:1rem;text-align:center;">Daftar Sekarang →</a></li>
      </ul>
    </aside>`;
  }

  function buildFooter() {
    return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="footer-logo">
              <img src="assets/images/logo.png" alt="Logo" width="44" height="44">
              <div>
                <strong>SMK Negeri 1 Merauke</strong>
                <span>Mencetak Lulusan Kompeten & Berdaya Saing Global</span>
              </div>
            </a>
            <p class="footer-desc">Sekolah Menengah Kejuruan Negeri unggulan di Merauke, Papua Selatan. Terakreditasi A dengan 5 program keahlian siap industri.</p>
            <div class="footer-socials">
              <a href="#" aria-label="Instagram" class="social-link"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
              <a href="#" aria-label="Facebook" class="social-link"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <a href="#" aria-label="YouTube" class="social-link"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg></a>
              <a href="#" aria-label="TikTok" class="social-link"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.92 2.92 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.57 6.33 6.33 0 0 0 9.37 22a6.33 6.33 0 0 0 6.37-6.22V9.07a8.16 8.16 0 0 0 3.85.92V6.69z"/></svg></a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Navigasi</h4>
            <ul>
              <li><a href="index.html">Beranda</a></li>
              <li><a href="tentang.html">Tentang Kami</a></li>
              <li><a href="program.html">Program Keahlian</a></li>
              <li><a href="prestasi.html">Prestasi</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Informasi</h4>
            <ul>
              <li><a href="galeri.html">Galeri Kegiatan</a></li>
              <li><a href="berita.html">Berita & Pengumuman</a></li>
              <li><a href="pendaftaran.html">Pendaftaran (PPDB)</a></li>
              <li><a href="kontak.html">Hubungi Kami</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Kontak</h4>
            <ul class="footer-contact">
              <li>Jl. Raya Mandala, Merauke, Papua Selatan 99616</li>
              <li>📞 (0971) 321282</li>
              <li>✉️ info@smkn1merauke.sch.id</li>
              <li>🕐 Senin – Jumat, 07.00 – 15.00 WIT</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} SMK Negeri 1 Merauke. Hak cipta dilindungi.</p>
          <a href="#">Kebijakan Privasi</a>
        </div>
      </div>
    </footer>
    <button class="back-to-top" aria-label="Kembali ke atas">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>
    </button>
    <div class="toast-container" id="toast-container" aria-live="polite"></div>`;
  }

  const navPlaceholder = document.getElementById('navbar-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');

  if (navPlaceholder) navPlaceholder.outerHTML = buildNavbar();
  if (footerPlaceholder) footerPlaceholder.outerHTML = buildFooter();

  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerOverlay = document.querySelector('.mobile-drawer-overlay');
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', window.pageYOffset > 500);
    }
  });

  function closeMobile() {
    navToggle && navToggle.classList.remove('active');
    mobileDrawer && mobileDrawer.classList.remove('open');
    drawerOverlay && drawerOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      navToggle.classList.toggle('active', !isOpen);
      mobileDrawer.classList.toggle('open', !isOpen);
      drawerOverlay.classList.toggle('open', !isOpen);
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });
  }

  if (drawerOverlay) drawerOverlay.addEventListener('click', closeMobile);

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        closeMobile();
        window.scrollTo({ top: target.offsetTop - 100, behavior: 'smooth' });
      }
    });
  });
})();
