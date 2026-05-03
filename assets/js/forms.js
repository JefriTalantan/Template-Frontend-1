(function() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: { el: form.querySelector('#contact-name'), validate: v => v.trim().length >= 2, msg: 'Nama minimal 2 karakter' },
    email: { el: form.querySelector('#contact-email'), validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Format email tidak valid' },
    subject: { el: form.querySelector('#contact-subject'), validate: v => v.trim() !== '', msg: 'Pilih subjek pesan' },
    message: { el: form.querySelector('#contact-message'), validate: v => v.trim().length >= 10, msg: 'Pesan minimal 10 karakter' }
  };

  function showError(field, msg) {
    field.el.classList.add('error');
    field.el.classList.remove('success');
    let errEl = field.el.parentElement.querySelector('.form-error');
    if (!errEl) {
      errEl = document.createElement('p');
      errEl.className = 'form-error';
      field.el.parentElement.appendChild(errEl);
    }
    errEl.textContent = '⚠ ' + msg;
  }

  function showSuccess(field) {
    field.el.classList.remove('error');
    field.el.classList.add('success');
    const errEl = field.el.parentElement.querySelector('.form-error');
    if (errEl) errEl.remove();
  }

  function validateField(key) {
    const field = fields[key];
    if (!field.el) return true;
    const value = field.el.value;
    if (field.validate(value)) { showSuccess(field); return true; }
    else { showError(field, field.msg); return false; }
  }

  Object.keys(fields).forEach(key => {
    if (!fields[key].el) return;
    let timer;
    fields[key].el.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => validateField(key), 400);
    });
    fields[key].el.addEventListener('blur', () => validateField(key));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    Object.keys(fields).forEach(key => { if (!validateField(key)) valid = false; });

    if (valid) {
      showToast('success', 'Pesan Terkirim!', 'Terima kasih telah menghubungi kami. Kami akan segera merespons pesan Anda.');
      form.reset();
      Object.keys(fields).forEach(key => {
        if (fields[key].el) { fields[key].el.classList.remove('success', 'error'); }
      });
    }
  });

  function showToast(type, title, message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type]}</span>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-dismiss" onclick="this.parentElement.remove()">✕</button>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
  }
})();
