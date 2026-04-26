<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogiTrack — Transport Assignments</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/assignments.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarTransport.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Transport Assignments</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <button class="btn btn-primary" onclick="openModal('modal-new-assignment')">+ New Assignment</button>
      </div>
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>ID</th><th>Shipment</th><th>Truck</th><th>Driver</th><th>Contact</th><th>Assigned</th><th>Est. Delivery</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody id="assignments-body"><tr><td colspan="9" style="text-align:center;color:var(--gray);">Loading...</td></tr></tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>

<!-- New Assignment Modal -->
<div class="modal-overlay" id="modal-new-assignment">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">New Assignment</span>
      <button class="modal-close" onclick="closeModal('modal-new-assignment')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="new-assignment-form">
        <div class="form-group"><label>Shipment (Pending)</label>
          <select name="shipmentId" id="assign-shipment"><option>Loading...</option></select>
        </div>
        <div class="form-group"><label>Truck</label>
          <select name="truckId" id="assign-truck"><option>Loading...</option></select>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Driver Name</label><input type="text" name="driverName" placeholder="Full name" required /></div>
          <div class="form-group"><label>Driver Contact</label><input type="text" name="driverContact" placeholder="+91 98765 43210" /></div>
        </div>
        <div class="form-group"><label>Estimated Delivery</label><input type="datetime-local" name="estimatedDelivery" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-new-assignment')">Cancel</button>
          <button type="submit" class="btn btn-primary">Create Assignment</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- Edit Assignment Modal -->
<div class="modal-overlay" id="modal-edit-assignment">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Edit Assignment</span>
      <button class="modal-close" onclick="closeModal('modal-edit-assignment')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="edit-assignment-form">
        <div class="form-row">
          <div class="form-group"><label>Driver Name</label><input type="text" name="driverName" /></div>
          <div class="form-group"><label>Driver Contact</label><input type="text" name="driverContact" /></div>
        </div>
        <div class="form-group"><label>Status</label>
          <select name="assignmentStatus">
            <option value="assigned">Assigned</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div class="form-group"><label>Estimated Delivery</label><input type="datetime-local" name="estimatedDelivery" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-edit-assignment')">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/transport-assignments.js"></script>
</body>
</html>
