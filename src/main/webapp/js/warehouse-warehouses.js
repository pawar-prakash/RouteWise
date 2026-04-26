// ===== WAREHOUSE — MY WAREHOUSES =====

let allWarehouses = [];

function renderWarehouses(list) {
  const container = document.getElementById('warehouses-container');
  if (!list.length) {
    container.innerHTML = '<p style="color:var(--gray);">No warehouses found. Add your first warehouse.</p>';
    return;
  }
  container.innerHTML = list.map(w => {
    const cap = w.capacity || 0;
    const avail = w.availableSpace || 0;
    const used = cap > 0 ? Math.round(((cap - avail) / cap) * 100) : 0;
    const barColor = used >= 90 ? 'var(--danger)' : used >= 60 ? 'var(--warning)' : 'var(--primary)';
    const badge = avail > 0
      ? '<span class="status-badge status-available">Available</span>'
      : '<span class="status-badge status-cancelled">Full</span>';
    const price = w.pricePerVolume != null ? '₹' + w.pricePerVolume + '/m³' : '—';
    return `<div class="wh-card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
        <div>
          <div style="font-size:16px;font-weight:700;">${w.name}</div>
          <div style="font-size:13px;color:var(--gray);margin-top:2px;">${w.location || '—'}</div>
        </div>
        ${badge}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px;margin-bottom:12px;">
        <div><span style="color:var(--gray);">Type:</span> ${w.warehouseType || '—'}</div>
        <div><span style="color:var(--gray);">Capacity:</span> ${cap} m³</div>
        <div><span style="color:var(--gray);">Available:</span> ${avail} m³</div>
        <div><span style="color:var(--gray);">Price/m³:</span> ${price}</div>
      </div>
      <div class="capacity-bar"><div style="background:${barColor};height:8px;border-radius:4px;width:${used}%;"></div></div>
      <div style="font-size:12px;color:${used >= 90 ? 'var(--danger)' : 'var(--gray)'};margin-bottom:16px;">${used}% capacity used</div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline btn-sm" onclick="editWarehouse(${w.id})" style="flex:1;">Edit</button>
      </div>
    </div>`;
  }).join('');
}

function loadWarehouses() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;
  apiFetch(`/warehouses/operator/${oid}`)
    .then(data => {
      allWarehouses = Array.isArray(data) ? data : [];
      applyFilters();
    })
    .catch(() => {
      document.getElementById('warehouses-container').innerHTML =
        '<p style="color:var(--gray);">Failed to load warehouses.</p>';
    });
}

function applyFilters() {
  const q = (document.getElementById('search-warehouses')?.value || '').toLowerCase();
  const type = document.getElementById('filter-type')?.value || '';
  let filtered = allWarehouses;
  if (q) filtered = filtered.filter(w => w.name.toLowerCase().includes(q) || (w.location || '').toLowerCase().includes(q));
  if (type) filtered = filtered.filter(w => (w.warehouseType || '') === type);
  renderWarehouses(filtered);
}

window.deleteWarehouse = function(id) {
  if (!confirm('Delete this warehouse? This cannot be undone.')) return;
  apiFetch(`/warehouses/${id}`, { method: 'DELETE' })
    .then(() => { showToast('Warehouse deleted'); closeModal('modal-edit-warehouse'); loadWarehouses(); })
    .catch(err => showToast('Delete failed: ' + err.message, 'error'));
};

window.editWarehouse = function(id) {
  const w = allWarehouses.find(x => x.id === id);
  if (!w) { showToast('Warehouse not found', 'error'); return; }
  populateEditForm(w);
};

function populateEditForm(w) {
  const form = document.getElementById('edit-warehouse-form');
  if (!form) return;
  form.dataset.id = w.id;
  form.querySelector('[name="name"]').value = w.name || '';
  form.querySelector('[name="location"]').value = w.location || '';
  form.querySelector('[name="capacity"]').value = w.capacity || '';
  const availEl = form.querySelector('[name="availableSpace"]');
  if (availEl) availEl.value = w.availableSpace != null ? w.availableSpace : '';
  form.querySelector('[name="warehouseType"]').value = w.warehouseType || 'general';
  const priceEl = form.querySelector('[name="pricePerVolume"]');
  if (priceEl) priceEl.value = w.pricePerVolume || '';
  openModal('modal-edit-warehouse');
}


document.addEventListener('DOMContentLoaded', function() {
  const oid = sessionStorage.getItem('operatorId');

  loadWarehouses();
  setInterval(loadWarehouses, 15000);

  document.getElementById('search-warehouses')?.addEventListener('input', applyFilters);
  document.getElementById('filter-type')?.addEventListener('change', applyFilters);

  document.getElementById('add-warehouse-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    data.operator = { id: parseInt(oid) };
    if (data.capacity) data.capacity = parseFloat(data.capacity);
    if (data.availableSpace) data.availableSpace = parseFloat(data.availableSpace);
    if (data.pricePerVolume) data.pricePerVolume = parseFloat(data.pricePerVolume);
    else delete data.pricePerVolume;
    apiFetch('/warehouses', { method: 'POST', body: JSON.stringify(data) })
      .then(() => { showToast('Warehouse added'); closeModal('modal-add-warehouse'); this.reset(); loadWarehouses(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });

  document.getElementById('edit-warehouse-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = this.dataset.id;
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    if (data.capacity !== '') data.capacity = parseFloat(data.capacity); else delete data.capacity;
    if (data.availableSpace !== '') data.availableSpace = parseFloat(data.availableSpace); else delete data.availableSpace;
    if (data.pricePerVolume !== '') data.pricePerVolume = parseFloat(data.pricePerVolume); else delete data.pricePerVolume;
    apiFetch(`/warehouses/${id}`, { method: 'PUT', body: JSON.stringify(data) })
      .then(() => { showToast('Warehouse updated'); closeModal('modal-edit-warehouse'); loadWarehouses(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });
});
