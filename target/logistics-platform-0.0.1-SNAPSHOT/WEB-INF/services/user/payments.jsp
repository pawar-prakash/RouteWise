<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogiTrack — Payments</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/payments.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarUser.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">My Payments</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="filter-bar">
        <input id="search-payments" class="search-input" type="text" placeholder="Search by shipment or transaction ID..." />
        <select id="filter-payment-status" class="filter-select">
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>
      <div class="card">
        <div class="table-wrapper"><table>
          <thead><tr><th>Shipment</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th><th>Transaction ID</th><th>Actions</th></tr></thead>
          <tbody id="payments-body">
            <tr><td colspan="7" style="text-align:center;color:var(--gray);">No payments yet</td></tr>
          </tbody>
        </table></div>
      </div>
    </div>
  </div>
</div>

<!-- View Payment Modal -->
<div class="modal-overlay" id="modal-view-payment">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Payment Details</span>
      <button class="modal-close" onclick="closeModal('modal-view-payment')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:14px;">
        <div><span style="color:var(--gray);">Shipment</span><div id="vp-shipment" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Status</span><div id="vp-status" style="margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Amount</span><div id="vp-amount" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Method</span><div id="vp-method" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Date</span><div id="vp-date" style="font-weight:600;margin-top:4px;"></div></div>
        <div><span style="color:var(--gray);">Transaction ID</span><div id="vp-txn" style="font-weight:600;margin-top:4px;"></div></div>
      </div>
    </div>
    <div class="modal-footer"><button class="btn btn-outline" onclick="closeModal('modal-view-payment')">Close</button></div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/user-payments.js"></script>
</body>
</html>
