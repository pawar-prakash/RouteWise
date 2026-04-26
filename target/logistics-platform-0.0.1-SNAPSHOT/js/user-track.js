// ===== USER TRACK =====

function initUserTrack() {
  document.getElementById('track-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const tracking = document.getElementById('tracking-input').value.trim();
    if (!tracking) return;
    apiFetch(`/shipments/track/${tracking}`)
      .then(s => {
        document.getElementById('track-tracking').textContent = s.trackingNumber || s.shipmentId;
        document.getElementById('track-origin').textContent = s.origin || '—';
        document.getElementById('track-destination').textContent = s.destination || '—';
        document.getElementById('track-status').innerHTML = statusBadge(s.status);
        document.getElementById('track-pickup').textContent = fmtDate(s.pickupDate);
        document.getElementById('track-delivery').textContent = fmtDate(s.deliveryDate);
        document.getElementById('track-result').style.display = 'block';
      })
      .catch(() => { showToast('Shipment not found', 'error'); document.getElementById('track-result').style.display = 'none'; });
  });
}

document.addEventListener('DOMContentLoaded', initUserTrack);
