const AdminApp = {
  isDark: false,

  init(page) {
    AdminShared.init(page);
    this.initDarkMode();
    this.initSearch();
  },

  initDarkMode() {
    const saved = localStorage.getItem('admin_dark_mode');
    if (saved === 'true') this.applyDark(true);
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      this.isDark = !this.isDark;
      this.applyDark(this.isDark);
      localStorage.setItem('admin_dark_mode', this.isDark);
    });
  },

  applyDark(on) {
    this.isDark = on;
    document.body.classList.toggle('dark-mode', on);
    const t = document.getElementById('theme-toggle');
    if (t) t.textContent = on ? '☀️' : '🌙';
  },

  initSearch() {
    document.querySelectorAll('.table-search input').forEach(input => {
      input.addEventListener('input', function() {
        const q = this.value.toLowerCase();
        const card = this.closest('.admin-card') || this.closest('.settings-card');
        if (!card) return;
        const tbody = card.querySelector('.admin-table tbody');
        if (tbody) tbody.querySelectorAll('tr').forEach(r => { r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none'; });
        card.querySelectorAll('.mobile-card-item').forEach(c => { c.style.display = c.textContent.toLowerCase().includes(q) ? '' : 'none'; });
      });
    });
  },

  renderTable(id, data, columns, editModal, perPage = 5) {
    const table = document.getElementById(id);
    if (!table) return;

    const wrapper = table.closest('.admin-table-wrapper');
    const cardBody = table.closest('.admin-card-body');
    if (!cardBody) return;

    this._tables = this._tables || {};
    this._tables[id] = { data, columns, editModal, perPage, page: this._tables[id]?.page || 1 };
    const cfg = this._tables[id];
    const totalPages = Math.max(1, Math.ceil(data.length / cfg.perPage));
    if (cfg.page > totalPages) cfg.page = totalPages;
    const start = (cfg.page - 1) * cfg.perPage;
    const pageData = data.slice(start, start + cfg.perPage);

    const thead = `<tr>${columns.map(c => `<th>${c.label}</th>`).join('')}<th>Aksi</th></tr>`;
    const tbody = pageData.map(row => `<tr>
      ${columns.map(c => `<td>${c.render ? c.render(row[c.key]) : (row[c.key] ?? '')}</td>`).join('')}
      <td><div class="table-actions">
        <button class="btn-edit" title="Edit" onclick="AdminApp.openModal('${editModal}')">✏️</button>
        <button class="btn-delete" title="Hapus" onclick="AdminApp.openModal('modal-delete')">🗑️</button>
      </div></td>
    </tr>`).join('');
    table.innerHTML = `<thead>${thead}</thead><tbody>${tbody}</tbody>`;

    let existingMobile = cardBody.querySelector('.mobile-cards');
    if (!existingMobile) { existingMobile = document.createElement('div'); existingMobile.className = 'mobile-cards'; if (wrapper) wrapper.after(existingMobile); }

    existingMobile.innerHTML = pageData.map(row => {
      const photoCol = columns.find(c => c.key === 'photo');
      const nameCol = columns.find(c => c.key === 'name');
      let header = '';
      if (photoCol && nameCol) {
        const subCol = columns.find(c => c.key === 'nis' || c.key === 'nip' || c.key === 'position' || c.key === 'school');
        header = `<div class="mobile-card-header"><img src="${row.photo || ''}" alt=""><div><div class="mc-name">${row.name}</div>${subCol ? `<div class="mc-sub">${row[subCol.key] ?? ''}</div>` : ''}</div></div>`;
      }
      const rows = columns.filter(c => c.key !== 'photo' && !(photoCol && nameCol && (c.key === 'name' || c.key === 'nis' || c.key === 'nip'))).map(c => {
        if (!c.label) return '';
        return `<div class="mobile-card-row"><span class="mobile-card-label">${c.label}</span><span class="mobile-card-value">${c.render ? c.render(row[c.key]) : (row[c.key] ?? '')}</span></div>`;
      }).join('');
      return `<div class="mobile-card-item">${header}${rows}<div class="mobile-card-actions"><button class="btn-edit" title="Edit" onclick="AdminApp.openModal('${editModal}')" style="width:32px;height:32px;border-radius:8px;border:1px solid var(--admin-border);background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:0.85rem;">✏️</button><button class="btn-delete" title="Hapus" onclick="AdminApp.openModal('modal-delete')" style="width:32px;height:32px;border-radius:8px;border:1px solid var(--admin-border);background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:0.85rem;">🗑️</button></div></div>`;
    }).join('');

    let pagEl = cardBody.querySelector('.pagination-wrapper');
    if (!pagEl) { pagEl = document.createElement('div'); pagEl.className = 'pagination-wrapper'; cardBody.appendChild(pagEl); }

    const end = Math.min(start + cfg.perPage, data.length);
    let pageButtons = '';

    pageButtons += `<button onclick="AdminApp.goPage('${id}',${cfg.page - 1})" ${cfg.page <= 1 ? 'disabled' : ''}>‹</button>`;

    const maxVisible = 5;
    if (totalPages <= maxVisible + 2) {
      for (let i = 1; i <= totalPages; i++) {
        pageButtons += `<button class="${i === cfg.page ? 'active' : ''}" onclick="AdminApp.goPage('${id}',${i})">${i}</button>`;
      }
    } else {
      pageButtons += `<button class="${1 === cfg.page ? 'active' : ''}" onclick="AdminApp.goPage('${id}',1)">1</button>`;
      if (cfg.page > 3) pageButtons += `<span class="page-dots">…</span>`;
      const midStart = Math.max(2, cfg.page - 1);
      const midEnd = Math.min(totalPages - 1, cfg.page + 1);
      for (let i = midStart; i <= midEnd; i++) {
        pageButtons += `<button class="${i === cfg.page ? 'active' : ''}" onclick="AdminApp.goPage('${id}',${i})">${i}</button>`;
      }
      if (cfg.page < totalPages - 2) pageButtons += `<span class="page-dots">…</span>`;
      pageButtons += `<button class="${totalPages === cfg.page ? 'active' : ''}" onclick="AdminApp.goPage('${id}',${totalPages})">${totalPages}</button>`;
    }

    pageButtons += `<button onclick="AdminApp.goPage('${id}',${cfg.page + 1})" ${cfg.page >= totalPages ? 'disabled' : ''}>›</button>`;

    pagEl.innerHTML = `
      <div class="pagination-info">Menampilkan ${data.length ? start + 1 : 0}–${end} dari ${data.length} data
        <select class="per-page-select" onchange="AdminApp.changePerPage('${id}',this.value)" style="margin-left:0.5rem;">
          <option value="5" ${cfg.perPage===5?'selected':''}>5</option>
          <option value="10" ${cfg.perPage===10?'selected':''}>10</option>
          <option value="25" ${cfg.perPage===25?'selected':''}>25</option>
        </select>
      </div>
      <div class="pagination">${pageButtons}</div>`;
  },

  goPage(id, page) {
    if (!this._tables?.[id]) return;
    const cfg = this._tables[id];
    const totalPages = Math.max(1, Math.ceil(cfg.data.length / cfg.perPage));
    if (page < 1 || page > totalPages) return;
    cfg.page = page;
    this.renderTable(id, cfg.data, cfg.columns, cfg.editModal, cfg.perPage);
    this.initSearch();
  },

  changePerPage(id, val) {
    if (!this._tables?.[id]) return;
    this._tables[id].perPage = parseInt(val);
    this._tables[id].page = 1;
    const cfg = this._tables[id];
    this.renderTable(id, cfg.data, cfg.columns, cfg.editModal, cfg.perPage);
    this.initSearch();
  },

  openModal(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
  },
  closeModal(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
  },
  saveAndClose(id, msg) {
    this.closeModal(id);
    this.toast('success', 'Berhasil', msg + ' (demo)');
  },

  renderGalleryGrid(id, data) {
    const grid = document.getElementById(id);
    if (!grid) return;
    grid.innerHTML = data.map(g => `
      <div class="admin-card" style="overflow:hidden;">
        <img src="${g.img}" alt="${g.title}" style="width:100%;height:150px;object-fit:cover;">
        <div style="padding:1rem;">
          <h4 style="font-size:0.85rem;font-weight:600;color:var(--admin-text);margin-bottom:0.25rem;">${g.title}</h4>
          <p style="font-size:0.75rem;color:var(--admin-text-muted);">${g.category} · ${g.date}</p>
          <div class="table-actions" style="margin-top:0.75rem;">
            <button class="btn-edit" title="Edit" onclick="AdminApp.openModal('modal-gallery')">✏️</button>
            <button class="btn-delete" title="Hapus" onclick="AdminApp.openModal('modal-delete')">🗑️</button>
          </div>
        </div>
      </div>
    `).join('');
  },

  renderActivityFeed(id, data) {
    const feed = document.getElementById(id);
    if (!feed) return;
    feed.innerHTML = data.map(a => `<div class="activity-item"><div class="activity-dot" style="background:${a.color}"></div><div><div class="activity-text">${a.text}</div><div class="activity-time">${a.time}</div></div></div>`).join('');
  },

  renderChart(canvasId) {
    const ctx = document.getElementById(canvasId);
    if (!ctx || !window.Chart) return;
    if (ctx._chart) ctx._chart.destroy();
    const dark = this.isDark;
    ctx._chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['AKL','OTKP','BDP','PKM','TKJ'],
        datasets: [{ label:'Pendaftar 2026', data:[45,38,22,18,52], backgroundColor:['#2563EB','#10B981','#F59E0B','#8B5CF6','#0EA5E9'], borderRadius:8, borderSkipped:false }]
      },
      options: {
        responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{ display:false }},
        scales: {
          y: { beginAtZero:true, grid:{ color: dark?'#334155':'#F1F5F9' }, ticks:{ font:{size:11}, color: dark?'#94A3B8':'#64748B' }},
          x: { grid:{ display:false }, ticks:{ font:{size:11}, color: dark?'#94A3B8':'#64748B' }}
        }
      }
    });
  },

  toast(type, title, message) {
    const c = document.getElementById('admin-toast');
    if (!c) return;
    const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
    const colors = { success:'#10B981', error:'#EF4444', warning:'#F59E0B', info:'#2563EB' };
    const t = document.createElement('div');
    const bg = this.isDark ? '#1E293B' : 'white';
    t.style.cssText = `display:flex;align-items:flex-start;gap:0.75rem;padding:1rem 1.25rem;background:${bg};border-radius:12px;box-shadow:0 10px 25px rgba(0,0,0,0.15);border-left:4px solid ${colors[type]};min-width:260px;max-width:360px;animation:slideIn .3s ease;font-family:var(--font-body);`;
    t.innerHTML = `<span style="font-size:1.2rem;flex-shrink:0;">${icons[type]}</span><div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:0.85rem;color:var(--admin-text);margin-bottom:2px;">${title}</div><div style="font-size:0.8rem;color:var(--admin-text-muted);">${message}</div></div><button onclick="this.parentElement.remove()" style="background:none;border:none;cursor:pointer;color:var(--admin-text-muted);font-size:1rem;flex-shrink:0;">✕</button>`;
    c.appendChild(t);
    setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(20px)'; t.style.transition='all .3s'; setTimeout(()=>t.remove(),300); }, 4000);
  }
};

const _s = document.createElement('style');
_s.textContent = '@keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}';
document.head.appendChild(_s);
