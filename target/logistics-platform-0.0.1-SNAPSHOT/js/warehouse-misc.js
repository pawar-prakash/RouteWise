// ===== WAREHOUSE MISC (profile, reviews, shipments) =====

function initWarehouseProfile() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;
  apiFetch(`/operators/${oid}`)
    .then(op => {
      document.getElementById('profile-company').textContent = op.companyName || '—';
      document.getElementById('profile-email').textContent = op.user ? op.user.email : '—';
      document.getElementById('profile-license').textContent = op.licenseNumber || '—';
      document.getElementById('profile-service').textContent = op.serviceType || '—';
    }).catch(() => {});

  document.getElementById('edit-profile-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    apiFetch(`/operators/${oid}`, { method: 'PUT', body: JSON.stringify(data) })
      .then(() => { showToast('Profile updated'); closeModal('modal-edit-profile'); initWarehouseProfile(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });
}

function initWarehouseReviews() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;
  apiFetch(`/reviews/operator/${oid}`)
    .then(reviews => {
      const tbody = document.getElementById('warehouse-reviews-body');
      tbody.innerHTML = reviews.length ? reviews.map(r => `
        <tr>
          <td>${r.shipment ? (r.shipment.trackingNumber || r.shipment.shipmentId) : '—'}</td>
          <td>${r.user ? r.user.name : '—'}</td>
          <td>${'★'.repeat(r.rating || 0)}${'☆'.repeat(5 - (r.rating || 0))}</td>
          <td>${r.reviewType || '—'}</td>
          <td>${r.comment || '—'}</td>
          <td>${fmtDate(r.reviewDate)}</td>
        </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--gray);">No reviews yet</td></tr>';
    }).catch(() => {});
}

function initWarehouseShipments() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;
  apiFetch(`/warehouse-storage/operator/${oid}`)
    .then(records => {
      const tbody = document.getElementById('stored-shipments-body');
      tbody.innerHTML = records.length ? records.map(r => `
        <tr>
          <td>${r.shipment ? (r.shipment.trackingNumber || r.shipment.shipmentId) : '—'}</td>
          <td>${r.shipment ? r.shipment.origin : '—'}</td>
          <td>${r.shipment ? r.shipment.destination : '—'}</td>
          <td>${r.warehouse ? r.warehouse.name : '—'}</td>
          <td>${r.storageLocation || '—'}</td>
          <td>${fmtDate(r.storageStartDate)}</td>
          <td>${statusBadge(r.storageStatus)}</td>
          <td>₹${(r.storageFee || 0).toLocaleString('en-IN')}</td>
        </tr>`).join('') : '<tr><td colspan="8" style="text-align:center;color:var(--gray);">No stored shipments</td></tr>';
    }).catch(() => {});
}

document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('profile-company')) initWarehouseProfile();
  if (document.getElementById('warehouse-reviews-body')) initWarehouseReviews();
  if (document.getElementById('stored-shipments-body')) initWarehouseShipments();
});
