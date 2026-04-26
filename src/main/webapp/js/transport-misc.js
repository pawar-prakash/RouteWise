// ===== TRANSPORT MISC (shipments, reviews, profile) =====

// ---- Assigned Shipments ----
function initTransportShipments() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;
  apiFetch(`/transport-assignments/provider/${pid}`)
    .then(assignments => {
      const tbody = document.getElementById('assigned-shipments-body');
      if (!tbody) return;
      tbody.innerHTML = assignments.length ? assignments.map(a => `
        <tr>
          <td>${a.shipment ? (a.shipment.trackingNumber || a.shipment.id) : '—'}</td>
          <td>${a.shipment ? a.shipment.origin : '—'}</td>
          <td>${a.shipment ? a.shipment.destination : '—'}</td>
          <td>${a.truck ? a.truck.licensePlate : '—'}</td>
          <td>${a.driverName || '—'}</td>
          <td>${fmtDate(a.estimatedDelivery)}</td>
          <td>${statusBadge(a.assignmentStatus)}</td>
        </tr>`).join('')
        : '<tr><td colspan="7" style="text-align:center;color:var(--gray);">No assigned shipments</td></tr>';
    }).catch(() => {});
}

// ---- Reviews ----
let allReviews = [];

function renderReviews(list) {
  const tbody = document.getElementById('reviews-body');
  if (!tbody) return;
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--gray);">No reviews yet</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(r => {
    const stars = '★'.repeat(r.rating || 0) + '☆'.repeat(5 - (r.rating || 0));
    const color = (r.rating || 0) >= 4 ? 'var(--accent)' : (r.rating || 0) >= 3 ? '#f97316' : 'var(--danger)';
    return `<tr>
      <td>${r.shipment ? (r.shipment.trackingNumber || r.shipment.id) : '—'}</td>
      <td>${r.user ? r.user.name : '—'}</td>
      <td><span style="color:${color};font-size:15px;">${stars}</span></td>
      <td>${r.comment || '—'}</td>
      <td>${fmtDate(r.createdAt)}</td>
    </tr>`;
  }).join('');
}

function applyReviewFilters() {
  const q = (document.getElementById('search-reviews')?.value || '').toLowerCase();
  const minRating = parseInt(document.getElementById('filter-rating')?.value || '0');
  let filtered = allReviews;
  if (q) {
    filtered = filtered.filter(r => {
      const tracking = r.shipment ? String(r.shipment.trackingNumber || r.shipment.id) : '';
      const user = r.user ? (r.user.name || '') : '';
      return tracking.toLowerCase().includes(q) || user.toLowerCase().includes(q);
    });
  }
  if (minRating) filtered = filtered.filter(r => (r.rating || 0) >= minRating);
  renderReviews(filtered);
}

function initTransportReviews() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;
  apiFetch(`/reviews/provider/${pid}`)
    .then(data => {
      allReviews = Array.isArray(data) ? data : [];
      applyReviewFilters();
    })
    .catch(() => {
      const tbody = document.getElementById('reviews-body');
      if (tbody) tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--gray);">Failed to load reviews</td></tr>';
    });
}

// ---- Profile ----
let currentProvider = null;

function initTransportProfile() {
  const pid = sessionStorage.getItem('transportProviderId');
  if (!pid) return;

  Promise.all([
    apiFetch(`/transport-providers/${pid}`),
    apiFetch(`/trucks/provider/${pid}`).catch(() => [])
  ]).then(([p, trucks]) => {
      currentProvider = p;
      const op = p.operator || {};
      const user = op.user || {};
      const initial = (op.companyName || 'T').charAt(0).toUpperCase();
      document.getElementById('profile-avatar-initial').textContent = initial;
      document.getElementById('profile-company').textContent = op.companyName || '—';
      document.getElementById('profile-email').textContent = user.email || '—';
      document.getElementById('profile-license').textContent = op.licenseNumber || '—';
      document.getElementById('profile-provider-type').textContent = p.providerType || '—';
      document.getElementById('profile-fleet').textContent = trucks.length + ' truck' + (trucks.length !== 1 ? 's' : '');
      document.getElementById('profile-regions').textContent = p.operatingRegions || '—';
      document.getElementById('profile-price').textContent = p.pricePerKm != null ? '₹' + p.pricePerKm + '/km' : '—';
      document.getElementById('profile-min-cap').textContent = p.minCapacityTons != null ? p.minCapacityTons + ' tons' : '—';
      document.getElementById('profile-max-cap').textContent = p.maxCapacityTons != null ? p.maxCapacityTons + ' tons' : '—';
      document.getElementById('profile-max-vol').textContent = p.maxVolumeCubicM != null ? p.maxVolumeCubicM + ' m³' : '—';
    }).catch(() => {});

  document.getElementById('edit-profile-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const opId = currentProvider?.operator?.id;
    const promises = [];
    if (opId) {
      promises.push(apiFetch(`/operators/${opId}`, { method: 'PUT', body: JSON.stringify({
        companyName: fd.get('companyName'),
        licenseNumber: fd.get('licenseNumber'),
        serviceType: 'transport'
      })}));
    }
    promises.push(apiFetch(`/transport-providers/${pid}`, { method: 'PUT', body: JSON.stringify({
      operatingRegions: fd.get('operatingRegions'),
      providerType: currentProvider?.providerType,
      pricePerKm: fd.get('pricePerKm') ? parseFloat(fd.get('pricePerKm')) : null,
      minCapacityTons: fd.get('minCapacityTons') ? parseFloat(fd.get('minCapacityTons')) : null,
      maxCapacityTons: fd.get('maxCapacityTons') ? parseFloat(fd.get('maxCapacityTons')) : null,
      maxVolumeCubicM: fd.get('maxVolumeCubicM') ? parseFloat(fd.get('maxVolumeCubicM')) : null
    })}));
    Promise.all(promises)
      .then(() => {
        showToast('Profile updated');
        closeModal('modal-edit-profile');
        initTransportProfile();
      })
      .catch(err => showToast('Update failed: ' + err.message, 'error'));
  });
}

document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('assigned-shipments-body')) initTransportShipments();
  if (document.getElementById('reviews-body')) {
    initTransportReviews();
    setInterval(initTransportReviews, 15000);
    document.getElementById('search-reviews')?.addEventListener('input', applyReviewFilters);
    document.getElementById('filter-rating')?.addEventListener('change', applyReviewFilters);
  }
  if (document.getElementById('profile-company')) initTransportProfile();
});
