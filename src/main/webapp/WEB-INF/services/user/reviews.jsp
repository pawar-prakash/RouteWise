<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — My Reviews</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/reviews.css" />
</head>
<body>
<div class="dashboard">
  <%@ include file="../common/sidebarUser.jsp" %>
  <div class="main-content">
    <div class="topbar">
      <span class="topbar-title">My Reviews</span>
      <div class="topbar-actions"><a href="${pageContext.request.contextPath}/login" class="btn btn-outline btn-sm">Logout</a></div>
    </div>
    <div class="page-content">
      <div id="reviews-sections">
        <div style="text-align:center;color:var(--gray);padding:60px;">Loading services...</div>
      </div>
    </div>
  </div>
</div>

<!-- Write Review Modal -->
<div class="modal-overlay" id="modal-write-review">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Write a Review</span>
      <button class="modal-close" onclick="closeModal('modal-write-review')">&#x2715;</button>
    </div>
    <div class="modal-body">
      <div id="review-service-info" style="background:var(--light);border-radius:10px;padding:12px 16px;margin-bottom:16px;font-size:13px;color:var(--gray);"></div>
      <form id="write-review-form">
        <input type="hidden" id="review-shipment-id" name="shipmentId" />
        <input type="hidden" id="review-type" name="reviewType" />
        <div class="form-group">
          <label>Rating</label>
          <div id="star-rating-container" class="star-rating" data-rating="0" style="font-size:28px;gap:8px;">
            <span class="star" style="cursor:pointer;">&#9733;</span>
            <span class="star" style="cursor:pointer;">&#9733;</span>
            <span class="star" style="cursor:pointer;">&#9733;</span>
            <span class="star" style="cursor:pointer;">&#9733;</span>
            <span class="star" style="cursor:pointer;">&#9733;</span>
          </div>
        </div>
        <div class="form-group">
          <label>Comment</label>
          <textarea name="comment" rows="4" style="width:100%;padding:12px 16px;border:1.5px solid var(--gray-light);border-radius:10px;font-size:14px;resize:vertical;" placeholder="Share your experience..."></textarea>
        </div>
        <div class="modal-footer" style="padding:0;margin-top:16px;">
          <button type="button" class="btn btn-outline" onclick="closeModal('modal-write-review')">Cancel</button>
          <button type="submit" class="btn btn-primary">Submit Review</button>
        </div>
      </form>
    </div>
  </div>
</div>

<script src="${pageContext.request.contextPath}/js/main.js"></script>
<script src="${pageContext.request.contextPath}/js/user-reviews.js"></script>
</body>
</html>
