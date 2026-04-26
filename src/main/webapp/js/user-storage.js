// ===== USER STORAGE BOOKINGS =====

let allStorageRecords = [];

function renderStorageRows(list) {
  const tbody = document.getElementById('user-storage-body');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--gray);">No storage bookings yet</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(s => {
    const label = s.shipment ? (s.shipment.trackingNumber || s.shipment.id) : '-';
    const warehouseName = s.warehouse ? s.warehouse.name : '-';
    const location = s.warehouse ? (s.warehouse.location || '-') : '-';
    const startDate = s.storageStartDate ? fmtDate(s.storageStartDate) : '-';
    const endDate = s.storageEndDate ? fmtDate(s.storageEndDate) : '-';
    const fee = s.storageFee != null ? '\u20B9' + s.storageFee : '-';
    const status = s.storageStatus || 'pending';

    let actionBtn = '';
    if (status === 'pending') {
      actionBtn = `<button class="btn btn-sm btn-danger" onclick="cancelStorageRequest(${s.id})">Cancel</button>`;
    } else if (status === 'approved') {
      actionBtn = `<span style="font-size:12px;color:var(--primary);white-space:nowrap;font-weight:600;">✓ Approved</span>`;
    } else if (status === 'stored') {
      actionBtn = `<button class="btn btn-sm btn-primary" onclick="requestRetrieval(${s.id})">Request Retrieval</button>`;
    } else if (status === 'retrieval_requested') {
      actionBtn = `<span style="font-size:12px;color:var(--gray);white-space:nowrap;">Awaiting approval</span>`;
    }

    return `<tr>
      <td>${label}</td>
      <td>${warehouseName}</td>
      <td>${location}</td>
      <td>${startDate}</td>
      <td>${endDate}</td>
      <td>${fee}</td>
      <td>${statusBadge(status)}</td>
      <td style="display:flex;gap:6px;align-items:center;">
        <button class="btn btn-sm btn-outline" onclick="viewStorage(${s.id})">View</button>
        ${actionBtn}
      </td>
    </tr>`;
  }).join('');
}

function loadUserStorage() {
  const uid = sessionStorage.getItem('userId');
  if (!uid) {
    document.getElementById('user-storage-body').innerHTML =
      '<tr><td colspan="8" style="text-align:center;color:var(--gray);">Please log in to view storage bookings</td></tr>';
    return;
  }
  apiFetch('/warehouse-storages/user/' + uid)
    .then(data => {
      allStorageRecords = Array.isArray(data) ? data : [];
      applyStorageFilters();
    })
    .catch(() => {
      document.getElementById('user-storage-body').innerHTML =
        '<tr><td colspan="8" style="text-align:center;color:var(--gray);">Failed to load storage records</td></tr>';
    });
}

function applyStorageFilters() {
  const q = (document.getElementById('search-storage')?.value || '').toLowerCase();
  const statusFilter = document.getElementById('filter-storage-status')?.value || '';
  let filtered = allStorageRecords;
  if (q) {
    filtered = filtered.filter(s => {
      const label = s.shipment ? String(s.shipment.trackingNumber || s.shipment.id) : '';
      const wname = s.warehouse ? (s.warehouse.name || '') : '';
      return label.toLowerCase().includes(q) || wname.toLowerCase().includes(q);
    });
  }
  if (statusFilter) filtered = filtered.filter(s => (s.storageStatus || '') === statusFilter);
  renderStorageRows(filtered);
}

window.cancelStorageRequest = function(id) {
  if (!confirm('Cancel this storage request?')) return;
  apiFetch(`/warehouse-storages/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'cancelled' }) })
    .then(() => { showToast('Storage request cancelled'); loadUserStorage(); })
    .catch(err => showToast('Error: ' + err.message, 'error'));
};

window.requestRetrieval = function(id) {
  if (!confirm('Send a retrieval request to the warehouse?')) return;
  apiFetch(`/warehouse-storages/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'retrieval_requested' }) })
    .then(() => { showToast('Retrieval request sent - awaiting warehouse approval'); closeModal('modal-view-storage'); loadUserStorage(); })
    .catch(err => showToast('Error: ' + err.message, 'error'));
};

window.viewStorage = function(id) {
  const s = allStorageRecords.find(x => x.id === id);
  if (!s) return;
  const status = s.storageStatus || 'pending';
  document.getElementById('vs-shipment').textContent = s.shipment ? (s.shipment.trackingNumber || s.shipment.id) : '-';
  document.getElementById('vs-warehouse').textContent = s.warehouse ? s.warehouse.name : '-';
  document.getElementById('vs-location').textContent = s.warehouse ? (s.warehouse.location || '-') : '-';
  document.getElementById('vs-start').textContent = s.storageStartDate ? fmtDate(s.storageStartDate) : '-';
  document.getElementById('vs-end').textContent = s.storageEndDate ? fmtDate(s.storageEndDate) : '-';
  document.getElementById('vs-fee').textContent = s.storageFee != null ? '\u20B9' + s.storageFee : '-';
  document.getElementById('vs-status').innerHTML = statusBadge(status);

  const modalBtn = document.getElementById('modal-action-btn');
  if (modalBtn) {
    if (status === 'pending') {
      modalBtn.textContent = 'Cancel Request';
      modalBtn.className = 'btn btn-danger';
      modalBtn.style.display = 'inline-block';
      modalBtn.onclick = () => cancelStorageRequest(id);
    } else if (status === 'approved') {
      modalBtn.style.display = 'none';
    } else if (status === 'stored') {
      modalBtn.textContent = 'Request Retrieval';
      modalBtn.className = 'btn btn-primary';
      modalBtn.style.display = 'inline-block';
      modalBtn.onclick = () => requestRetrieval(id);
    } else {
      modalBtn.style.display = 'none';
    }
  }
  openModal('modal-view-storage');
};

document.addEventListener('DOMContentLoaded', function() {
  loadUserStorage();
  setInterval(loadUserStorage, 15000);
  document.getElementById('search-storage')?.addEventListener('input', applyStorageFilters);
  document.getElementById('filter-storage-status')?.addEventListener('change', applyStorageFilters);
});
