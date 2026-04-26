// ===== TRANSPORT ASSIGNMENTS =====

function loadAssignments() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;
  apiFetch(`/transport-assignments/provider/${pid}`)
    .then(assignments => {
      const tbody = document.getElementById('assignments-body');
      tbody.innerHTML = assignments.length ? assignments.map(a => `
        <tr>
          <td>${a.assignmentId}</td>
          <td>${a.shipment ? (a.shipment.trackingNumber || a.shipment.shipmentId) : '—'}</td>
          <td>${a.truck ? a.truck.licensePlate : '—'}</td>
          <td>${a.driverName || '—'}</td>
          <td>${a.driverContact || '—'}</td>
          <td>${fmtDate(a.assignedDate)}</td>
          <td>${fmtDate(a.estimatedDelivery)}</td>
          <td>${statusBadge(a.assignmentStatus)}</td>
          <td>
            <button class="btn btn-outline btn-sm" onclick="editAssignment(${a.assignmentId})">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteAssignment(${a.assignmentId})">Delete</button>
          </td>
        </tr>`).join('') : '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No assignments found</td></tr>';
    }).catch(() => {});
}

window.editAssignment = function(id) {
  apiFetch(`/transport-assignments/${id}`).then(a => {
    const form = document.getElementById('edit-assignment-form');
    form.dataset.id = id;
    form.elements['driverName'].value = a.driverName || '';
    form.elements['driverContact'].value = a.driverContact || '';
    form.elements['assignmentStatus'].value = a.assignmentStatus || 'assigned';
    if (a.estimatedDelivery) form.elements['estimatedDelivery'].value = a.estimatedDelivery.slice(0, 16);
    openModal('modal-edit-assignment');
  }).catch(() => showToast('Failed to load assignment', 'error'));
};

window.deleteAssignment = function(id) {
  if (!confirm('Delete this assignment?')) return;
  apiFetch(`/transport-assignments/${id}`, { method: 'DELETE' })
    .then(() => { showToast('Assignment deleted'); loadAssignments(); })
    .catch(err => showToast('Delete failed: ' + err.message, 'error'));
};

function initTransportAssignments() {
  loadAssignments();
  const pid = sessionStorage.getItem('transportProviderId');

  // populate dropdowns
  apiFetch('/shipments?status=pending')
    .then(shipments => {
      const sel = document.getElementById('assign-shipment');
      if (!sel) return;
      sel.innerHTML = shipments.map(s => `<option value="${s.shipmentId}">${s.trackingNumber || s.shipmentId} — ${s.origin} → ${s.destination}</option>`).join('');
    }).catch(() => {});

  apiFetch(`/trucks/provider/${pid}`)
    .then(trucks => {
      const sel = document.getElementById('assign-truck');
      if (!sel) return;
      sel.innerHTML = trucks.filter(t => t.status === 'available').map(t => `<option value="${t.truckId}">${t.licensePlate} (${t.truckType})</option>`).join('');
    }).catch(() => {});

  document.getElementById('new-assignment-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    data.transportProviderId = pid;
    apiFetch('/transport-assignments', { method: 'POST', body: JSON.stringify(data) })
      .then(() => { showToast('Assignment created'); closeModal('modal-new-assignment'); this.reset(); loadAssignments(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });

  document.getElementById('edit-assignment-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = this.dataset.id;
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    apiFetch(`/transport-assignments/${id}`, { method: 'PUT', body: JSON.stringify(data) })
      .then(() => { showToast('Assignment updated'); closeModal('modal-edit-assignment'); loadAssignments(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });
}

document.addEventListener('DOMContentLoaded', initTransportAssignments);
