// ===== USER SHIPMENTS =====

function loadUserShipments() {
  const uid = sessionStorage.getItem('userId');
  const tbody = document.getElementById('shipments-body');
  if (!uid) {
    if (tbody) tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>';
    return;
  }
  apiFetch(`/shipments/user/${uid}`)
    .then(shipments => {
      tbody.innerHTML = shipments.length ? shipments.map(s => `
        <tr>
          <td>${s.trackingNumber || s.id}</td>
          <td>${s.origin || '—'}</td>
          <td>${s.destination || '—'}</td>
          <td>${s.cargoType || '—'}</td>
          <td>${s.weight || '—'}</td>
          <td>${s.volume || '—'}</td>
          <td>${statusBadge(s.status)}</td>
          <td>${fmtDate(s.pickupDate)}</td>
          <td>
            <button class="btn btn-outline btn-sm" onclick="viewShipment(${s.id})">View</button>
            <button class="btn btn-outline btn-sm" onclick="editShipment(${s.id})">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteShipment(${s.id})">Delete</button>
          </td>
        </tr>`).join('') : '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>';
    })
    .catch(() => {
      if (tbody) tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>';
    });
}

window.viewShipment = function(id) {
  apiFetch(`/shipments/${id}`).then(s => {
    document.getElementById('view-tracking').textContent = s.trackingNumber || s.shipmentId;
    document.getElementById('view-status').innerHTML = statusBadge(s.status);
    document.getElementById('view-origin').textContent = s.origin || '—';
    document.getElementById('view-destination').textContent = s.destination || '—';
    document.getElementById('view-cargo').textContent = s.cargoType || '—';
    document.getElementById('view-weight').textContent = s.weight ? s.weight + ' kg' : '—';
    document.getElementById('view-volume').textContent = s.volume ? s.volume + ' m³' : '—';
    document.getElementById('view-pickup').textContent = fmtDate(s.pickupDate);
    document.getElementById('view-delivery').textContent = fmtDate(s.deliveryDate);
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
  }).catch(() => showToast('Failed to load shipment', 'error'));
};

window.editShipment = function(id) {
  apiFetch(`/shipments/${id}`).then(s => {
    const form = document.getElementById('edit-shipment-form');
    form.dataset.id = id;
    form.elements['origin'].value = s.origin || '';
    form.elements['destination'].value = s.destination || '';
    form.elements['cargoType'].value = s.cargoType || '';
    form.elements['weight'].value = s.weight || '';
    form.elements['volume'].value = s.volume || '';
    form.elements['status'].value = s.status || 'pending';
    if (s.pickupDate) form.elements['pickupDate'].value = s.pickupDate.slice(0, 16);
    if (s.deliveryDate) form.elements['deliveryDate'].value = s.deliveryDate.slice(0, 16);
    openModal('modal-edit-shipment');
  }).catch(() => showToast('Failed to load shipment', 'error'));
};

window.deleteShipment = function(id) {
  if (!confirm('Delete this shipment?')) return;
  apiFetch(`/shipments/${id}`, { method: 'DELETE' })
    .then(() => { showToast('Shipment deleted'); loadUserShipments(); })
    .catch(err => showToast('Delete failed: ' + err.message, 'error'));
};

function initUserShipments() {
  loadUserShipments();
  const uid = sessionStorage.getItem('userId');

  document.getElementById('new-shipment-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    data.user = { id: uid };
    apiFetch('/shipments', { method: 'POST', body: JSON.stringify(data) })
      .then(() => { showToast('Shipment created'); closeModal('modal-new-shipment'); this.reset(); loadUserShipments(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });

  document.getElementById('edit-shipment-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = this.dataset.id;
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    apiFetch(`/shipments/${id}`, { method: 'PUT', body: JSON.stringify(data) })
      .then(() => { showToast('Shipment updated'); closeModal('modal-edit-shipment'); loadUserShipments(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });

  document.getElementById('search-shipments')?.addEventListener('input', function() {
    const q = this.value.toLowerCase();
    document.querySelectorAll('#shipments-body tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });

  document.getElementById('filter-status')?.addEventListener('change', function() {
    const val = this.value.toLowerCase();
    document.querySelectorAll('#shipments-body tr').forEach(row => {
      row.style.display = !val || row.textContent.toLowerCase().includes(val) ? '' : 'none';
    });
  });

  // live update every 15 seconds
  setInterval(loadUserShipments, 15000);
}

document.addEventListener('DOMContentLoaded', initUserShipments);
