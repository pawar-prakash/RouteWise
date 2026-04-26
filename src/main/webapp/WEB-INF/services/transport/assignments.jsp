<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Transport Assignments</title>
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
        <input id="search-assignments" class="search-input" type="text" placeholder="Search by shipment, truck or driver..." />
        <select id="filter-assignment-status" class="filter-select">
          <option value="">All Statuses</option>
          <option value="in_progress">In Transit</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>Shipment</th><th>Route</th><th>Truck</th><th>Driver</th><th>Contact</th><th>Assigned Date</th><th>Delivery Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody id="assignments-body">
            <tr><td colspan="8" style="text-align:center;color:var(--gray);">No assignments yet</td></tr>
          </tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/transport-assignments.js"></script>
</body>
</html>
