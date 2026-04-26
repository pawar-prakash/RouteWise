// ===== USER PAYMENTS =====

let allPayments = [];

function renderPayments(list) {
  const tbody = document.getElementById('payments-body');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--gray);">No payments yet</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(p => {
    const tracking = p.shipment ? (p.shipment.trackingNumber || p.shipment.id) : '—';
    return `<tr>
      <td>${tracking}</td>
      <td>₹${(p.amount || 0).toLocaleString('en-IN')}</td>
      <td>${p.paymentMethod || '—'}</td>
      <td>${statusBadge(p.paymentStatus)}</td>
      <td>${fmtDate(p.paymentDate)}</td>
      <td>${p.transactionId || '—'}</td>
      <td><button class="btn btn-sm btn-outline" onclick="viewPayment(${p.id})">View</button></td>
    </tr>`;
  }).join('');
}

function loadUserPayments() {
  const uid = sessionStorage.getItem('userId');
  if (!uid) return;
  apiFetch(`/payments/user/${uid}`)
    .then(data => {
      allPayments = Array.isArray(data) ? data : [];
      applyPaymentFilters();
    })
    .catch(() => {
      document.getElementById('payments-body').innerHTML =
        '<tr><td colspan="7" style="text-align:center;color:var(--gray);">Failed to load payments</td></tr>';
    });
}

function applyPaymentFilters() {
  const q = (document.getElementById('search-payments')?.value || '').toLowerCase();
  const statusFilter = document.getElementById('filter-payment-status')?.value || '';
  let filtered = allPayments;
  if (q) {
    filtered = filtered.filter(p => {
      const tracking = p.shipment ? String(p.shipment.trackingNumber || p.shipment.id) : '';
      const txn = p.transactionId || '';
      return tracking.toLowerCase().includes(q) || txn.toLowerCase().includes(q);
    });
  }
  if (statusFilter) {
    filtered = filtered.filter(p => (p.paymentStatus || '') === statusFilter);
  }
  renderPayments(filtered);
}

window.viewPayment = function(id) {
  const p = allPayments.find(x => x.id === id);
  if (!p) return;
  document.getElementById('vp-shipment').textContent = p.shipment ? (p.shipment.trackingNumber || p.shipment.id) : '—';
  document.getElementById('vp-amount').textContent = '₹' + (p.amount || 0).toLocaleString('en-IN');
  document.getElementById('vp-method').textContent = p.paymentMethod || '—';
  document.getElementById('vp-date').textContent = fmtDate(p.paymentDate);
  document.getElementById('vp-txn').textContent = p.transactionId || '—';
  document.getElementById('vp-status').innerHTML = statusBadge(p.paymentStatus);
  openModal('modal-view-payment');
};

document.addEventListener('DOMContentLoaded', function() {
  loadUserPayments();
  setInterval(loadUserPayments, 15000);
  document.getElementById('search-payments')?.addEventListener('input', applyPaymentFilters);
  document.getElementById('filter-payment-status')?.addEventListener('change', applyPaymentFilters);
});
