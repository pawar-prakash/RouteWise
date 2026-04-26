<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — My Warehouses</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/warehouses-mgmt.css" />
  <style>
    .wh-card { background:white; border-radius:16px; border:1px solid var(--gray-light); padding:20px; }
    .capacity-bar { height:8px; border-radius:4px; background:var(--gray-light); margin:8px 0 4px; }
  </style>
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarWarehouse.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">My Warehouses</span>
      <div class="topbar-actions">
        <a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a>
      </div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <input id="search-warehouses" class="search-input" type="text" placeholder="Search warehouses..." />
        <select id="filter-type" class="filter-select">
          <option value="">All Types</option>
          <option value="cold_storage">Cold Storage</option>
          <option value="dry_storage">Dry Storage</option>
          <option value="hazmat">Hazmat</option>
          <option value="general">General</option>
        </select>
        <button class="btn btn-primary" onclick="openModal('modal-add-warehouse')">+ Add Warehouse</button>
      </div>
      <div id="warehouses-container" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;">
        <p style="color:var(--gray);">Loading...</p>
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
        <div class="form-group"><label>Total Capacity (m&#179;)</label><input type="number" name="capacity" placeholder="0" /></div>
        <div class="form-group"><label>Warehouse Type</label>
          <select name="warehouseType">
            <option value="dry_storage">Dry Storage</option>
            <option value="cold_storage">Cold Storage</option>
            <option value="hazmat">Hazmat</option>
            <option value="general">General</option>
          </select>
        </div>
        <div class="form-group"><label>Price per Volume (&#8377;/m&#179;)</label><input type="number" name="pricePerVolume" placeholder="e.g. 50.00" step="0.01" min="0" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-add-warehouse')">Cancel</button>
          <button type="submit" class="btn btn-primary">Add Warehouse</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- Edit Warehouse Modal -->
<div class="modal-overlay" id="modal-edit-warehouse">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Edit Warehouse</span>
      <button class="modal-close" onclick="closeModal('modal-edit-warehouse')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="edit-warehouse-form">
        <div class="form-group"><label>Warehouse Name</label><input type="text" name="name" required /></div>
        <div class="form-group"><label>Location</label><input type="text" name="location" required /></div>
        <div class="form-group"><label>Total Capacity (m&#179;)</label><input type="number" name="capacity" step="0.1" min="0" /></div>
        <div class="form-group">
          <label>Available Space (m&#179;)</label>
          <input type="number" name="availableSpace" step="0.1" min="0" style="width:100%;" />
        </div>
        <div class="form-group"><label>Warehouse Type</label>
          <select name="warehouseType">
            <option value="dry_storage">Dry Storage</option>
            <option value="cold_storage">Cold Storage</option>
            <option value="hazmat">Hazmat</option>
            <option value="general">General</option>
          </select>
        </div>
        <div class="form-group"><label>Price per Volume (&#8377;/m&#179;)</label><input type="number" name="pricePerVolume" placeholder="e.g. 50.00" step="0.01" min="0" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;display:flex;justify-content:space-between;">
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteWarehouse(document.getElementById('edit-warehouse-form').dataset.id)">Delete Warehouse</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-outline" onclick="closeModal('modal-edit-warehouse')">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Changes</button>
          </div>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/warehouse-warehouses.js"></script>
</body>
</html>
