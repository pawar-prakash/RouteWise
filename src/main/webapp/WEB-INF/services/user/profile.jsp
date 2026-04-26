<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Profile</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/profile.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarUser.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">Profile</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">

      <div class="profile-header">
        <div class="profile-avatar" id="profile-avatar">?</div>
        <div>
          <div class="profile-name" id="profile-name">—</div>
          <div class="profile-email" id="profile-email">—</div>
          <span class="profile-type" id="profile-type">—</span>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <span class="card-title">Personal Information</span>
            <button class="btn btn-outline btn-sm" onclick="openEditModal()" style="border-color:rgba(255,255,255,0.6);color:white;">Edit</button>
          </div>
          <div class="card-body">
            <div style="display:flex;flex-direction:column;gap:16px;">
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">Full Name</span><span id="info-name" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">Email</span><span id="info-email" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">Phone</span><span id="info-phone" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">Account Type</span><span id="info-type" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray);font-size:14px;">Address</span><span id="info-address" style="font-weight:600;">—</span></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><span class="card-title">Account Stats</span></div>
          <div class="card-body">
            <div style="display:flex;flex-direction:column;gap:16px;">
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">Total Shipments</span><span id="stat-shipments" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">Storage Bookings</span><span id="stat-storages" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--gray-light);"><span style="color:var(--gray);font-size:14px;">Payments</span><span id="stat-payments" style="font-weight:600;">—</span></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--gray);font-size:14px;">Member Since</span><span id="stat-since" style="font-weight:600;">—</span></div>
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
        <div class="form-group"><label>Full Name</label><input type="text" name="name" id="edit-name" required /></div>
        <div class="form-group"><label>Email</label><input type="email" name="email" id="edit-email" required /></div>
        <div class="form-group"><label>Phone</label><input type="text" name="phone" id="edit-phone" /></div>
        <div class="form-group"><label>Address</label><input type="text" name="address" id="edit-address" /></div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-edit-profile')">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/user-profile.js"></script>
</body>
</html>
