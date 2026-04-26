<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<aside class="sidebar">
  <div class="sidebar-brand">
    <div class="sidebar-brand-icon"><svg class="icon icon-lg" style="color:white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></div>
    <span class="sidebar-brand-name">LogiTrack</span>
  </div>
  <nav class="sidebar-nav">
    <div class="nav-section-title">Overview</div>
    <a class="nav-item" href="${pageContext.request.contextPath}/warehouse/dashboard"><span class="nav-icon"><svg class="icon icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span><span class="nav-label">Dashboard</span></a>
    <div class="nav-section-title">Warehouse Management</div>
    <a class="nav-item" href="${pageContext.request.contextPath}/warehouse/warehouses"><span class="nav-icon"><svg class="icon icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></span><span class="nav-label">My Warehouses</span></a>
    <a class="nav-item" href="${pageContext.request.contextPath}/warehouse/storage"><span class="nav-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg></span><span class="nav-label">Storage Records</span></a>
    <div class="nav-section-title">Operations</div>
    <a class="nav-item" href="${pageContext.request.contextPath}/warehouse/shipments"><span class="nav-icon"><svg class="icon icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></span><span class="nav-label">Stored Shipments</span></a>
    <a class="nav-item" href="${pageContext.request.contextPath}/warehouse/reviews"><span class="nav-icon"><svg class="icon icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span><span class="nav-label">Reviews Received</span></a>
    <div class="nav-section-title">Account</div>
    <a class="nav-item" href="${pageContext.request.contextPath}/warehouse/profile"><span class="nav-icon"><svg class="icon icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></span><span class="nav-label">Company Profile</span></a>
  </nav>
  <div class="sidebar-footer">
    <div class="user-info">
      <div class="user-avatar" id="sidebar-avatar" style="background:#059669;">?</div>
      <div>
        <div class="user-name" id="sidebar-name">Loading...</div>
        <div class="user-role">Warehouse Provider</div>
      </div>
    </div>
  </div>
</aside>
