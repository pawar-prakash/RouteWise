// ===== WAREHOUSE DASHBOARD =====

function initWarehouseDashboard() {
  const oid = sessionStorage.getItem('operatorId');
  if (!oid) return;
  apiFetch(`/warehouses/operator/${oid}`)
    .then(warehouses => {
      document.getElementById('stat-warehouses').textContent = warehouses.length;
    }).catch(() => {});

  apiFetch(`/warehouse-storage/operator/${oid}`)
    .then(records => {
      document.getElementById('stat-storage-records').textContent = records.filter(r => r.storageStatus === 'stored').length;
      document.getElementById('stat-retrieved').textContent = records.filter(r => r.storageStatus === 'retrieved').length;
      const revenue = records.reduce((sum, r) => sum + (r.storageFee || 0), 0);
      document.getElementById('stat-revenue').textContent = '₹' + revenue.toLocaleString('en-IN');
    }).catch(() => {});
}

document.addEventListener('DOMContentLoaded', initWarehouseDashboard);
