// ===== USER STORAGE BOOKINGS =====

let allStorageRecords = [];

function renderStorageRows(list) {
  const tbody = document.getElementById("user-storage-body");
  if (!list.length) {
    tbody.innerHTML = "<tr><td colspan=\"9\" style=\"text-align:center;color:var(--gray);\">No storage bookings yet</td></tr>";
    return;
  }
  tbody.innerHTML = list.map(function(s) {
    const isPrivate = s.goodsDescription && s.goodsDescription.length > 0;
    const label = isPrivate ? s.goodsDescription : (s.shipment ? (s.shipment.trackingNumber || s.shipment.id) : "—");
    const typeBadge = isPrivate
      ? "<span class=\"status-badge\" style=\"background:#f0f4ff;color:#4f46e5;\">Private</span>"
      : "<span class=\"status-badge\" style=\"background:#f0fdf4;color:#16a34a;\">Shipment</span>";
    const warehouseName = s.warehouse ? s.warehouse.name : "—";
    const location = s.warehouse ? (s.warehouse.location || "—") : "—";
    const startDate = s.storageStartDate ? fmtDate(s.storageStartDate) : "—";
    const endDate = s.storageEndDate ? fmtDate(s.storageEndDate) : "—";
    const fee = s.storageFee != null ? "?" + s.storageFee : "—";
    const status = s.storageStatus || "stored";
    return "<tr><td>" + label + "</td><td>" + typeBadge + "</td><td>" + warehouseName + "</td><td>" + location + "</td><td>" + startDate + "</td><td>" + endDate + "</td><td>" + fee + "</td><td>" + statusBadge(status) + "</td><td><button class=\"btn btn-sm btn-outline\" onclick=\"viewStorage(" + s.id + ")\">View</button></td></tr>";
  }).join("");
}

function loadUserStorage() {
  const uid = sessionStorage.getItem("userId");
  if (!uid) {
    document.getElementById("user-storage-body").innerHTML =
      "<tr><td colspan=\"9\" style=\"text-align:center;color:var(--gray);\">Please log in to view storage bookings</td></tr>";
    return;
  }
  apiFetch("/warehouse-storages/user/" + uid)
    .then(function(data) {
      allStorageRecords = Array.isArray(data) ? data : [];
      applyStorageFilters();
    })
    .catch(function() {
      document.getElementById("user-storage-body").innerHTML =
        "<tr><td colspan=\"9\" style=\"text-align:center;color:var(--gray);\">Failed to load storage records</td></tr>";
    });
}

function applyStorageFilters() {
  const q = (document.getElementById("search-storage") ? document.getElementById("search-storage").value : "").toLowerCase();
  const statusFilter = document.getElementById("filter-storage-status") ? document.getElementById("filter-storage-status").value : "";
  let filtered = allStorageRecords;
  if (q) {
    filtered = filtered.filter(function(s) {
      const label = s.goodsDescription || (s.shipment ? String(s.shipment.trackingNumber || s.shipment.id) : "");
      const wname = s.warehouse ? (s.warehouse.name || "") : "";
      return label.toLowerCase().includes(q) || wname.toLowerCase().includes(q);
    });
  }
  if (statusFilter) filtered = filtered.filter(function(s) { return (s.storageStatus || "") === statusFilter; });
  renderStorageRows(filtered);
}

window.viewStorage = function(id) {
  const s = allStorageRecords.find(function(x) { return x.id === id; });
  if (!s) return;
  const isPrivate = s.goodsDescription && s.goodsDescription.length > 0;
  document.getElementById("vs-shipment").textContent = isPrivate ? s.goodsDescription : (s.shipment ? (s.shipment.trackingNumber || s.shipment.id) : "—");
  document.getElementById("vs-warehouse").textContent = s.warehouse ? s.warehouse.name : "—";
  document.getElementById("vs-location").textContent = s.warehouse ? (s.warehouse.location || "—") : "—";
  document.getElementById("vs-start").textContent = s.storageStartDate ? fmtDate(s.storageStartDate) : "—";
  document.getElementById("vs-end").textContent = s.storageEndDate ? fmtDate(s.storageEndDate) : "—";
  document.getElementById("vs-fee").textContent = s.storageFee != null ? "?" + s.storageFee : "—";
  document.getElementById("vs-status").innerHTML = statusBadge(s.storageStatus || "stored");
  openModal("modal-view-storage");
};

document.addEventListener("DOMContentLoaded", function() {
  const uid = sessionStorage.getItem("userId");

  loadUserStorage();
  setInterval(loadUserStorage, 15000);

  if (document.getElementById("search-storage"))
    document.getElementById("search-storage").addEventListener("input", applyStorageFilters);
  if (document.getElementById("filter-storage-status"))
    document.getElementById("filter-storage-status").addEventListener("change", applyStorageFilters);

  apiFetch("/warehouses")
    .then(function(warehouses) {
      const sel = document.getElementById("private-warehouse-select");
      if (!sel) return;
      warehouses.filter(function(w) { return (w.availableSpace || 0) > 0; }).forEach(function(w) {
        const opt = document.createElement("option");
        opt.value = w.id;
        opt.textContent = w.name + " — " + (w.location || "?") + " (" + w.availableSpace + " m\u00B3 free)";
        sel.appendChild(opt);
      });
    }).catch(function() {});

  const privateForm = document.getElementById("private-storage-form");
  if (privateForm) {
    privateForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const fd = new FormData(this);
      const data = Object.fromEntries(fd.entries());
      data.userId = parseInt(uid);
      data.warehouseId = parseInt(data.warehouseId);
      if (data.goodsWeight) data.goodsWeight = parseFloat(data.goodsWeight);
      if (data.goodsVolume) data.goodsVolume = parseFloat(data.goodsVolume);
      apiFetch("/warehouse-storages/private", { method: "POST", body: JSON.stringify(data) })
        .then(function() {
          showToast("Goods stored successfully");
          closeModal("modal-private-storage");
          privateForm.reset();
          loadUserStorage();
        })
        .catch(function(err) { showToast("Error: " + err.message, "error"); });
    });
  }
});
