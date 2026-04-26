// ===== USER DASHBOARD =====

function initUserDashboard() {
  const uid = sessionStorage.getItem('userId');
  const tbody = document.getElementById('recent-shipments-body');
  if (!uid) {
    if (tbody) tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>';
    return;
  }
  apiFetch(`/shipments/user/${uid}`)
    .then(shipments => {
      const active = shipments.filter(s => s.status !== 'cancelled');
      document.getElementById('stat-total').textContent = active.length;
      document.getElementById('stat-transit').textContent = active.filter(s => s.status === 'in_transit').length;
      document.getElementById('stat-delivered').textContent = active.filter(s => s.status === 'delivered').length;
      document.getElementById('stat-pending').textContent = active.filter(s => s.status === 'pending').length;
      const recent = active.slice(0, 5);
      tbody.innerHTML = recent.length ? recent.map(s => `
        <tr>
          <td>${s.trackingNumber || s.shipmentId}</td>
          <td>${s.origin || '—'}</td>
          <td>${s.destination || '—'}</td>
          <td>${statusBadge(s.status)}</td>
          <td>${fmtDate(s.pickupDate)}</td>
        </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>';
    })
    .catch(() => {
      if (tbody) tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>';
    });
  apiFetch(`/payments/user/${uid}`)
    .then(payments => {
      const total = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
      document.getElementById('stat-paid').textContent = '₹' + total.toLocaleString('en-IN');
    })
    .catch(() => {});
}

document.addEventListener('DOMContentLoaded', initUserDashboard);
