<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise &mdash; Warehouse Storage</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/storage.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarUser.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">My Storage Bookings</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <input id="search-storage" class="search-input" type="text" placeholder="Search by shipment or warehouse..." />
        <select id="filter-storage-status" class="filter-select">
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="stored">Stored</option>
          <option value="retrieval_requested">Retrieval Requested</option>
          <option value="retrieved">Retrieved</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>Shipment</th><th>Warehouse</th><th>Location</th><th>Start Date</th><th>End Date</th><th>Fee (&#8377;)</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody id="user-storage-body">
            <tr><td colspan="8" style="text-align:center;color:var(--gray);">No storage bookings yet</td></tr>
          </tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>

<!-- View Storage Modal -->
<div class="modal-overlay" id="modal-view-storage">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Storage Details</span>
      <button class="modal-close" onclick="closeModal('modal-view-storage')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:14px;">
        <div><span style="color:var(--gray);">Shipment</span><div id="vs-shipment" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Status</span><div id="vs-status" style="margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Warehouse</span><div id="vs-warehouse" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Location</span><div id="vs-location" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Start Date</span><div id="vs-start" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">End Date</span><div id="vs-end" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Storage Fee</span><div id="vs-fee" style="font-weight:600;margin-top:4px;"></div></div>
      </div>
    </div>
    <div class="modal-footer" style="display:flex;justify-content:flex-end;gap:8px;">
      <button class="btn btn-outline" onclick="closeModal('modal-view-storage')">Close</button>
      <button id="modal-action-btn" class="btn btn-primary" style="display:none;"></button>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/user-storage.js"></script>
</body>
</html>
