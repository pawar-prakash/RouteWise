// ===== WAREHOUSE STORAGE RECORDS =====

let allRecords = [];

function renderRecords(list) {
  const tbody = document.getElementById('storage-records-body');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No storage records found</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(r => {
    const tracking = r.shipment ? (r.shipment.trackingNumber || r.shipment.id) : '—';
    const userName = r.shipment && r.shipment.user ? r.shipment.user.name : '—';
    const warehouseName = r.warehouse ? r.warehouse.name : '—';
    const isRetrievalRequested = r.storageStatus === 'retrieval_requested';
    const isPending = r.storageStatus === 'pending';
    const isApproved = r.storageStatus === 'approved';
    return `<tr>
      <td>${tracking}</td>
      <td>${userName}</td>
      <td>${warehouseName}</td>
      <td>${r.storageLocation || '—'}</td>
      <td>${fmtDate(r.storageStartDate)}</td>
      <td>${fmtDate(r.storageEndDate)}</td>
      <td>${r.storageFee != null ? '₹' + r.storageFee : '—'}</td>
      <td>${statusBadge(r.storageStatus)}</td>
      <td style="display:flex;gap:6px;">
        <button class="btn btn-outline btn-sm" onclick="editStorageRecord(${r.id})">Edit</button>
        ${isPending ? `<button class="btn btn-primary btn-sm" onclick="approveStorage(${r.id})">Approve</button>` : ''}
        ${isApproved ? `<button class="btn btn-primary btn-sm" onclick="markStored(${r.id})">Mark Stored</button>` : ''}
        ${isRetrievalRequested ? `<button class="btn btn-primary btn-sm" onclick="approveRetrieval(${r.id})">Approve Retrieval</button>` : ''}
      </td>
    </tr>`;
  }).join('');
}

function loadStorageRecords() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;
  apiFetch(`/warehouse-storages/operator/${oid}`)
    .then(data => {
      allRecords = Array.isArray(data) ? data : [];
      applyFilters();
    })
    .catch(() => {
      document.getElementById('storage-records-body').innerHTML =
        '<tr><td colspan="9" style="text-align:center;color:var(--gray);">Failed to load records</td></tr>';
    });
}

function applyFilters() {
  const q = (document.getElementById('search-storage')?.value || '').toLowerCase();
  const statusFilter = document.getElementById('filter-status')?.value || '';
  let filtered = allRecords;
  if (q) {
    filtered = filtered.filter(r => {
      const tracking = r.shipment ? String(r.shipment.trackingNumber || r.shipment.id) : '';
      const wname = r.warehouse ? (r.warehouse.name || '') : '';
      return tracking.toLowerCase().includes(q) || wname.toLowerCase().includes(q);
    });
  }
  if (statusFilter) filtered = filtered.filter(r => r.storageStatus === statusFilter);
  renderRecords(filtered);
}

window.approveStorage = function(id) {
  if (!confirm('Approve this storage request?')) return;
  apiFetch(`/warehouse-storages/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'approved' }) })
    .then(() => { showToast('Storage request approved'); loadStorageRecords(); })
    .catch(err => showToast('Error: ' + err.message, 'error'));
};

window.markStored = function(id) {
  if (!confirm('Mark goods as stored? This will update available space.')) return;
  apiFetch(`/warehouse-storages/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'stored' }) })
    .then(() => { showToast('Goods marked as stored'); loadStorageRecords(); })
    .catch(err => showToast('Error: ' + err.message, 'error'));
};

window.approveRetrieval = function(id) {
  if (!confirm('Approve retrieval and release these goods?')) return;
  apiFetch(`/warehouse-storages/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'retrieved' }) })
    .then(() => { showToast('Retrieval approved'); loadStorageRecords(); })
    .catch(err => showToast('Error: ' + err.message, 'error'));
};

window.editStorageRecord = function(id) {
  const r = allRecords.find(x => x.id === id);
  if (!r) return;
  const form = document.getElementById('edit-storage-form');
  form.dataset.id = id;
  form.elements['storageLocation'].value = r.storageLocation || '';
  form.elements['storageStartDate'].value = r.storageStartDate ? r.storageStartDate.slice(0, 16) : '';
  form.elements['storageEndDate'].value = r.storageEndDate ? r.storageEndDate.slice(0, 16) : '';
  form.elements['storageFee'].value = r.storageFee || '';
  form.elements['storageStatus'].value = r.storageStatus || 'stored';
  openModal('modal-edit-storage');
};

document.addEventListener('DOMContentLoaded', function() {
  loadStorageRecords();
  setInterval(loadStorageRecords, 15000);

  document.getElementById('search-storage')?.addEventListener('input', applyFilters);
  document.getElementById('filter-status')?.addEventListener('change', applyFilters);

  document.getElementById('edit-storage-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = this.dataset.id;
    const fd = new FormData(this);
    const data = {
      storageLocation: fd.get('storageLocation'),
      storageStartDate: fd.get('storageStartDate'),
      storageEndDate: fd.get('storageEndDate'),
      storageFee: fd.get('storageFee') ? parseFloat(fd.get('storageFee')) : null,
      storageStatus: fd.get('storageStatus')
    };
    apiFetch(`/warehouse-storages/${id}`, { method: 'PUT', body: JSON.stringify(data) })
      .then(() => { showToast('Record updated'); closeModal('modal-edit-storage'); loadStorageRecords(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });
});
