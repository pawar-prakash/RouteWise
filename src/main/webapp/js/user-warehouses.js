// ===== USER WAREHOUSES =====

let allWarehouses = [];

function renderWarehouses(list) {
  const grid = document.getElementById('warehouses-grid');
  if (!list.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--gray);padding:40px;">No warehouses available</div>';
    return;
  }
  grid.innerHTML = list.map(w => {
    const cap = w.capacity || 0;
    const avail = w.availableSpace || 0;
    const used = cap > 0 ? Math.round(((cap - avail) / cap) * 100) : 0;
    const operatorName = w.operator ? w.operator.companyName : '—';
    return `
      <div class="card">
        <div class="card-body">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
            <div>
              <div style="font-size:16px;font-weight:700;">${w.name}</div>
              <div style="font-size:13px;color:var(--gray);margin-top:2px;">${w.location}</div>
            </div>
            <span class="status-badge ${avail > 0 ? 'status-available' : 'status-cancelled'}">${avail > 0 ? 'Available' : 'Full'}</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px;font-size:13px;">
            <div><span style="color:var(--gray);">Type:</span> ${w.warehouseType || '—'}</div>
            <div><span style="color:var(--gray);">Capacity:</span> ${cap} m³</div>
            <div><span style="color:var(--gray);">Available:</span> ${avail} m³</div>
            <div><span style="color:var(--gray);">Operator:</span> ${operatorName}</div>
          </div>
          <div style="background:var(--light);border-radius:8px;height:8px;margin-bottom:8px;">
            <div style="background:var(--primary);height:8px;border-radius:8px;width:${used}%;"></div>
          </div>
          <div style="font-size:12px;color:var(--gray);margin-bottom:16px;">${used}% capacity used</div>
          <button class="btn btn-primary" style="width:100%;" onclick="openBooking(${w.id}, '${w.name}')" ${avail <= 0 ? 'disabled' : ''}>Book Storage</button>
        </div>
      </div>`;
  }).join('');
}

function loadWarehouses() {
  apiFetch('/warehouses')
    .then(data => {
      allWarehouses = data;
      renderWarehouses(data);
    })
    .catch(() => {
      document.getElementById('warehouses-grid').innerHTML =
        '<div style="grid-column:1/-1;text-align:center;color:var(--gray);padding:40px;">No warehouses available</div>';
    });
}

window.openBooking = function(warehouseId, warehouseName) {
  document.getElementById('book-warehouse-id').value = warehouseId;
  document.getElementById('book-warehouse-name').textContent = warehouseName;
  const w = allWarehouses.find(x => x.id === warehouseId);
  const infoEl = document.getElementById('book-warehouse-info');
  if (w && infoEl) {
    infoEl.innerHTML = `📍 ${w.location} &nbsp;|&nbsp; ${w.warehouseType || 'General'} &nbsp;|&nbsp; ${w.availableSpace || 0} m³ available`;
  }
  const uid = sessionStorage.getItem('userId');
  const select = document.getElementById('book-shipment-select');
  select.innerHTML = '<option value="">-- Select a shipment --</option>';
  if (uid) {
    apiFetch(`/shipments/user/${uid}`)
      .then(shipments => {
        const eligible = shipments.filter(s =>
          s.status !== 'cancelled' && s.status !== 'stored' && s.status !== 'delivered'
        );
        eligible.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s.id;
          opt.textContent = `${s.trackingNumber || s.id} — ${s.origin} → ${s.destination}`;
          select.appendChild(opt);
        });
      }).catch(() => {});
  }
  openModal('modal-book-storage');
};

function initUserWarehouses() {
  loadWarehouses();

  document.getElementById('search-warehouses')?.addEventListener('input', function() {
    const q = this.value.toLowerCase();
    const filtered = allWarehouses.filter(w =>
      w.name.toLowerCase().includes(q) || w.location.toLowerCase().includes(q)
    );
    renderWarehouses(filtered);
  });

  document.getElementById('filter-type')?.addEventListener('change', function() {
    const val = this.value.toLowerCase();
    const filtered = val ? allWarehouses.filter(w => (w.warehouseType || '').toLowerCase() === val) : allWarehouses;
    renderWarehouses(filtered);
  });

  document.getElementById('book-storage-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = {
      warehouse: { id: parseInt(fd.get('warehouseId')) },
      shipment: { id: parseInt(fd.get('shipmentId')) },
      storageStartDate: fd.get('storageStartDate'),
      storageEndDate: fd.get('storageEndDate'),
      storageLocation: fd.get('storageLocation'),
      storageStatus: 'pending'
    };
    apiFetch('/warehouse-storages', { method: 'POST', body: JSON.stringify(data) })
      .then(() => {
        showToast('Storage booked successfully');
        closeModal('modal-book-storage');
        this.reset();
        loadWarehouses();
      })
      .catch(err => showToast('Booking failed: ' + err.message, 'error'));
  });
}

document.addEventListener('DOMContentLoaded', initUserWarehouses);
