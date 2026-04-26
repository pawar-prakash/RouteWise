<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Warehouse Dashboard</title>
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
        <a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a>
      </div>
    </div>
    <div class="page-content">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon blue"><svg class="icon" style="width:26px;height:26px;color:#2563eb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></div>
          <div><div class="stat-value" id="stat-warehouses">0</div><div class="stat-label">Total Warehouses</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green"><svg class="icon" style="width:26px;height:26px;color:#059669" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></div>
          <div><div class="stat-value" id="stat-storage-records">0</div><div class="stat-label">Active Storage Records</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon amber"><svg class="icon" style="width:26px;height:26px;color:#d97706" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></div>
          <div><div class="stat-value" id="stat-avg-capacity">0%</div><div class="stat-label">Avg. Capacity Used</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon teal"><svg class="icon" style="width:26px;height:26px;color:#0d9488" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
          <div><div class="stat-value" id="stat-retrieved">0</div><div class="stat-label">Retrieved This Month</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon indigo"><svg class="icon" style="width:26px;height:26px;color:#6366f1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="18" y2="3"/><line x1="6" y1="8" x2="18" y2="8"/><path d="M6 3h6a6 6 0 0 1 0 12H6"/></svg></div>
          <div><div class="stat-value" id="stat-revenue">&#8377;0</div><div class="stat-label">Storage Revenue</div></div>
        </div>
      </div>

      <div class="card" style="margin-bottom:24px;">
        <div class="card-header"><span class="card-title">Quick Actions</span></div>
        <div class="card-body" style="display:flex;flex-wrap:wrap;gap:12px;">
          <button class="btn btn-primary" onclick="openModal('modal-add-warehouse')">+ Add Warehouse</button>
          <a href="${pageContext.request.contextPath}/warehouse/storage" class="btn btn-outline">View Storage Records</a>
          <a href="${pageContext.request.contextPath}/warehouse/warehouses" class="btn btn-outline">Manage Warehouses</a>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:24px;">
        <div class="card">
          <div class="card-header">
            <span class="card-title">Storage Requests</span>
            <span id="pending-count" style="background:rgba(245,158,11,0.15);color:#d97706;font-size:12px;font-weight:700;padding:3px 10px;border-radius:20px;"></span>
          </div>
          <div class="table-wrapper"><table>
            <thead><tr><th>Shipment</th><th>Warehouse</th><th>Cargo</th><th>Weight</th><th>Volume</th><th>Start Date</th><th>End Date</th><th>User</th><th>Actions</th></tr></thead>
            <tbody id="requests-body">
              <tr><td colspan="9" style="text-align:center;color:var(--gray);">No pending requests</td></tr>
            </tbody>
          </table></div>
        </div>

        <div class="card">
          <div class="card-header">
            <span class="card-title">Warehouse Capacity</span>
            <a href="${pageContext.request.contextPath}/warehouse/warehouses" class="btn btn-outline btn-sm">Manage</a>
          </div>
          <div class="card-body">
            <div id="capacity-overview" style="display:flex;flex-direction:column;gap:20px;">
              <div style="color:var(--gray);font-size:14px;">Loading...</div>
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
      <span class="modal-title">Add New Warehouse</span>
      <button class="modal-close" onclick="closeModal('modal-add-warehouse')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="add-warehouse-form">
        <div class="form-group"><label>Warehouse Name</label><input type="text" name="name" placeholder="Enter warehouse name" required /></div>
        <div class="form-group"><label>Location</label><input type="text" name="location" placeholder="Enter location" required /></div>
        <div class="form-row">
          <div class="form-group"><label>Total Capacity (m&#179;)</label><input type="number" name="capacity" placeholder="0" /></div>
          <div class="form-group"><label>Available Space (m&#179;)</label><input type="number" name="availableSpace" placeholder="0" /></div>
        </div>
        <div class="form-group"><label>Warehouse Type</label>
          <select name="warehouseType">
            <option value="dry_storage">Dry Storage</option>
            <option value="cold_storage">Cold Storage</option>
            <option value="hazmat">Hazmat</option>
            <option value="general">General</option>
          </select>
        </div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-add-warehouse')">Cancel</button>
          <button type="submit" class="btn btn-primary">Add Warehouse</button>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/warehouse-dashboard.js"></script>
</body>
</html>
