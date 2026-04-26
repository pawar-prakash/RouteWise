<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Transport Assignments</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/transport.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarUser.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Transport Assignments</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <input class="search-input" type="text" placeholder="Search assignments..." />
        <select class="filter-select">
          <option value="">All Statuses</option>
          <option>Assigned</option><option>In Progress</option><option>Completed</option><option>Cancelled</option>
        </select>
      </div>
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>Assignment ID</th><th>Tracking #</th><th>Truck</th><th>Driver</th><th>Driver Contact</th><th>Assigned Date</th><th>Est. Delivery</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr>
              <td>#TA-001</td><td>TRK-001234</td><td>MH-12-AB-1234 (Heavy Truck)</td><td>Rahul Sharma</td><td>+91 98765 43210</td><td>Mar 18, 2026</td><td>Mar 22, 2026</td>
              <td><span class="status-badge status-in_transit">In Progress</span></td>
              <td><a href="${pageContext.request.contextPath}/user/viewAssignment?id=1" class="btn btn-outline btn-sm">View</a></td>
            </tr>
            <tr>
              <td>#TA-002</td><td>TRK-001198</td><td>KA-05-XY-5678 (Van)</td><td>Priya Patel</td><td>+91 91234 56789</td><td>Mar 10, 2026</td><td>Mar 15, 2026</td>
              <td><span class="status-badge status-completed">Completed</span></td>
              <td><a href="${pageContext.request.contextPath}/user/viewAssignment?id=2" class="btn btn-outline btn-sm">View</a></td>
            </tr>
          </tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>
<script src="${pageContext.request.contextPath}/js/main.js"></script>
</body>
</html>
