<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Reviews</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/reviews-received.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarWarehouse.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Reviews</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <input id="search-wh-reviews" class="search-input" type="text" placeholder="Search by shipment or user..." />
        <select id="filter-wh-rating" class="filter-select">
          <option value="">All Ratings</option>
          <option value="5">★★★★★ 5</option>
          <option value="4">★★★★ 4+</option>
          <option value="3">★★★ 3+</option>
          <option value="2">★★ 2+</option>
          <option value="1">★ 1+</option>
        </select>
      </div>
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>Shipment</th><th>User</th><th>Rating</th><th>Comment</th><th>Date</th></tr></thead>
          <tbody id="warehouse-reviews-body">
            <tr><td colspan="5" style="text-align:center;color:var(--gray);">No reviews yet</td></tr>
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
