<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogiTrack — My Trucks</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/trucks.css" />
  <style>.truck-card{background:white;border-radius:16px;border:1px solid var(--gray-light);padding:20px;}</style>
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarTransport.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">My Trucks</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <button class="btn btn-primary" onclick="openModal('modal-add-truck')">+ Add Truck</button>
      </div>
      <div id="trucks-container" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px;">
        <p style="color:var(--gray);">Loading...</p>
      </div>
    </div>
  </div>
</div>

<!-- Add Truck Modal -->
<div class="modal-overlay" id="modal-add-truck">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Add New Truck</span>
      <button class="modal-close" onclick="closeModal('modal-add-truck')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="new-truck-form">
        <div class="form-row">
          <div class="form-group"><label>License Plate</label><input type="text" name="licensePlate" placeholder="MH-12-AB-1234" required /></div>
          <div class="form-group"><label>Truck Type</label><input type="text" name="truckType" placeholder="e.g. Heavy Truck, Van" required /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Capacity (tons)</label><input type="number" name="capacity" placeholder="0" step="0.1" /></div>
          <div class="form-group"><label>Status</label>
            <select name="status">
              <option value="available">Available</option>
              <option value="in_transit">In Transit</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
        </div>
        <div class="form-group"><label>Current Location</label><input type="text" name="currentLocation" placeholder="City, State" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-add-truck')">Cancel</button>
          <button type="submit" class="btn btn-primary">Add Truck</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- Edit Truck Modal -->
<div class="modal-overlay" id="modal-edit-truck">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Edit Truck</span>
      <button class="modal-close" onclick="closeModal('modal-edit-truck')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="edit-truck-form">
        <div class="form-row">
          <div class="form-group"><label>License Plate</label><input type="text" name="licensePlate" required /></div>
          <div class="form-group"><label>Truck Type</label><input type="text" name="truckType" required /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Capacity (tons)</label><input type="number" name="capacity" step="0.1" /></div>
          <div class="form-group"><label>Status</label>
            <select name="status">
              <option value="available">Available</option>
              <option value="in_transit">In Transit</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
        </div>
        <div class="form-group"><label>Current Location</label><input type="text" name="currentLocation" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-edit-truck')">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/transport-trucks.js"></script>
</body>
</html>
