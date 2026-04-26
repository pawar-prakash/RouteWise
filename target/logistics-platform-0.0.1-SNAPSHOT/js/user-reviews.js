// ===== USER REVIEWS =====

let allReviews = [];

function starsHtml(rating) {
  const r = rating || 0;
  return '<span style="color:var(--accent);">' + '★'.repeat(r) + '</span>' +
         '<span style="color:var(--gray-light);">' + '★'.repeat(5 - r) + '</span>';
}

function renderReviewCard(review) {
  return `<div style="background:var(--light);border-radius:10px;padding:14px 16px;margin-top:10px;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <div style="font-size:18px;">${starsHtml(review.rating)}</div>
      <div style="font-size:12px;color:var(--gray);">${fmtDate(review.createdAt)}</div>
    </div>
    <div style="font-size:14px;color:var(--secondary);">${review.comment || '<em style="color:var(--gray);">No comment</em>'}</div>
    <div style="margin-top:8px;">
      <button class="btn btn-sm btn-danger" onclick="deleteReview(${review.id})">Delete</button>
    </div>
  </div>`;
}

function renderSections(assignments, storages, reviews) {
  const container = document.getElementById('reviews-sections');
  let html = '';

  // Transport assignments
  if (assignments.length) {
    html += '<div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--gray);margin-bottom:12px;">Transport Services</div>';
    assignments.forEach(a => {
      const shipment = a.shipment || {};
      const tracking = shipment.trackingNumber || shipment.id || '—';
      const route = shipment.origin && shipment.destination ? `${shipment.origin} → ${shipment.destination}` : '—';
      const provider = a.transportProvider ? a.transportProvider.companyName : '—';
      const shipmentReviews = reviews.filter(r => r.shipment && r.shipment.id === shipment.id && r.reviewType === 'transport');
      html += `<div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <div>
            <div style="font-weight:700;">${tracking} &nbsp;·&nbsp; ${route}</div>
            <div style="font-size:13px;color:var(--gray);margin-top:2px;">Provider: ${provider} &nbsp;·&nbsp; Status: ${shipment.status || '—'}</div>
          </div>
          <button class="btn btn-sm btn-primary" onclick="openReviewModal(${shipment.id}, 'transport', '${tracking} — Transport')">+ Write Review</button>
        </div>
        <div class="card-body">
          ${shipmentReviews.length
            ? shipmentReviews.map(renderReviewCard).join('')
            : '<div style="color:var(--gray);font-size:14px;">No reviews yet for this service.</div>'}
        </div>
      </div>`;
    });
  }

  // Warehouse storages
  if (storages.length) {
    html += '<div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--gray);margin:24px 0 12px;">Warehouse Services</div>';
    storages.forEach(s => {
      const shipment = s.shipment || {};
      const tracking = shipment.trackingNumber || shipment.id || '—';
      const warehouse = s.warehouse ? s.warehouse.name : '—';
      const location = s.warehouse ? (s.warehouse.location || '—') : '—';
      const shipmentReviews = reviews.filter(r => r.shipment && r.shipment.id === shipment.id && r.reviewType === 'warehouse');
      html += `<div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <div>
            <div style="font-weight:700;">${tracking} &nbsp;·&nbsp; ${warehouse}</div>
            <div style="font-size:13px;color:var(--gray);margin-top:2px;">Location: ${location} &nbsp;·&nbsp; Status: ${s.storageStatus || '—'}</div>
          </div>
          <button class="btn btn-sm btn-primary" onclick="openReviewModal(${shipment.id}, 'warehouse', '${tracking} — ${warehouse}')">+ Write Review</button>
        </div>
        <div class="card-body">
          ${shipmentReviews.length
            ? shipmentReviews.map(renderReviewCard).join('')
            : '<div style="color:var(--gray);font-size:14px;">No reviews yet for this service.</div>'}
        </div>
      </div>`;
    });
  }

  if (!assignments.length && !storages.length) {
    html = '<div style="text-align:center;color:var(--gray);padding:60px;">No transport or warehouse services found.</div>';
  }

  container.innerHTML = html;
}

window.openReviewModal = function(shipmentId, type, label) {
  document.getElementById('review-shipment-id').value = shipmentId;
  document.getElementById('review-type').value = type;
  document.getElementById('review-service-info').textContent = label;
  // reset stars
  const container = document.getElementById('star-rating-container');
  container.dataset.rating = 0;
  container.querySelectorAll('.star').forEach(s => s.style.color = 'var(--gray-light)');
  document.getElementById('write-review-form').querySelector('textarea').value = '';
  openModal('modal-write-review');
};

window.deleteReview = function(id) {
  if (!confirm('Delete this review?')) return;
  apiFetch(`/reviews/${id}`, { method: 'DELETE' })
    .then(() => { showToast('Review deleted'); loadReviewsPage(); })
    .catch(err => showToast('Delete failed: ' + err.message, 'error'));
};

function loadReviewsPage() {
  const uid = sessionStorage.getItem('userId');
  if (!uid) return;

  Promise.all([
    apiFetch(`/transport-assignments/user/${uid}`).catch(() => []),
    apiFetch(`/warehouse-storages/user/${uid}`).catch(() => []),
    apiFetch(`/reviews/user/${uid}`).catch(() => [])
  ]).then(([assignments, storages, reviews]) => {
    allReviews = reviews;
    renderSections(assignments, storages, reviews);
  });
}

function initStarRatingModal() {
  const container = document.getElementById('star-rating-container');
  if (!container) return;
  const stars = container.querySelectorAll('.star');
  stars.forEach((star, i) => {
    star.addEventListener('click', () => {
      container.dataset.rating = i + 1;
      stars.forEach((s, j) => s.style.color = j <= i ? 'var(--accent)' : 'var(--gray-light)');
    });
    star.addEventListener('mouseover', () => {
      stars.forEach((s, j) => s.style.color = j <= i ? 'var(--accent)' : 'var(--gray-light)');
    });
  });
  container.addEventListener('mouseleave', () => {
    const sel = parseInt(container.dataset.rating || 0);
    stars.forEach((s, j) => s.style.color = j < sel ? 'var(--accent)' : 'var(--gray-light)');
  });
}

document.addEventListener('DOMContentLoaded', function() {
  loadReviewsPage();
  initStarRatingModal();

  document.getElementById('write-review-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const uid = sessionStorage.getItem('userId');
    const shipmentId = document.getElementById('review-shipment-id').value;
    const reviewType = document.getElementById('review-type').value;
    const rating = parseInt(document.getElementById('star-rating-container').dataset.rating || 0);
    const comment = this.querySelector('textarea[name="comment"]').value;

    if (!rating) { showToast('Please select a rating', 'error'); return; }

    const data = {
      user: { id: parseInt(uid) },
      shipment: { id: parseInt(shipmentId) },
      reviewType,
      rating,
      comment
    };

    apiFetch('/reviews', { method: 'POST', body: JSON.stringify(data) })
      .then(() => {
        showToast('Review submitted');
        closeModal('modal-write-review');
        this.reset();
        loadReviewsPage();
      })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });
});
