<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogiTrack — My Shipments</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/shipments.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarUser.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">My Shipments</span>
      <div class="topbar-actions">
        <a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a>
      </div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <input id="search-shipments" class="search-input" type="text" placeholder="Search by tracking number, origin, destination..." />
        <select id="filter-status" class="filter-select">
          <option value="">All Statuses</option>
          <option value="pending">Pending</option><option value="assigned">Assigned</option>
          <option value="in_transit">In Transit</option><option value="stored">Stored</option>
          <option value="delivered">Delivered</option><option value="cancelled">Cancelled</option>
        </select>
        <button class="btn btn-primary" onclick="openModal('modal-new-shipment')">+ New Shipment</button>
      </div>
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>Tracking #</th><th>Origin</th><th>Destination</th><th>Cargo Type</th><th>Weight (kg)</th><th>Volume (m&#179;)</th><th>Status</th><th>Pickup Date</th><th>Actions</th></tr></thead>
          <tbody id="shipments-body"><tr><td colspan="9" style="text-align:center;color:var(--gray);">No shipments yet</td></tr></tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>

<!-- New Shipment Modal -->
<div class="modal-overlay" id="modal-new-shipment">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">New Shipment</span>
      <button class="modal-close" onclick="closeModal('modal-new-shipment')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="new-shipment-form">
        <div class="form-row">
          <div class="form-group"><label>Origin</label><input type="text" name="origin" placeholder="City, State" required /></div>
          <div class="form-group"><label>Destination</label><input type="text" name="destination" placeholder="City, State" required /></div>
        </div>
        <div class="form-group"><label>Cargo Type</label><input type="text" name="cargoType" placeholder="e.g. Electronics, Furniture" /></div>
        <div class="form-row">
          <div class="form-group"><label>Weight (kg)</label><input type="number" name="weight" placeholder="0" step="0.1" /></div>
          <div class="form-group"><label>Volume (m&#179;)</label><input type="number" name="volume" placeholder="0" step="0.1" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Pickup Date</label><input type="datetime-local" name="pickupDate" /></div>
          <div class="form-group"><label>Delivery Date</label><input type="datetime-local" name="deliveryDate" /></div>
        </div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-new-shipment')">Cancel</button>
          <button type="submit" class="btn btn-primary">Create Shipment</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- View Shipment Modal -->
<div class="modal-overlay" id="modal-view-shipment">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Shipment Details</span>
      <button class="modal-close" onclick="closeModal('modal-view-shipment')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:14px;">
        <div><span style="color:var(--gray);">Tracking #</span><div id="view-tracking" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Status</span><div id="view-status" style="margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Origin</span><div id="view-origin" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Destination</span><div id="view-destination" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Cargo Type</span><div id="view-cargo" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Weight</span><div id="view-weight" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Volume</span><div id="view-volume" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Pickup Date</span><div id="view-pickup" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Delivery Date</span><div id="view-delivery" style="font-weight:600;margin-top:4px;"></div></div>
      </div>
      <div id="view-driver-section" style="display:none;margin-top:20px;padding-top:16px;border-top:1px solid var(--gray-light);">
        <div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--gray);margin-bottom:12px;">Assigned Driver</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:14px;">
          <div><span style="color:var(--gray);">Driver Name</span><div id="view-driver-name" style="font-weight:600;margin-top:4px;"></div></div>
          <div><span style="color:var(--gray);">Driver Contact</span><div id="view-driver-contact" style="font-weight:600;margin-top:4px;"></div></div>
          <div><span style="color:var(--gray);">Truck Plate</span><div id="view-truck-plate" style="font-weight:600;margin-top:4px;"></div></div>
          <div><span style="color:var(--gray);">Est. Delivery</span><div id="view-est-delivery" style="font-weight:600;margin-top:4px;"></div></div>
        </div>
      </div>
    </div>
    <div class="modal-footer"><button class="btn btn-outline" onclick="closeModal('modal-view-shipment')">Close</button></div>
  </div>
</div>

<!-- Edit Shipment Modal -->
<div class="modal-overlay" id="modal-edit-shipment">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Edit Shipment</span>
      <button class="modal-close" onclick="closeModal('modal-edit-shipment')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="edit-shipment-form">
        <div class="form-row">
          <div class="form-group"><label>Origin</label><input type="text" name="origin" required /></div>
          <div class="form-group"><label>Destination</label><input type="text" name="destination" required /></div>
        </div>
        <div class="form-group"><label>Cargo Type</label><input type="text" name="cargoType" /></div>
        <div class="form-row">
          <div class="form-group"><label>Weight (kg)</label><input type="number" name="weight" step="0.1" /></div>
          <div class="form-group"><label>Volume (m&#179;)</label><input type="number" name="volume" step="0.1" /></div>
        </div>
        <div class="form-group"><label>Status</label>
          <select name="status">
            <option value="pending">Pending</option><option value="assigned">Assigned</option>
            <option value="in_transit">In Transit</option><option value="stored">Stored</option>
            <option value="delivered">Delivered</option><option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Pickup Date</label><input type="datetime-local" name="pickupDate" /></div>
          <div class="form-group"><label>Delivery Date</label><input type="datetime-local" name="deliveryDate" /></div>
        </div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-edit-shipment')">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/user-shipments.js"></script>
</body>
</html>
