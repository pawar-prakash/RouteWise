<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogiTrack — Dashboard</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/overview.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarUser.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Dashboard</span>
      <div class="topbar-actions">
        <a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm"><svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg> Logout</a>
      </div>
    </div>
    <div class="page-content">
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon blue"><svg class="icon" style="width:26px;height:26px;color:#2563eb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></div><div><div class="stat-value" id="stat-total">0</div><div class="stat-label">Total Shipments</div></div></div>
        <div class="stat-card"><div class="stat-icon amber"><svg class="icon" style="width:26px;height:26px;color:#d97706" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div><div><div class="stat-value" id="stat-transit">0</div><div class="stat-label">In Transit</div></div></div>
        <div class="stat-card"><div class="stat-icon green"><svg class="icon" style="width:26px;height:26px;color:#059669" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div><div><div class="stat-value" id="stat-delivered">0</div><div class="stat-label">Delivered</div></div></div>
        <div class="stat-card"><div class="stat-icon red"><svg class="icon" style="width:26px;height:26px;color:#dc2626" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><div><div class="stat-value" id="stat-pending">0</div><div class="stat-label">Pending</div></div></div>
        <div class="stat-card"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg></div><div><div class="stat-value" id="stat-paid">₹0</div><div class="stat-label">Total Paid</div></div></div>
      </div>
      <div class="card" style="margin-bottom:24px;">
        <div class="card-header"><span class="card-title">Quick Actions</span></div>
        <div class="card-body"><div style="display:flex;flex-wrap:wrap;gap:12px;">
          <a href="${pageContext.request.contextPath}/user/shipments" class="btn btn-primary">+ New Shipment</a>
          <a href="${pageContext.request.contextPath}/user/track" class="btn btn-outline">Track Shipment</a>
          <a href="${pageContext.request.contextPath}/user/warehouses" class="btn btn-outline">Browse Warehouses</a>
        </div></div>
      </div>
      <div class="card">
        <div class="card-header"><span class="card-title">Recent Shipments</span><a href="${pageContext.request.contextPath}/user/shipments" class="btn btn-outline btn-sm">View All</a></div>
        <div class="table-wrapper"><table>
          <thead><tr><th>Tracking #</th><th>Origin</th><th>Destination</th><th>Status</th><th>Date</th></tr></thead>
          <tbody id="recent-shipments-body">
            <tr><td colspan="5" style="text-align:center;color:var(--gray);">No shipments yet</td></tr>
          </tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>
<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/user-dashboard.js"></script>
</body>
</html>
