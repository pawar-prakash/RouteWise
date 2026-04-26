// ===== TRANSPORT DASHBOARD =====

let pendingShipments = [];
let availableTrucks = [];

function initTransportDashboard() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;

  // Truck stats
  apiFetch(`/trucks/provider/${pid}`)
    .then(trucks => {
      availableTrucks = trucks.filter(t => t.status === 'available');
      document.getElementById('stat-total-trucks').textContent = trucks.length;
      document.getElementById('stat-available').textContent = availableTrucks.length;
      document.getElementById('stat-in-transit').textContent = trucks.filter(t => t.status === 'in_transit').length;
      document.getElementById('stat-maintenance').textContent = trucks.filter(t => t.status === 'maintenance').length;
    }).catch(() => {});

  // Pending transport requests
  loadPendingRequests();

  // Active assignments
  apiFetch(`/transport-assignments/provider/${pid}`)
    .then(assignments => {
      document.getElementById('stat-assignments').textContent = assignments.length;
      const tbody = document.getElementById('active-assignments-body');
      const active = assignments.filter(a =>
        a.assignmentStatus === 'assigned' || a.assignmentStatus === 'in_progress'
      ).slice(0, 5);
      tbody.innerHTML = active.length ? active.map(a => `
        <tr>
          <td>#${a.id}</td>
          <td>${a.shipment ? (a.shipment.trackingNumber || a.shipment.id) : '—'}</td>
          <td>${a.truck ? a.truck.licensePlate : '—'}</td>
          <td>${a.driverName || '—'}</td>
          <td>${fmtDate(a.assignmentStatus === 'completed' ? a.actualDelivery : a.estimatedDelivery)}</td>
          <td>${statusBadge(a.assignmentStatus)}</td>
        </tr>`).join('')
        : '<tr><td colspan="6" style="text-align:center;color:var(--gray);">No active assignments</td></tr>';
    }).catch(() => {});

  setInterval(() => { loadPendingRequests(); }, 15000);
}

function loadPendingRequests() {
  const pid = sessionStorage.getItem('transportProviderId');
  Promise.all([
    apiFetch('/shipments/status/transport_requested'),
    apiFetch(`/transport-assignments/provider/${pid}`).catch(() => [])
  ]).then(([shipments, assignments]) => {
    // Filter out shipments that already have an active assignment
    const assignedShipmentIds = new Set(
      assignments
        .filter(a => a.assignmentStatus === 'assigned' || a.assignmentStatus === 'in_progress')
        .map(a => a.shipment && a.shipment.id)
    );
    pendingShipments = (Array.isArray(shipments) ? shipments : [])
      .filter(s => !assignedShipmentIds.has(s.id));

    const tbody = document.getElementById('pending-requests-body');
    const badge = document.getElementById('stat-pending-requests');
    if (badge) badge.textContent = pendingShipments.length + ' pending';
    if (!pendingShipments.length) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--gray);">No pending requests</td></tr>';
      return;
    }
    tbody.innerHTML = pendingShipments.map(s => `<tr>
      <td>${s.trackingNumber || s.id}</td>
      <td>${s.origin || '—'} → ${s.destination || '—'}</td>
      <td>${s.cargoType || '—'}</td>
      <td>${s.weight ? s.weight + ' kg' : '—'}</td>
      <td>${s.volume ? s.volume + ' m³' : '—'}</td>
      <td>${fmtDate(s.pickupDate)}</td>
      <td><button class="btn btn-primary btn-sm" onclick="openAssignModal(${s.id})">Assign Truck</button></td>
    </tr>`).join('');
  }).catch(() => {});
}

window.openAssignModal = function(shipmentId) {
  const modal = document.getElementById('modal-assign-truck');
  if (!modal) return;
  modal.dataset.shipmentId = shipmentId;
  const sel = document.getElementById('assign-truck-select');
  sel.innerHTML = availableTrucks.length
    ? availableTrucks.map(t => `<option value="${t.id}">${t.licensePlate} — ${t.truckType || ''}</option>`).join('')
    : '<option value="">No available trucks</option>';
  openModal('modal-assign-truck');
};

document.addEventListener('DOMContentLoaded', function() {
  initTransportDashboard();

  document.getElementById('assign-truck-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const submitBtn = this.querySelector('button[type="submit"]');
    if (submitBtn.disabled) return;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Assigning...';

    const shipmentId = document.getElementById('modal-assign-truck').dataset.shipmentId;
    const fd = new FormData(this);
    const truckId = fd.get('truckId');
    const driverName = fd.get('driverName');
    const driverContact = fd.get('driverContact');
    const estimatedDelivery = fd.get('estimatedDelivery');

    const assignment = {
      shipment: { id: parseInt(shipmentId) },
      truck: { id: parseInt(truckId) },
      driverName,
      driverContact,
      estimatedDelivery: estimatedDelivery || null,
      assignmentStatus: 'assigned'
    };

    apiFetch('/transport-assignments', { method: 'POST', body: JSON.stringify(assignment) })
      .then(() => {
        showToast('Truck assigned successfully');
        closeModal('modal-assign-truck');
        this.reset();
        initTransportDashboard();
      })
      .catch(err => showToast('Error: ' + err.message, 'error'))
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Assign';
      });
  });
});
