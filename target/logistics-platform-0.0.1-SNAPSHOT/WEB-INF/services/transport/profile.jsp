<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LogiTrack — Transport Profile</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/company-profile.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarTransport.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Company Profile</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div class="profile-header">
        <div class="profile-avatar">TP</div>
        <div>
          <div class="profile-name" id="profile-company">—</div>
          <div class="profile-email" id="profile-email">—</div>
          <span class="profile-type">Transport Provider</span>
        </div>
        <button class="btn btn-outline btn-sm" style="margin-left:auto;" onclick="openModal('modal-edit-profile')">Edit Profile</button>
      </div>
      <div class="grid-2">
        <div class="card">
          <div class="card-header"><span class="card-title">Company Details</span></div>
          <div class="card-body">
            <div style="display:flex;flex-direction:column;gap:16px;">
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">License Number</span><span id="profile-license" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">Provider Type</span><span id="profile-provider-type" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">Fleet Size</span><span id="profile-fleet" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray);font-size:14px;">Operating Regions</span><span id="profile-regions" style="font-weight:600;">—</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Edit Profile Modal -->
<div class="modal-overlay" id="modal-edit-profile">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Edit Profile</span>
      <button class="modal-close" onclick="closeModal('modal-edit-profile')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <form id="edit-profile-form">
        <div class="form-group"><label>Company Name</label><input type="text" name="companyName" required /></div>
        <div class="form-group"><label>License Number</label><input type="text" name="licenseNumber" /></div>
        <div class="form-group"><label>Fleet Size</label><input type="text" name="fleetSize" /></div>
        <div class="form-group"><label>Operating Regions</label><input type="text" name="operatingRegions" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-edit-profile')">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/transport-misc.js"></script>
</body>
</html>
