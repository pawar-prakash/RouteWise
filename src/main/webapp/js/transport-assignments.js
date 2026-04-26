// ===== TRANSPORT ASSIGNMENTS =====

let allAssignments = [];

function renderAssignments(list) {
  const tbody = document.getElementById('assignments-body');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No assignments found</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(a => {
    const tracking = a.shipment ? (a.shipment.trackingNumber || a.shipment.id) : '—';
    const route = a.shipment ? `${a.shipment.origin || '—'} → ${a.shipment.destination || '—'}` : '—';
    const plate = a.truck ? a.truck.licensePlate : '—';
    const status = a.assignmentStatus || '';
    let actionBtn = '';
    if (status === 'in_progress' || status === 'assigned') {
      actionBtn = `<button class="btn btn-primary btn-sm" onclick="updateAssignmentStatus(${a.id}, 'completed')">Mark Delivered</button>`;
    }
    return `<tr>
      <td>${tracking}</td>
      <td>${route}</td>
      <td>${plate}</td>
      <td>${a.driverName || '—'}</td>
      <td>${a.driverContact || '—'}</td>
      <td>${fmtDate(a.assignedDate)}</td>
      <td>${fmtDate(a.assignmentStatus === 'completed' ? a.actualDelivery : a.estimatedDelivery)}</td>
      <td>${statusBadge(status)}</td>
      <td>${actionBtn}</td>
    </tr>`;
  }).join('');
}

window.updateAssignmentStatus = function(id, newStatus) {
  const labels = { in_progress: 'start transit for', completed: 'mark as delivered' };
  if (!confirm(`Are you sure you want to ${labels[newStatus] || 'update'} this assignment?`)) return;
  apiFetch(`/transport-assignments/${id}`, { method: 'PUT', body: JSON.stringify({ assignmentStatus: newStatus }) })
    .then(() => { showToast('Assignment updated'); loadAssignments(); })
    .catch(err => showToast('Error: ' + err.message, 'error'));
};

function loadAssignments() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;
  apiFetch(`/transport-assignments/provider/${pid}`)
    .then(data => {
      allAssignments = Array.isArray(data) ? data : [];
      applyFilters();
    })
    .catch(() => {
      document.getElementById('assignments-body').innerHTML =
        '<tr><td colspan="8" style="text-align:center;color:var(--gray);">Failed to load assignments</td></tr>';
    });
}

function applyFilters() {
  const q = (document.getElementById('search-assignments')?.value || '').toLowerCase();
  const statusFilter = document.getElementById('filter-assignment-status')?.value || '';
  let filtered = allAssignments;
  if (q) {
    filtered = filtered.filter(a => {
      const tracking = a.shipment ? String(a.shipment.trackingNumber || a.shipment.id) : '';
      const plate = a.truck ? (a.truck.licensePlate || '') : '';
      const driver = a.driverName || '';
      return tracking.toLowerCase().includes(q) || plate.toLowerCase().includes(q) || driver.toLowerCase().includes(q);
    });
  }
  if (statusFilter) {
    filtered = filtered.filter(a => (a.assignmentStatus || '') === statusFilter);
  }
  renderAssignments(filtered);
}

document.addEventListener('DOMContentLoaded', function() {
  loadAssignments();
  setInterval(loadAssignments, 15000);
  document.getElementById('search-assignments')?.addEventListener('input', applyFilters);
  document.getElementById('filter-assignment-status')?.addEventListener('change', applyFilters);
});
