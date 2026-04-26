// ===== TRANSPORT TRUCKS =====

function loadTrucks() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;

  Promise.all([
    apiFetch(`/trucks/provider/${pid}`),
    apiFetch(`/transport-assignments/provider/${pid}`).catch(() => [])
  ]).then(([trucks, assignments]) => {
    const container = document.getElementById('trucks-container');
    if (!trucks.length) {
      container.innerHTML = '<p style="color:var(--gray);">No trucks found. Add your first truck.</p>';
      return;
    }
    container.innerHTML = trucks.map(t => {
      const assignment = assignments.find(a =>
        a.truck && a.truck.id === t.id &&
        (a.assignmentStatus === 'in_progress' || a.assignmentStatus === 'assigned')
      );
      const routeHtml = t.status === 'in_transit' && assignment && assignment.shipment
        ? `<div style="margin-top:8px;padding:10px 12px;background:rgba(139,92,246,0.08);border-radius:8px;font-size:13px;color:#7c3aed;">
            <div style="font-weight:600;margin-bottom:4px;">&#128666; ${assignment.shipment.origin || '—'} &rarr; ${assignment.shipment.destination || '—'}</div>
            <div style="color:var(--gray);">Tracking: ${assignment.shipment.trackingNumber || assignment.shipment.id}</div>
            <div style="color:var(--gray);">Driver: ${assignment.driverName || '—'} &nbsp;·&nbsp; ${assignment.driverContact || '—'}</div>
            <div style="color:var(--gray);">Est. Delivery: ${fmtDate(assignment.estimatedDelivery)}</div>
           </div>`
        : '';
      return `<div class="truck-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
          <div>
            <div style="font-size:16px;font-weight:700;">${t.licensePlate}</div>
            <div style="font-size:13px;color:var(--gray);">${t.truckType || '—'}</div>
          </div>
          ${statusBadge(t.status)}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px;">
          <div><span style="color:var(--gray);">Capacity:</span> ${t.capacity || '—'} tons</div>
          <div><span style="color:var(--gray);">Location:</span> ${t.currentLocation || '—'}</div>
        </div>
        ${routeHtml}
        <div style="margin-top:12px;">
          <button class="btn btn-outline btn-sm" style="width:100%;" onclick="editTruckStatus(${t.id}, '${t.status}')">Update Status</button>
        </div>
      </div>`;
    }).join('');
  }).catch(() => {});
}

window.editTruckStatus = function(id, currentStatus) {
  const modal = document.getElementById('modal-edit-status');
  modal.dataset.truckId = id;
  document.getElementById('edit-status-select').value = currentStatus;
  openModal('modal-edit-status');
};

function initTransportTrucks() {
  loadTrucks();
  const pid = sessionStorage.getItem('transportProviderId');

  document.getElementById('edit-status-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('modal-edit-status').dataset.truckId;
    const status = document.getElementById('edit-status-select').value;
    apiFetch(`/trucks/${id}`, { method: 'PUT', body: JSON.stringify({ status }) })
      .then(() => { showToast('Status updated'); closeModal('modal-edit-status'); loadTrucks(); })
      .catch(err => showToast('Update failed: ' + err.message, 'error'));
  });

  document.getElementById('new-truck-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    data.transportProvider = { id: parseInt(pid) };
    apiFetch('/trucks', { method: 'POST', body: JSON.stringify(data) })
      .then(() => { showToast('Truck added'); closeModal('modal-add-truck'); this.reset(); loadTrucks(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });
}

document.addEventListener('DOMContentLoaded', function() {
  initTransportTrucks();
  setInterval(loadTrucks, 15000);
});
