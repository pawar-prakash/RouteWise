<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogiTrack — Track Shipment</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/track.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarUser.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Track Shipment</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="card" style="max-width:600px;margin-bottom:24px;">
        <div class="card-header"><span class="card-title">Track Your Shipment</span></div>
        <div class="card-body">
          <form id="track-form">
            <div class="form-group">
              <label>Enter Tracking Number</label>
              <input id="tracking-input" type="text" placeholder="e.g. TRK-001234" style="width:100%;padding:12px 16px;border:1.5px solid var(--gray-light);border-radius:10px;font-size:15px;outline:none;" required />
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Track Now</button>
          </form>
        </div>
      </div>
      <div id="track-result" class="card" style="max-width:600px;display:none;">
        <div class="card-header"><span class="card-title">Shipment Status</span></div>
        <div class="card-body">
          <div style="display:flex;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:12px;">
            <div><div style="font-size:13px;color:var(--gray);">Tracking #</div><div id="track-tracking" style="font-weight:600;"></div></div>
            <div><div style="font-size:13px;color:var(--gray);">Origin</div><div id="track-origin" style="font-weight:600;"></div></div>
            <div><div style="font-size:13px;color:var(--gray);">Destination</div><div id="track-destination" style="font-weight:600;"></div></div>
            <div><div style="font-size:13px;color:var(--gray);">Status</div><div id="track-status"></div></div>
            <div><div style="font-size:13px;color:var(--gray);">Pickup Date</div><div id="track-pickup" style="font-weight:600;"></div></div>
            <div><div style="font-size:13px;color:var(--gray);">Est. Delivery</div><div id="track-delivery" style="font-weight:600;"></div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/user-track.js"></script>
</body>
</html>
