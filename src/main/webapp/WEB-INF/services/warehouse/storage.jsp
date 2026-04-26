<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Storage Records</title>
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
        <input id="search-storage" class="search-input" type="text" placeholder="Search by shipment or warehouse..." />
        <select id="filter-status" class="filter-select">
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="stored">Stored</option>
          <option value="retrieval_requested">Retrieval Requested</option>
          <option value="retrieved">Retrieved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>Shipment</th><th>User</th><th>Warehouse</th><th>Location</th><th>Start Date</th><th>End Date</th><th>Fee (&#8377;)</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody id="storage-records-body">
            <tr><td colspan="9" style="text-align:center;color:var(--gray);">No storage records found</td></tr>
          </tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>

<!-- Edit Storage Modal -->
<div class="modal-overlay" id="modal-edit-storage">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Update Storage Record</span>
      <button class="modal-close" onclick="closeModal('modal-edit-storage')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="edit-storage-form">
        <div class="form-group"><label>Storage Location</label><input type="text" name="storageLocation" placeholder="e.g. Zone A, Rack 2" /></div>
        <div class="form-row">
          <div class="form-group"><label>Start Date</label><input type="datetime-local" name="storageStartDate" /></div>
          <div class="form-group"><label>End Date</label><input type="datetime-local" name="storageEndDate" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Storage Fee (&#8377;)</label><input type="number" name="storageFee" step="0.01" /></div>
          <div class="form-group"><label>Status</label>
            <select name="storageStatus">
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="stored">Stored</option>
              <option value="retrieval_requested">Retrieval Requested</option>
              <option value="retrieved">Retrieved</option>
              <option value="rejected">Rejected</option>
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
