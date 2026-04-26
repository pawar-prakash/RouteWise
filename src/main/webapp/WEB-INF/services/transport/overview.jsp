<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Transport Dashboard</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/overview.css" />
  <style>.stat-icon.teal{background:rgba(20,184,166,0.1);}</style>
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarTransport.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Dashboard</span>
      <div class="topbar-actions">
        <a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a>
      </div>
    </div>
    <div class="page-content">
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon blue"><svg class="icon" style="width:26px;height:26px;color:#2563eb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div><div><div class="stat-value" id="stat-total-trucks">0</div><div class="stat-label">Total Trucks</div></div></div>
        <div class="stat-card"><div class="stat-icon green"><svg class="icon" style="width:26px;height:26px;color:#059669" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div><div><div class="stat-value" id="stat-available">0</div><div class="stat-label">Available</div></div></div>
        <div class="stat-card"><div class="stat-icon amber"><svg class="icon" style="width:26px;height:26px;color:#d97706" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div><div><div class="stat-value" id="stat-in-transit">0</div><div class="stat-label">In Transit</div></div></div>
        <div class="stat-card"><div class="stat-icon red"><svg class="icon" style="width:26px;height:26px;color:#dc2626" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></div><div><div class="stat-value" id="stat-maintenance">0</div><div class="stat-label">In Maintenance</div></div></div>
        <div class="stat-card"><div class="stat-icon teal"><svg class="icon" style="width:26px;height:26px;color:#0d9488" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg></div><div><div class="stat-value" id="stat-assignments">0</div><div class="stat-label">Total Assignments</div></div></div>
      </div>
      <div class="card" style="margin-bottom:24px;">
        <div class="card-header"><span class="card-title">Quick Actions</span></div>
        <div class="card-body" style="display:flex;flex-wrap:wrap;gap:12px;">
          <a href="${pageContext.request.contextPath}/transport/trucks" class="btn btn-primary">+ Add New Truck</a>
          <a href="${pageContext.request.contextPath}/transport/assignments" class="btn btn-outline">View Assignments</a>
          <a href="${pageContext.request.contextPath}/transport/trucks" class="btn btn-outline">Manage Fleet</a>
        </div>
      </div>
      <div class="card" style="margin-bottom:24px;">
        <div class="card-header"><span class="card-title">Incoming Transport Requests</span><span id="stat-pending-requests" class="status-badge status-pending" style="font-size:13px;">0 pending</span></div>
        <div class="table-wrapper"><table>
          <thead><tr><th>Tracking #</th><th>Route</th><th>Cargo</th><th>Weight</th><th>Volume</th><th>Pickup Date</th><th>Action</th></tr></thead>
          <tbody id="pending-requests-body">
            <tr><td colspan="7" style="text-align:center;color:var(--gray);">No pending requests</td></tr>
          </tbody>
        </table></div>
      </div>
      <div class="card">
        <div class="card-header"><span class="card-title">Active Assignments</span><a href="${pageContext.request.contextPath}/transport/assignments" class="btn btn-outline btn-sm">View All</a></div>
        <div class="table-wrapper"><table>
          <thead><tr><th>Assignment</th><th>Shipment</th><th>Truck</th><th>Driver</th><th>Delivery Date</th><th>Status</th></tr></thead>
          <tbody id="active-assignments-body">
            <tr><td colspan="6" style="text-align:center;color:var(--gray);">Loading...</td></tr>
          </tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>
<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/transport-dashboard.js"></script>

<!-- Assign Truck Modal -->
<div class="modal-overlay" id="modal-assign-truck">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Assign Truck</span>
      <button class="modal-close" onclick="closeModal('modal-assign-truck')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="assign-truck-form">
        <div class="form-group"><label>Select Truck</label>
          <select id="assign-truck-select" name="truckId" required>
            <option value="">Loading trucks...</option>
          </select>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Driver Name</label><input type="text" name="driverName" placeholder="Driver name" required /></div>
          <div class="form-group"><label>Driver Contact</label><input type="text" name="driverContact" placeholder="+91 98765 43210" /></div>
        </div>
        <div class="form-group"><label>Estimated Delivery</label><input type="datetime-local" name="estimatedDelivery" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-assign-truck')">Cancel</button>
          <button type="submit" class="btn btn-primary">Assign</button>
        </div>
      </form>
    </div>
  </div>
</div>
</body>
</html>
