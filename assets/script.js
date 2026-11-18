(() => {
  const root = document.documentElement;
  const saved = localStorage.getItem('g-rental-theme') || 'light';
  root.setAttribute('data-theme', saved);
  const lang = localStorage.getItem('g-rental-rtl') === 'true';
  if (lang) root.classList.add('rtl');

  function sync() {
    document.querySelectorAll('[data-theme-toggle]').forEach(b => b.textContent = root.getAttribute('data-theme') === 'dark' ? '☀' : '☾');
    document.querySelectorAll('[data-rtl-toggle]').forEach(b => b.textContent = root.classList.contains('rtl') ? 'LTR' : 'RTL');
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-theme-toggle]');
    if (t) {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('g-rental-theme', next);
      sync();
    }
    const r = e.target.closest('[data-rtl-toggle]');
    if (r) {
      root.classList.toggle('rtl');
      localStorage.setItem('g-rental-rtl', root.classList.contains('rtl'));
      sync();
    }
    const m = e.target.closest('[data-menu-toggle]');
    if (m) {
      const nav = document.querySelector('.nav-links');
      const isOpen = nav?.classList.toggle('open');
      m.setAttribute('aria-expanded', String(Boolean(isOpen)));
      m.textContent = isOpen ? '✕' : '☰';
    }

    const demoBtn = e.target.closest('[data-fill-demo]');
    if (demoBtn) {
      const email = document.getElementById('login-email');
      const pass = document.getElementById('login-password');
      if (email) email.value = 'demo@powerstore.example';
      if (pass) pass.value = 'power2026';
    }

    const eyeBtn = e.target.closest('[data-toggle-password]');
    if (eyeBtn) {
      const input = document.getElementById(eyeBtn.getAttribute('data-toggle-password'));
      if (input) {
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        eyeBtn.setAttribute('aria-pressed', String(show));
        eyeBtn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        eyeBtn.innerHTML = show
          ? '<svg viewBox="0 0 24 24"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.8 21.8 0 0 1 5.06-6.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
          : '<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
      }
    }

    const socialBtn = e.target.closest('[data-social-auth]');
    if (socialBtn) {
      e.preventDefault();
      const provider = socialBtn.getAttribute('data-social-auth') || 'Social';
      const msg = socialBtn.closest('.auth-card')?.querySelector('[data-form-message]');
      if (msg) msg.textContent = `Continuing with ${provider}... Opening your customer dashboard.`;
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 600);
    }

    const filterBtn = e.target.closest('[data-rental-filter]');
    if (filterBtn) {
      const status = filterBtn.getAttribute('data-rental-filter');
      document.querySelectorAll('[data-rental-filter]').forEach(b => b.classList.remove('active'));
      filterBtn.classList.add('active');
      document.querySelectorAll('#rentals-table-body tr').forEach(row => {
        row.style.display = (status === 'all' || row.getAttribute('data-status') === status) ? '' : 'none';
      });
    }

    const actionBtn = e.target.closest('[data-rental-action]');
    if (actionBtn) {
      const banner = document.getElementById('rental-status-banner');
      const text = document.getElementById('rental-status-text');
      if (banner && text) {
        text.textContent = actionBtn.getAttribute('data-rental-info') || `Viewing details for ${actionBtn.getAttribute('data-rental-action')}.`;
        banner.classList.add('show');
      }
    }

    if (e.target.closest('[data-close-banner]')) {
      document.getElementById('rental-status-banner')?.classList.remove('show');
    }

    const invBtn = e.target.closest('[data-invoice-id]');
    if (invBtn) {
      const idEl = document.getElementById('inv-detail-id');
      const metaEl = document.getElementById('inv-detail-meta');
      const badgeEl = document.getElementById('inv-detail-badge');
      const hireEl = document.getElementById('inv-detail-hire');
      const cableEl = document.getElementById('inv-detail-cable');
      const delEl = document.getElementById('inv-detail-delivery');
      const taxEl = document.getElementById('inv-detail-tax');
      const totalEl = document.getElementById('inv-detail-total');

      if (idEl) idEl.textContent = invBtn.getAttribute('data-invoice-id');
      if (metaEl) metaEl.textContent = `Rental ${invBtn.getAttribute('data-invoice-rental')} · ${invBtn.getAttribute('data-invoice-period')}`;
      if (badgeEl) {
        badgeEl.textContent = invBtn.getAttribute('data-invoice-status');
        badgeEl.className = `badge ${invBtn.getAttribute('data-invoice-status-class') || 'badge-paid'}`;
      }
      if (hireEl) hireEl.textContent = invBtn.getAttribute('data-invoice-hire');
      if (cableEl) cableEl.textContent = invBtn.getAttribute('data-invoice-cable');
      if (delEl) delEl.textContent = invBtn.getAttribute('data-invoice-delivery');
      if (taxEl) taxEl.textContent = invBtn.getAttribute('data-invoice-tax');
      if (totalEl) totalEl.textContent = invBtn.getAttribute('data-invoice-total');

      document.querySelectorAll('[data-invoice-id]').forEach(btn => {
        btn.classList.add('btn-outline');
      });
      invBtn.classList.remove('btn-outline');
    }

    if (e.target.closest('[data-print-invoice]')) {
      window.print();
    }
  });

  sync();
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const msg = form.querySelector('[data-form-message]');
      if (msg) msg.textContent = 'Thanks! Your request has been received. Our team will contact you shortly.';
      form.reset();
    });
  });

  const loginForm = document.querySelector('form[data-login-form]');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const msg = loginForm.querySelector('[data-form-message]');
      if (msg) msg.textContent = 'Signed in! Opening your customer dashboard...';
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 650);
    });
  }

  const bookingForm = document.querySelector('form[data-booking-form]');
  if (bookingForm) {
    const modelSel = bookingForm.querySelector('#book-model');
    const qtyInput = bookingForm.querySelector('#book-qty');
    const durSel = bookingForm.querySelector('#book-duration');
    const addonChecks = bookingForm.querySelectorAll('input[name="accessories"]');

    function updateEstimate() {
      const opt = modelSel?.selectedOptions[0];
      const rate = Number(opt?.getAttribute('data-rate') || 185);
      const qty = Math.max(1, Number(qtyInput?.value || 1));
      const days = Number(durSel?.value || 7);
      const durLabel = durSel?.selectedOptions[0]?.getAttribute('data-label') || `${days} Days`;

      let addonDaily = 0;
      const selectedAddons = [];
      addonChecks.forEach(cb => {
        if (cb.checked) {
          addonDaily += Number(cb.getAttribute('data-addon') || 0);
          selectedAddons.push(cb.value);
        }
      });

      const total = (rate * qty + addonDaily) * days;
      const estModel = document.getElementById('est-model');
      const estDur = document.getElementById('est-duration');
      const estAddons = document.getElementById('est-addons');
      const estTotal = document.getElementById('est-total');

      if (estModel && opt) estModel.textContent = `${opt.value} × ${qty}`;
      if (estDur) estDur.textContent = durLabel;
      if (estAddons) estAddons.textContent = selectedAddons.length ? selectedAddons.join(', ') : 'None selected';
      if (estTotal) estTotal.textContent = `$${total.toLocaleString()}`;
    }

    bookingForm.addEventListener('change', updateEstimate);
    bookingForm.addEventListener('input', updateEstimate);
    updateEstimate();

    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      const opt = modelSel?.selectedOptions[0];
      const modelName = opt?.value || 'Generator Unit';
      const qty = Math.max(1, Number(qtyInput?.value || 1));
      const startDate = bookingForm.querySelector('#book-date')?.value || '2026-11-22';
      const days = Number(durSel?.value || 7);
      const site = bookingForm.querySelector('#book-site')?.value.trim() || 'Assigned Site';
      const newId = `RNT-2026-${Math.floor(870 + Math.random() * 120)}`;

      const tbody = document.getElementById('rentals-table-body');
      if (tbody) {
        const tr = document.createElement('tr');
        tr.setAttribute('data-status', 'scheduled');

        const tdId = document.createElement('td');
        const strongId = document.createElement('strong');
        strongId.textContent = newId;
        tdId.appendChild(strongId);

        const tdUnit = document.createElement('td');
        tdUnit.textContent = qty > 1 ? `${modelName} (×${qty})` : modelName;

        const tdSite = document.createElement('td');
        tdSite.textContent = site;

        const tdDates = document.createElement('td');
        tdDates.textContent = `${startDate} (${days}d)`;

        const tdTel = document.createElement('td');
        tdTel.innerHTML = '<small>Booking confirmed · Prep queued</small><div class="progress-mini"><span style="width:100%"></span></div>';

        const tdStatus = document.createElement('td');
        tdStatus.innerHTML = '<span class="badge badge-scheduled">Scheduled</span>';

        const tdAct = document.createElement('td');
        const actBtn = document.createElement('button');
        actBtn.type = 'button';
        actBtn.className = 'btn btn-outline btn-sm';
        actBtn.setAttribute('data-rental-action', newId);
        actBtn.setAttribute('data-rental-info', `${newId} (${modelName} × ${qty}) scheduled for delivery to ${site} starting ${startDate} for ${days} days.`);
        actBtn.textContent = 'Details';
        tdAct.appendChild(actBtn);

        tr.append(tdId, tdUnit, tdSite, tdDates, tdTel, tdStatus, tdAct);
        tbody.prepend(tr);

        const activeFilter = document.querySelector('[data-rental-filter].active')?.getAttribute('data-rental-filter') || 'all';
        tr.style.display = (activeFilter === 'all' || activeFilter === 'scheduled') ? '' : 'none';
      }

      const transitKpi = document.getElementById('kpi-transit-count');
      if (transitKpi) {
        const cur = Number(transitKpi.textContent) || 0;
        transitKpi.textContent = String(cur + 1);
      }

      const msg = bookingForm.querySelector('[data-booking-message]');
      if (msg) msg.textContent = `Booking ${newId} confirmed for ${site}! Added to your rental tracker below.`;
      bookingForm.reset();
      if (qtyInput) qtyInput.value = '1';
      if (bookingForm.querySelector('#book-date')) bookingForm.querySelector('#book-date').value = '2026-11-22';
      updateEstimate();
    });
  }
})();
