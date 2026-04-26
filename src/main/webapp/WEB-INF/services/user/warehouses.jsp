<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Warehouses</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/warehouses.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarUser.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Warehouses</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <input id="search-warehouses" class="search-input" type="text" placeholder="Search by name or location..." />
        <select id="filter-type" class="filter-select">
          <option value="">All Types</option>
          <option value="cold_storage">Cold Storage</option>
          <option value="dry_storage">Dry Storage</option>
          <option value="hazmat">Hazmat</option>
          <option value="general">General</option>
        </select>
      </div>
      <div id="warehouses-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;">
        <div style="grid-column:1/-1;text-align:center;color:var(--gray);padding:40px;">Loading warehouses...</div>
      </div>
    </div>
  </div>
</div>

<!-- Book Storage Modal -->
<div class="modal-overlay" id="modal-book-storage">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Book Storage — <span id="book-warehouse-name"></span></span>
      <button class="modal-close" onclick="closeModal('modal-book-storage')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <div id="book-warehouse-info" style="background:var(--light);border-radius:10px;padding:12px 16px;margin-bottom:16px;font-size:13px;color:var(--gray);"></div>
      <form id="book-storage-form">
        <input type="hidden" id="book-warehouse-id" name="warehouseId" />
        <div class="form-group">
          <label>Select Shipment</label>
          <select id="book-shipment-select" name="shipmentId" required>
            <option value="">-- Select a shipment --</option>
          </select>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Storage Start Date</label><input type="datetime-local" name="storageStartDate" required /></div>
          <div class="form-group"><label>Storage End Date</label><input type="datetime-local" name="storageEndDate" required /></div>
        </div>
        <div class="form-group"><label>Storage Location (optional)</label><input type="text" name="storageLocation" placeholder="e.g. Rack A3, Bay 2" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-book-storage')">Cancel</button>
          <button type="submit" class="btn btn-primary">Confirm Booking</button>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/user-warehouses.js"></script>
</body>
</html>
