<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogiTrack — Warehouse Dashboard</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/overview.css" />
  <style>
    .stat-icon.teal { background: rgba(20,184,166,0.1); }
    .stat-icon.indigo { background: rgba(99,102,241,0.1); }
    .capacity-bar { height:8px; border-radius:4px; background:var(--gray-light); margin:8px 0 4px; }
  </style>
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarWarehouse.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Dashboard</span>
      <div class="topbar-actions">
        <button class="topbar-icon-btn"><svg class="icon icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span class="badge">4</span></button>
        <a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm"><svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg> Logout</a>
      </div>
    </div>
    <div class="page-content">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon blue"><svg class="icon" style="width:26px;height:26px;color:#2563eb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></div>
          <div><div class="stat-value" id="stat-warehouses">0</div><div class="stat-label">Total Warehouses</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green"><svg class="icon" style="width:26px;height:26px;color:#059669" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></div>
          <div><div class="stat-value" id="stat-storage-records">0</div><div class="stat-label">Active Storage Records</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon amber"><svg class="icon" style="width:26px;height:26px;color:#d97706" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg></div>
          <div><div class="stat-value">68%</div><div class="stat-label">Avg. Capacity Used</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon teal"><svg class="icon" style="width:26px;height:26px;color:#0d9488" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
          <div><div class="stat-value" id="stat-retrieved">0</div><div class="stat-label">Retrieved This Month</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon indigo"><svg class="icon" style="width:26px;height:26px;color:#6366f1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="18" y2="3"/><line x1="6" y1="8" x2="18" y2="8"/><line x1="12" y1="8" x2="6" y2="21"/><path d="M6 3h6a6 6 0 0 1 0 12H6"/></svg></div>
          <div><div class="stat-value" id="stat-revenue">₹0</div><div class="stat-label">Storage Revenue</div></div>
        </div>
      </div>
      <div class="card" style="margin-bottom:24px;">
        <div class="card-header"><span class="card-title">Quick Actions</span></div>
        <div class="card-body" style="display:flex;flex-wrap:wrap;gap:12px;">
          <button class="btn btn-primary" onclick="openModal('modal-add-warehouse')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg> Add Warehouse</button>
          <a href="${pageContext.request.contextPath}/warehouse/storage" class="btn btn-outline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg> View Storage Records</a>
          <button class="btn btn-outline" onclick="openModal('modal-add-storage')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add Storage Record</button>
          <a href="${pageContext.request.contextPath}/warehouse/warehouses" class="btn btn-outline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg> Manage Warehouses</a>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <span class="card-title">Warehouse Capacity Overview</span>
          <a href="${pageContext.request.contextPath}/warehouse/warehouses" class="btn btn-outline btn-sm">Manage</a>
        </div>
        <div class="card-body">
          <div style="display:flex;flex-direction:column;gap:20px;">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px;">
                <span style="font-weight:600;">Central Warehouse A — Pune, MH</span>
                <span style="color:var(--gray);">2700 / 5000 m³ used</span>
              </div>
              <div class="capacity-bar"><div style="background:var(--primary);height:8px;border-radius:4px;width:54%;"></div></div>
              <div style="font-size:12px;color:var(--gray);">54% — Dry Storage</div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px;">
                <span style="font-weight:600;">Cold Store B — Ahmedabad, GJ</span>
                <span style="color:var(--gray);">1200 / 2000 m³ used</span>
              </div>
              <div class="capacity-bar"><div style="background:var(--info);height:8px;border-radius:4px;width:60%;"></div></div>
              <div style="font-size:12px;color:var(--gray);">60% — Cold Storage</div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px;">
                <span style="font-weight:600;">East Depot C — Kolkata, WB</span>
                <span style="color:var(--gray);">3500 / 3500 m³ used</span>
              </div>
              <div class="capacity-bar"><div style="background:var(--danger);height:8px;border-radius:4px;width:100%;"></div></div>
              <div style="font-size:12px;color:var(--danger);">100% — Full</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<!-- Add Warehouse Modal -->
<div class="modal-overlay" id="modal-add-warehouse">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg> Add New Warehouse</span>
      <button class="modal-close" onclick="closeModal('modal-add-warehouse')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
    <div class="modal-body">
      <form id="add-warehouse-form">
        <div class="form-group"><label>Warehouse Name</label><input type="text" name="name" placeholder="e.g. North Depot A" required /></div>
        <div class="form-group"><label>Location</label><input type="text" name="location" placeholder="City, State" required /></div>
        <div class="form-row">
          <div class="form-group"><label>Total Capacity (m³)</label><input type="number" name="capacity" placeholder="0" /></div>
          <div class="form-group"><label>Available Space (m³)</label><input type="number" name="availableSpace" placeholder="0" /></div>
        </div>
        <div class="form-group"><label>Warehouse Type</label>
          <select name="warehouseType"><option value="dry_storage">Dry Storage</option><option value="cold_storage">Cold Storage</option><option value="hazmat">Hazmat</option><option value="general">General</option></select>
        </div>
      </form>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal('modal-add-warehouse')">Cancel</button>
      <button class="btn btn-primary" onclick="document.getElementById('add-warehouse-form').requestSubmit()">Add Warehouse</button>
    </div>
  </div>
</div>
<!-- Add Storage Record Modal -->
<div class="modal-overlay" id="modal-add-storage">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg> Add Storage Record</span>
      <button class="modal-close" onclick="closeModal('modal-add-storage')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
    <div class="modal-body">
      <form id="add-storage-form">
        <div class="form-group"><label>Shipment</label>
          <select name="shipmentId" id="storage-shipment"><option>Loading...</option></select>
        </div>
        <div class="form-group"><label>Warehouse</label>
          <select name="warehouseId" id="storage-warehouse"><option>Loading...</option></select>
        </div>
        <div class="form-group"><label>Storage Location (within warehouse)</label><input type="text" name="storageLocation" placeholder="e.g. Zone A, Rack 2" /></div>
        <div class="form-row">
          <div class="form-group"><label>Start Date</label><input type="datetime-local" name="storageStartDate" /></div>
          <div class="form-group"><label>End Date</label><input type="datetime-local" name="storageEndDate" /></div>
        </div>
        <div class="form-group"><label>Storage Fee (&#8377;)</label><input type="number" name="storageFee" placeholder="0" step="0.01" /></div>
      </form>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal('modal-add-storage')">Cancel</button>
      <button class="btn btn-primary" onclick="document.getElementById('add-storage-form').requestSubmit()">Add Record</button>
    </div>
  </div>
</div>
<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/warehouse-dashboard.js"></script>
</body>
</html>
