// ===== USER SHIPMENTS =====

let allShipments = [];

function renderShipments(list) {
  const tbody = document.getElementById('shipments-body');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(s => {
    const cancelBtn = s.status === 'pending' || s.status === 'transport_requested'
      ? `<button class="btn btn-danger btn-sm" onclick="openCancelModal(${s.id})">Cancel</button>`
      : '';
    return `<tr>
      <td>${s.trackingNumber || s.id}</td>
      <td>${s.origin || '—'}</td>
      <td>${s.destination || '—'}</td>
      <td>${s.cargoType || '—'}</td>
      <td>${s.weight || '—'}</td>
      <td>${s.volume || '—'}</td>
      <td>${statusBadge(s.status)}</td>
      <td>${fmtDate(s.pickupDate)}</td>
      <td style="display:flex;gap:6px;">
        <button class="btn btn-outline btn-sm" onclick="viewShipment(${s.id})">View</button>
        ${cancelBtn}
      </td>
    </tr>`;
  }).join('');
}

function loadUserShipments() {
  const uid = sessionStorage.getItem('userId');
  const tbody = document.getElementById('shipments-body');
  if (!uid) {
    if (tbody) tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>';
    return;
  }
  apiFetch(`/shipments/user/${uid}`)
    .then(data => {
      allShipments = Array.isArray(data) ? data : [];
      applyShipmentFilters();
    })
    .catch(() => {
      if (tbody) tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>';
    });
}

function applyShipmentFilters() {
  const q = (document.getElementById('search-shipments')?.value || '').toLowerCase();
  const statusFilter = document.getElementById('filter-status')?.value || '';
  let filtered = allShipments;
  if (q) filtered = filtered.filter(s =>
    (s.trackingNumber || '').toLowerCase().includes(q) ||
    (s.origin || '').toLowerCase().includes(q) ||
    (s.destination || '').toLowerCase().includes(q)
  );
  if (statusFilter) filtered = filtered.filter(s => s.status === statusFilter);
  renderShipments(filtered);
}

window.viewShipment = function(id) {
  const s = allShipments.find(x => x.id === id);
  if (!s) return;
  document.getElementById('view-tracking').textContent = s.trackingNumber || s.id;
  document.getElementById('view-status').innerHTML = statusBadge(s.status);
  document.getElementById('view-origin').textContent = s.origin || '—';
  document.getElementById('view-destination').textContent = s.destination || '—';
  document.getElementById('view-cargo').textContent = s.cargoType || '—';
  document.getElementById('view-weight').textContent = s.weight ? s.weight + ' kg' : '—';
  document.getElementById('view-volume').textContent = s.volume ? s.volume + ' m³' : '—';
  document.getElementById('view-pickup').textContent = fmtDate(s.pickupDate);
  document.getElementById('view-delivery').textContent = fmtDate(s.deliveryDate);

  const cancelReasonEl = document.getElementById('view-cancel-reason');
  if (s.cancellationReason) {
    document.getElementById('view-cancel-reason-text').textContent = s.cancellationReason;
    cancelReasonEl.style.display = 'block';
  } else {
    cancelReasonEl.style.display = 'none';
  }

  document.getElementById('view-driver-section').style.display = 'none';
  apiFetch(`/transport-assignments/shipment/${id}`)
    .then(a => {
      if (a && a.driverName) {
        document.getElementById('view-driver-name').textContent = a.driverName || '—';
        document.getElementById('view-driver-contact').textContent = a.driverContact || '—';
        document.getElementById('view-truck-plate').textContent = a.truck ? a.truck.licensePlate : '—';
        document.getElementById('view-est-delivery').textContent = fmtDate(a.estimatedDelivery);
        document.getElementById('view-driver-section').style.display = 'block';
      }
    }).catch(() => {});
  openModal('modal-view-shipment');
};

window.openCancelModal = function(id) {
  document.getElementById('cancel-shipment-form').dataset.id = id;
  document.getElementById('cancel-shipment-form').querySelector('textarea').value = '';
  openModal('modal-cancel-shipment');
};

function initUserShipments() {
  loadUserShipments();
  const uid = sessionStorage.getItem('userId');
  setInterval(loadUserShipments, 15000);

  document.getElementById('new-shipment-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    data.user = { id: parseInt(uid) };
    if (data.weight) data.weight = parseFloat(data.weight); else delete data.weight;
    if (data.volume) data.volume = parseFloat(data.volume); else delete data.volume;
    apiFetch('/shipments', { method: 'POST', body: JSON.stringify(data) })
      .then(() => { showToast('Shipment created'); closeModal('modal-new-shipment'); this.reset(); loadUserShipments(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });

  document.getElementById('cancel-shipment-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = this.dataset.id;
    const reason = this.querySelector('textarea').value.trim();
    if (!reason) { showToast('Please provide a reason', 'error'); return; }
    apiFetch(`/shipments/${id}/cancel`, { method: 'PATCH', body: JSON.stringify({ reason }) })
      .then(() => { showToast('Shipment cancelled'); closeModal('modal-cancel-shipment'); loadUserShipments(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });

  document.getElementById('search-shipments')?.addEventListener('input', applyShipmentFilters);
  document.getElementById('filter-status')?.addEventListener('change', applyShipmentFilters);
}

document.addEventListener('DOMContentLoaded', initUserShipments);
