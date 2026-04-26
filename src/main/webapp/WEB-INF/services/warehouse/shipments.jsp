<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Stored Shipments</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/stored-shipments.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarWarehouse.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Stored Shipments</span>
      <div class="topbar-actions">
        <a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a>
      </div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <input id="search-stored" class="search-input" type="text" placeholder="Search by tracking, origin or destination..." />
        <select id="filter-warehouse" class="filter-select">
          <option value="">All Warehouses</option>
        </select>
      </div>
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>Tracking #</th><th>User</th><th>Origin</th><th>Destination</th><th>Cargo</th><th>Weight</th><th>Volume</th><th>Warehouse</th><th>Location</th><th>Since</th><th>Fee (&#8377;)</th></tr></thead>
          <tbody id="stored-shipments-body">
            <tr><td colspan="11" style="text-align:center;color:var(--gray);">No stored shipments</td></tr>
          </tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>
<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/warehouse-misc.js"></script>
</body>
</html>
