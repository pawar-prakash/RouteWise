// ===== WAREHOUSE DASHBOARD =====

function initWarehouseDashboard() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;

  // Warehouses + capacity overview
  apiFetch(`/warehouses/operator/${oid}`)
    .then(warehouses => {
      document.getElementById('stat-warehouses').textContent = warehouses.length;

      // avg capacity used
      const withCap = warehouses.filter(w => w.capacity > 0);
      if (withCap.length) {
        const avgUsed = withCap.reduce((sum, w) => {
          const used = ((w.capacity - (w.availableSpace || 0)) / w.capacity) * 100;
          return sum + used;
        }, 0) / withCap.length;
        document.getElementById('stat-avg-capacity').textContent = Math.round(avgUsed) + '%';
      }

      // capacity bars
      const container = document.getElementById('capacity-overview');
      container.innerHTML = warehouses.length ? warehouses.map(w => {
        const cap = w.capacity || 0;
        const avail = w.availableSpace || 0;
        const used = cap > 0 ? Math.round(((cap - avail) / cap) * 100) : 0;
        const color = used >= 90 ? 'var(--danger)' : used >= 60 ? 'var(--info)' : 'var(--primary)';
        return `<div>
          <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px;">
            <span style="font-weight:600;">${w.name} — ${w.location}</span>
            <span style="color:var(--gray);">${cap - avail} / ${cap} m³ used</span>
          </div>
          <div class="capacity-bar"><div style="background:${color};height:8px;border-radius:4px;width:${used}%;"></div></div>
          <div style="font-size:12px;color:${used >= 90 ? 'var(--danger)' : 'var(--gray)'};">${used}% — ${w.warehouseType || 'General'}</div>
        </div>`;
      }).join('') : '<div style="color:var(--gray);font-size:14px;">No warehouses yet.</div>';
    }).catch(() => {});

  // Storage records + requests
  apiFetch(`/warehouse-storages/operator/${oid}`)
    .then(records => {
      const active = records.filter(r => r.storageStatus === 'stored' || r.storageStatus === 'pending');
      document.getElementById('stat-storage-records').textContent = active.length;

      const now = new Date();
      const thisMonth = records.filter(r => {
        if (r.storageStatus !== 'retrieved') return false;
        const d = new Date(r.updatedAt);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });
      document.getElementById('stat-retrieved').textContent = thisMonth.length;

      const revenue = records.reduce((sum, r) => sum + (r.storageFee || 0), 0);
      document.getElementById('stat-revenue').textContent = '₹' + revenue.toLocaleString('en-IN');

      // Pending requests
      const pending = records.filter(r => r.storageStatus === 'pending');
      const countEl = document.getElementById('pending-count');
      countEl.textContent = pending.length ? pending.length + ' pending' : '';
      const tbody = document.getElementById('requests-body');
      tbody.innerHTML = pending.length ? pending.map(r => {
        const s = r.shipment || {};
        const user = s.user || {};
        return `<tr>
          <td>${s.trackingNumber || s.id || '—'}</td>
          <td>${r.warehouse ? r.warehouse.name : '—'}</td>
          <td>${s.cargoType || '—'}</td>
          <td>${s.weight ? s.weight + ' kg' : '—'}</td>
          <td>${s.volume ? s.volume + ' m³' : '—'}</td>
          <td>${r.storageStartDate ? fmtDate(r.storageStartDate) : '—'}</td>
          <td>${r.storageEndDate ? fmtDate(r.storageEndDate) : '—'}</td>
          <td>${user.name || '—'}</td>
          <td style="display:flex;gap:6px;">
            <button class="btn btn-success btn-sm" onclick="handleRequest(${r.id}, 'stored')">Approve</button>
            <button class="btn btn-danger btn-sm" onclick="handleRequest(${r.id}, 'rejected')">Reject</button>
          </td>
        </tr>`;
      }).join('')
        : '<tr><td colspan="9" style="text-align:center;color:var(--gray);">No pending requests</td></tr>';
    }).catch(() => {});

  // Add warehouse form
  document.getElementById('add-warehouse-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    data.operator = { id: parseInt(oid) };
    apiFetch('/warehouses', { method: 'POST', body: JSON.stringify(data) })
      .then(() => { showToast('Warehouse added'); closeModal('modal-add-warehouse'); this.reset(); initWarehouseDashboard(); })
      .catch(err => showToast('Error: ' + err.message, 'error'));
  });
}

document.addEventListener('DOMContentLoaded', function() {
  initWarehouseDashboard();
  setInterval(initWarehouseDashboard, 15000);
});

window.handleRequest = function(id, status) {
  const label = status === 'stored' ? 'approve' : 'reject';
  if (!confirm('Are you sure you want to ' + label + ' this request?')) return;
  apiFetch(`/warehouse-storages/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) })
    .then(() => { showToast('Request ' + (status === 'stored' ? 'approved' : 'rejected')); initWarehouseDashboard(); })
    .catch(err => showToast('Error: ' + err.message, 'error'));
};
