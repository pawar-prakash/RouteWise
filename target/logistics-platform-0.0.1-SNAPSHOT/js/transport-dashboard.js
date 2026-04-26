// ===== TRANSPORT DASHBOARD =====

function initTransportDashboard() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;
  apiFetch(`/trucks/provider/${pid}`)
    .then(trucks => {
      document.getElementById('stat-total-trucks').textContent = trucks.length;
      document.getElementById('stat-available').textContent = trucks.filter(t => t.status === 'available').length;
      document.getElementById('stat-in-transit').textContent = trucks.filter(t => t.status === 'in_transit').length;
      document.getElementById('stat-maintenance').textContent = trucks.filter(t => t.status === 'maintenance').length;
    }).catch(() => {});

  apiFetch(`/transport-assignments/provider/${pid}`)
    .then(assignments => {
      document.getElementById('stat-assignments').textContent = assignments.length;
      const tbody = document.getElementById('active-assignments-body');
      const active = assignments.filter(a => a.assignmentStatus === 'assigned' || a.assignmentStatus === 'in_progress').slice(0, 5);
      tbody.innerHTML = active.length ? active.map(a => `
        <tr>
          <td>${a.assignmentId}</td>
          <td>${a.shipment ? (a.shipment.trackingNumber || a.shipment.shipmentId) : '—'}</td>
          <td>${a.truck ? a.truck.licensePlate : '—'}</td>
          <td>${a.driverName || '—'}</td>
          <td>${fmtDate(a.estimatedDelivery)}</td>
          <td>${statusBadge(a.assignmentStatus)}</td>
        </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--gray);">No active assignments</td></tr>';
    }).catch(() => {});
}

document.addEventListener('DOMContentLoaded', initTransportDashboard);
