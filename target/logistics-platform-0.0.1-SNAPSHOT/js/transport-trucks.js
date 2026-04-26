// ===== TRANSPORT TRUCKS =====

function loadTrucks() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;
  apiFetch(`/trucks/provider/${pid}`)
    .then(trucks => {
      const container = document.getElementById('trucks-container');
      container.innerHTML = trucks.length ? trucks.map(t => `
        <div class="truck-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
            <div>
              <div style="font-size:16px;font-weight:700;">${t.licensePlate}</div>
              <div style="font-size:13px;color:var(--gray);">${t.truckType || '—'}</div>
            </div>
            ${statusBadge(t.status)}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px;margin-bottom:12px;">
            <div><span style="color:var(--gray);">Capacity:</span> ${t.capacity || '—'} tons</div>
            <div><span style="color:var(--gray);">Location:</span> ${t.currentLocation || '—'}</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-outline btn-sm" onclick="editTruck(${t.truckId})" style="flex:1;">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteTruck(${t.truckId})">Delete</button>
          </div>
        </div>`).join('') : '<p style="color:var(--gray);">No trucks found. Add your first truck.</p>';
    }).catch(() => {});
}

window.editTruck = function(id) {
  apiFetch(`/trucks/${id}`).then(t => {
    const form = document.getElementById('edit-truck-form');
    form.dataset.id = id;
    form.elements['licensePlate'].value = t.licensePlate || '';
    form.elements['truckType'].value = t.truckType || '';
    form.elements['capacity'].value = t.capacity || '';
    form.elements['status'].value = t.status || 'available';
    form.elements['currentLocation'].value = t.currentLocation || '';
    openModal('modal-edit-truck');
  }).catch(() => showToast('Failed to load truck', 'error'));
};

window.deleteTruck = function(id) {
  if (!confirm('Delete this truck?')) return;
  apiFetch(`/trucks/${id}`, { method: 'DELETE' })
    .then(() => { showToast('Truck deleted'); loadTrucks(); })
    .catch(err => showToast('Delete failed: ' + err.message, 'error'));
};

function initTransportTrucks() {
  loadTrucks();
  const pid = sessionStorage.getItem('transportProviderId');

  document.getElementById('new-truck-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    data.transportProviderId = pid;
    apiFetch('/trucks', { method: 'POST', body: JSON.stringify(data) })
      .then(() => { showToast('Truck added'); closeModal('modal-add-truck'); this.reset(); loadTrucks(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });

  document.getElementById('edit-truck-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = this.dataset.id;
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    apiFetch(`/trucks/${id}`, { method: 'PUT', body: JSON.stringify(data) })
      .then(() => { showToast('Truck updated'); closeModal('modal-edit-truck'); loadTrucks(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });
}

document.addEventListener('DOMContentLoaded', initTransportTrucks);
