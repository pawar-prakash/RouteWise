// ===== TRANSPORT MISC (shipments, reviews, profile) =====

function initTransportShipments() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;
  apiFetch(`/transport-assignments/provider/${pid}`)
    .then(assignments => {
      const tbody = document.getElementById('assigned-shipments-body');
      tbody.innerHTML = assignments.length ? assignments.map(a => `
        <tr>
          <td>${a.shipment ? (a.shipment.trackingNumber || a.shipment.shipmentId) : '—'}</td>
          <td>${a.shipment ? a.shipment.origin : '—'}</td>
          <td>${a.shipment ? a.shipment.destination : '—'}</td>
          <td>${a.truck ? a.truck.licensePlate : '—'}</td>
          <td>${a.driverName || '—'}</td>
          <td>${fmtDate(a.estimatedDelivery)}</td>
          <td>${statusBadge(a.assignmentStatus)}</td>
        </tr>`).join('') : '<tr><td colspan="7" style="text-align:center;color:var(--gray);">No assigned shipments</td></tr>';
    }).catch(() => {});
}

function initTransportReviews() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;
  apiFetch(`/reviews/provider/${pid}`)
    .then(reviews => {
      const tbody = document.getElementById('reviews-received-body');
      tbody.innerHTML = reviews.length ? reviews.map(r => `
        <tr>
          <td>${r.shipment ? (r.shipment.trackingNumber || r.shipment.shipmentId) : '—'}</td>
          <td>${r.user ? r.user.name : '—'}</td>
          <td>${'★'.repeat(r.rating || 0)}${'☆'.repeat(5 - (r.rating || 0))}</td>
          <td>${r.reviewType || '—'}</td>
          <td>${r.comment || '—'}</td>
          <td>${fmtDate(r.reviewDate)}</td>
        </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--gray);">No reviews yet</td></tr>';
    }).catch(() => {});
}

function initTransportProfile() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;
  apiFetch(`/transport-providers/${pid}`)
    .then(p => {
      document.getElementById('profile-company').textContent = p.companyName || '—';
      document.getElementById('profile-email').textContent = p.user ? p.user.email : '—';
      document.getElementById('profile-license').textContent = p.licenseNumber || '—';
      document.getElementById('profile-provider-type').textContent = p.providerType || '—';
      document.getElementById('profile-fleet').textContent = p.fleetSize || '—';
      document.getElementById('profile-regions').textContent = p.operatingRegions || '—';
    }).catch(() => {});

  document.getElementById('edit-profile-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    apiFetch(`/transport-providers/${pid}`, { method: 'PUT', body: JSON.stringify(data) })
      .then(() => { showToast('Profile updated'); closeModal('modal-edit-profile'); initTransportProfile(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });
}

document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('assigned-shipments-body')) initTransportShipments();
  if (document.getElementById('reviews-received-body')) initTransportReviews();
  if (document.getElementById('profile-company')) initTransportProfile();
});
