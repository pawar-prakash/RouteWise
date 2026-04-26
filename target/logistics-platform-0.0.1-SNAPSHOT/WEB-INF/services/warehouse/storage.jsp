<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogiTrack — Storage Records</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/storage-records.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarWarehouse.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Storage Records</span>
      <div class="topbar-actions">
        <a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a>
      </div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <button class="btn btn-primary" onclick="openModal('modal-add-storage')">+ Add Record</button>
      </div>
      <div class="card">
        <div class="table-wrapper">
          <table>
            <thead>
              <tr><th>ID</th><th>Shipment</th><th>Warehouse</th><th>Location</th><th>Start Date</th><th>End Date</th><th>Status</th><th>Fee (&#8377;)</th><th>Actions</th></tr>
            </thead>
            <tbody id="storage-records-body">
              <tr><td colspan="9" style="text-align:center;color:var(--gray);">Loading...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Add Storage Modal -->
<div class="modal-overlay" id="modal-add-storage">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Add Storage Record</span>
      <button class="modal-close" onclick="closeModal('modal-add-storage')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="add-storage-form">
        <div class="form-group"><label>Shipment</label>
          <select name="shipmentId" id="storage-shipment"><option>Loading...</option></select>
        </div>
        <div class="form-group"><label>Warehouse</label>
          <select name="warehouseId" id="storage-warehouse"><option>Loading...</option></select>
        </div>
        <div class="form-group"><label>Storage Location</label><input type="text" name="storageLocation" placeholder="e.g. Zone A, Rack 2" /></div>
        <div class="form-row">
          <div class="form-group"><label>Start Date</label><input type="datetime-local" name="storageStartDate" /></div>
          <div class="form-group"><label>End Date</label><input type="datetime-local" name="storageEndDate" /></div>
        </div>
        <div class="form-group"><label>Storage Fee (&#8377;)</label><input type="number" name="storageFee" placeholder="0" step="0.01" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-add-storage')">Cancel</button>
          <button type="submit" class="btn btn-primary">Add Record</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- Edit Storage Modal -->
<div class="modal-overlay" id="modal-edit-storage">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Edit Storage Record</span>
      <button class="modal-close" onclick="closeModal('modal-edit-storage')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="edit-storage-form">
        <div class="form-group"><label>Storage Location</label><input type="text" name="storageLocation" /></div>
        <div class="form-row">
          <div class="form-group"><label>Start Date</label><input type="datetime-local" name="storageStartDate" /></div>
          <div class="form-group"><label>End Date</label><input type="datetime-local" name="storageEndDate" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Storage Fee (&#8377;)</label><input type="number" name="storageFee" step="0.01" /></div>
          <div class="form-group"><label>Status</label>
            <select name="storageStatus">
              <option value="stored">Stored</option>
              <option value="retrieved">Retrieved</option>
            </select>
          </div>
        </div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-edit-storage')">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/warehouse-storage.js"></script>
</body>
</html>
