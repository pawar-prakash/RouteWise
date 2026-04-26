<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Assigned Shipments</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/assigned-shipments.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarTransport.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Assigned Shipments</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>Tracking #</th><th>Origin</th><th>Destination</th><th>Truck</th><th>Driver</th><th>Est. Delivery</th><th>Status</th></tr></thead>
          <tbody id="assigned-shipments-body"><tr><td colspan="7" style="text-align:center;color:var(--gray);">Loading...</td></tr></tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>
<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/transport-misc.js"></script>
</body>
</html>
