// ===== WAREHOUSE MISC (profile, reviews, shipments) =====

let currentOperator = null;

function initWarehouseProfile() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;

  Promise.all([
    apiFetch(`/operators/${oid}`),
    apiFetch(`/warehouses/operator/${oid}`).catch(() => []),
    apiFetch(`/warehouse-storages/operator/${oid}`).catch(() => [])
  ]).then(([op, warehouses, records]) => {
    currentOperator = op;
    const user = op.user || {};
    const initial = (op.companyName || 'W').charAt(0).toUpperCase();
    document.getElementById('profile-avatar-initial').textContent = initial;
    document.getElementById('profile-company').textContent = op.companyName || '—';
    document.getElementById('profile-email').textContent = user.email || '—';
    document.getElementById('profile-license').textContent = op.licenseNumber || '—';
    document.getElementById('profile-service').textContent = op.serviceType || '—';
    document.getElementById('profile-since').textContent = fmtDate(op.createdAt);
    document.getElementById('stat-warehouses').textContent = warehouses.length;
    const active = records.filter(r => r.storageStatus === 'stored' || r.storageStatus === 'pending');
    document.getElementById('stat-active-storage').textContent = active.length;
    const revenue = records.reduce((sum, r) => sum + (r.storageFee || 0), 0);
    document.getElementById('stat-revenue').textContent = '₹' + revenue.toLocaleString('en-IN');
  }).catch(() => {});

  document.getElementById('edit-profile-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    apiFetch(`/operators/${oid}`, { method: 'PUT', body: JSON.stringify({
      companyName: fd.get('companyName'),
      licenseNumber: fd.get('licenseNumber'),
      serviceType: currentOperator?.serviceType
    })})
      .then(op => {
        currentOperator = op;
        document.getElementById('profile-company').textContent = op.companyName || '—';
        document.getElementById('profile-avatar-initial').textContent = (op.companyName || 'W').charAt(0).toUpperCase();
        document.getElementById('profile-license').textContent = op.licenseNumber || '—';
        sessionStorage.setItem('userName', op.companyName);
        const nameEl = document.getElementById('sidebar-name');
        const avatarEl = document.getElementById('sidebar-avatar');
        if (nameEl) nameEl.textContent = op.companyName;
        if (avatarEl) avatarEl.textContent = (op.companyName || 'W').charAt(0).toUpperCase();
        closeModal('modal-edit-profile');
        showToast('Profile updated');
      })
      .catch(err => showToast('Update failed: ' + err.message, 'error'));
  });
}

window.openWarehouseEditProfile = function() {
  if (!currentOperator) return;
  document.getElementById('edit-company').value = currentOperator.companyName || '';
  document.getElementById('edit-license').value = currentOperator.licenseNumber || '';
  openModal('modal-edit-profile');
};

function initWarehouseReviews() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;

  let allReviews = [];

  function renderReviews(list) {
    const tbody = document.getElementById('warehouse-reviews-body');
    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--gray);">No reviews yet</td></tr>';
      return;
    }
    tbody.innerHTML = list.map(r => {
      const stars = '★'.repeat(r.rating || 0) + '☆'.repeat(5 - (r.rating || 0));
      const color = (r.rating || 0) >= 4 ? 'var(--accent)' : (r.rating || 0) >= 3 ? '#f97316' : 'var(--danger)';
      return `<tr>
        <td>${r.shipment ? (r.shipment.trackingNumber || r.shipment.id) : '—'}</td>
        <td>${r.user ? r.user.name : '—'}</td>
        <td><span style="color:${color};font-size:15px;">${stars}</span></td>
        <td>${r.comment || '—'}</td>
        <td>${fmtDate(r.createdAt)}</td>
      </tr>`;
    }).join('');
  }

  function applyReviewFilters() {
    const q = (document.getElementById('search-wh-reviews')?.value || '').toLowerCase();
    const minRating = parseInt(document.getElementById('filter-wh-rating')?.value || '0');
    let filtered = allReviews;
    if (q) filtered = filtered.filter(r => {
      const tracking = r.shipment ? String(r.shipment.trackingNumber || r.shipment.id) : '';
      const user = r.user ? (r.user.name || '') : '';
      return tracking.toLowerCase().includes(q) || user.toLowerCase().includes(q);
    });
    if (minRating) filtered = filtered.filter(r => (r.rating || 0) >= minRating);
    renderReviews(filtered);
  }

  apiFetch(`/reviews/operator/${oid}`)
    .then(data => {
      allReviews = Array.isArray(data) ? data : [];
      applyReviewFilters();
    }).catch(() => {});

  document.getElementById('search-wh-reviews')?.addEventListener('input', applyReviewFilters);
  document.getElementById('filter-wh-rating')?.addEventListener('change', applyReviewFilters);
  setInterval(() => {
    apiFetch(`/reviews/operator/${oid}`)
      .then(data => { allReviews = Array.isArray(data) ? data : []; applyReviewFilters(); }).catch(() => {});
  }, 15000);
}

function initWarehouseShipments() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;

  let allRecords = [];

  function renderStored(list) {
    const tbody = document.getElementById('stored-shipments-body');
    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="11" style="text-align:center;color:var(--gray);">No stored shipments</td></tr>';
      return;
    }
    tbody.innerHTML = list.map(r => {
      const s = r.shipment || {};
      const user = s.user || {};
      return `<tr>
        <td>${s.trackingNumber || s.id || '—'}</td>
        <td>${user.name || '—'}</td>
        <td>${s.origin || '—'}</td>
        <td>${s.destination || '—'}</td>
        <td>${s.cargoType || '—'}</td>
        <td>${s.weight ? s.weight + ' kg' : '—'}</td>
        <td>${s.volume ? s.volume + ' m³' : '—'}</td>
        <td>${r.warehouse ? r.warehouse.name : '—'}</td>
        <td>${r.storageLocation || '—'}</td>
        <td>${fmtDate(r.storageStartDate)}</td>
        <td>${r.storageFee != null ? '₹' + r.storageFee : '—'}</td>
      </tr>`;
    }).join('');
  }

  function applyStoredFilters() {
    const q = (document.getElementById('search-stored')?.value || '').toLowerCase();
    const wid = document.getElementById('filter-warehouse')?.value || '';
    let filtered = allRecords.filter(r => r.storageStatus === 'stored');
    if (q) filtered = filtered.filter(r => {
      const s = r.shipment || {};
      return (s.trackingNumber || '').toLowerCase().includes(q) ||
             (s.origin || '').toLowerCase().includes(q) ||
             (s.destination || '').toLowerCase().includes(q);
    });
    if (wid) filtered = filtered.filter(r => r.warehouse && String(r.warehouse.id) === wid);
    renderStored(filtered);
  }

  apiFetch(`/warehouse-storages/operator/${oid}`)
    .then(data => {
      allRecords = Array.isArray(data) ? data : [];
      applyStoredFilters();
    }).catch(() => {});

  // populate warehouse filter from all operator warehouses
  apiFetch(`/warehouses/operator/${oid}`)
    .then(warehouses => {
      const sel = document.getElementById('filter-warehouse');
      if (!sel) return;
      sel.innerHTML = '<option value="">All Warehouses</option>';
      warehouses.forEach(w => {
        const opt = document.createElement('option');
        opt.value = w.id;
        opt.textContent = w.name;
        sel.appendChild(opt);
      });
    }).catch(() => {});

  document.getElementById('search-stored')?.addEventListener('input', applyStoredFilters);
  document.getElementById('filter-warehouse')?.addEventListener('change', applyStoredFilters);
  setInterval(() => {
    apiFetch(`/warehouse-storages/operator/${oid}`)
      .then(data => { allRecords = Array.isArray(data) ? data : []; applyStoredFilters(); }).catch(() => {});
  }, 15000);
}

document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('profile-company')) initWarehouseProfile();
  if (document.getElementById('warehouse-reviews-body')) initWarehouseReviews();
  if (document.getElementById('stored-shipments-body')) initWarehouseShipments();
});
