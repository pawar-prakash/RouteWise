<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RouteWise — Sign Up</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css" />
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/sections/signup.css" />
</head>
<body>
  <div class="auth-page">
    <!-- Left Panel -->
    <div class="auth-left">
      <div class="brand">
        <div class="brand-icon">
          <svg class="brand-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
        </div>
        <span class="brand-name">RouteWise</span>
      </div>
      <h1>Join the Logistics<br>Revolution.</h1>
      <p>Create your account and start managing shipments, warehouses, and transport services today.</p>
      <div class="auth-features">
        <div class="auth-feature">
          <div class="auth-feature-icon"><svg class="icon icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></div>
          <span>Get started in minutes — no setup required</span>
        </div>
        <div class="auth-feature">
          <div class="auth-feature-icon"><svg class="icon icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
          <span>Enterprise-grade security for your data</span>
        </div>
        <div class="auth-feature">
          <div class="auth-feature-icon"><svg class="icon icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg></div>
          <span>Full dashboard with analytics and reports</span>
        </div>
        <div class="auth-feature">
          <div class="auth-feature-icon"><svg class="icon icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div>
          <span>Multi-region support for global operations</span>
        </div>
      </div>
    </div>

    <!-- Right Panel -->
    <div class="auth-right">
      <div class="auth-card">
        <h2>Create account</h2>
        <p class="subtitle">Choose your account type to get started</p>

        <!-- Role Selector -->
        <div class="role-selector" style="grid-template-columns:1fr 1fr 1fr;">
          <div class="role-card active" data-role="user" onclick="selectRole('user')">
            <div class="role-icon"><svg class="icon icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
            <div class="role-title">User</div>
            <div class="role-desc">Ship &amp; track cargo</div>
          </div>
          <div class="role-card" data-role="transport" onclick="selectRole('transport')">
            <div class="role-icon"><svg class="icon icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div>
            <div class="role-title">Transport Provider</div>
            <div class="role-desc">Manage trucks &amp; fleet</div>
          </div>
          <div class="role-card" data-role="warehouse" onclick="selectRole('warehouse')">
            <div class="role-icon"><svg class="icon icon-xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></div>
            <div class="role-title">Warehouse Provider</div>
            <div class="role-desc">Manage storage facilities</div>
          </div>
        </div>

        <form id="signup-form" action="#" method="post">
          <input type="hidden" id="selected-role" name="selectedRole" value="user" />
          <div class="form-row">
            <div class="form-group">
              <label for="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="Rahul Sharma" required />
            </div>
            <div class="form-group">
              <label for="phone">Phone</label>
              <input type="tel" id="phone" name="phone" placeholder="+91 98765 43210" />
            </div>
          </div>

          <div class="form-group">
            <label for="signup-email">Email address</label>
            <input type="email" id="signup-email" name="email" placeholder="you@example.com" required />
          </div>

          <div class="form-group">
            <label for="user-type">Account Type</label>
            <select id="user-type" name="userType">
              <option value="individual">Individual</option>
              <option value="company">Company</option>
            </select>
          </div>

          <div class="form-group">
            <label for="address">Address</label>
            <input type="text" id="address" name="address" placeholder="42 MG Road, Mumbai, Maharashtra" />
          </div>

          <!-- Transport Provider fields -->
          <div id="transport-fields" style="display:none;">
            <div class="divider">Transport Provider Details</div>
            <div class="form-row">
              <div class="form-group">
                <label>License Number</label>
                <input type="text" name="licenseNumber" placeholder="LIC-12345" />
              </div>
              <div class="form-group">
                <label>Provider Type</label>
                <select name="providerType" id="transport-provider-type" onchange="toggleCompanyFields()">
                  <option value="truck_company">Truck Company</option>
                  <option value="individual_driver">Individual Driver</option>
                </select>
              </div>
            </div>
            <!-- Company-only fields -->
            <div id="company-only-fields">
              <div class="form-group">
                <label>Company Name</label>
                <input type="text" name="companyName" placeholder="ABC Logistics Ltd." />
              </div>
              <div class="form-group">
                <label>Fleet Size</label>
                <input type="text" name="fleetSize" placeholder="e.g. 10 trucks" />
              </div>
            </div>
            <div class="form-group">
              <label>Operating Regions</label>
              <input type="text" name="operatingRegions" placeholder="e.g. Pan India, South India" />
            </div>
            <!-- Individual-only fields placeholder (not needed) -->
            <div class="form-row">
              <div class="form-group">
                <label>Price per KM (&#8377;)</label>
                <input type="number" name="pricePerKm" placeholder="e.g. 12.50" step="0.01" min="0" />
              </div>
              <div class="form-group">
                <label>Min Capacity (tons)</label>
                <input type="number" name="minCapacityTons" placeholder="e.g. 1.0" step="0.1" min="0" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Max Capacity (tons)</label>
                <input type="number" name="maxCapacityTons" placeholder="e.g. 10.0" step="0.1" min="0" />
              </div>
              <div class="form-group">
                <label>Max Volume (m&#179;)</label>
                <input type="number" name="maxVolumeCubicM" placeholder="e.g. 20.0" step="0.1" min="0" />
              </div>
            </div>
          </div>

          <!-- Warehouse Provider fields -->
          <div id="warehouse-fields" style="display:none;">
            <div class="divider">Warehouse Provider Details</div>
            <div class="form-group">
              <label>Company Name</label>
              <input type="text" name="companyName" placeholder="SafeStore Pvt. Ltd." />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>License Number</label>
                <input type="text" name="licenseNumber" placeholder="LIC-67890" />
              </div>
              <div class="form-group">
                <label>Service Type</label>
                <select name="serviceType">
                  <option value="warehouse">Warehouse Only</option>
                  <option value="both">Warehouse + Transport</option>
                </select>
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="signup-password">Password</label>
              <input type="password" id="signup-password" name="password" placeholder="••••••••" required />
            </div>
            <div class="form-group">
              <label for="confirm-password">Confirm Password</label>
              <input type="password" id="confirm-password" name="confirmPassword" placeholder="••••••••" required />
            </div>
          </div>

          <button type="submit" class="btn btn-primary">Create Account</button>
        </form>

        <div class="auth-footer">
          Already have an account? <a href="${pageContext.request.contextPath}/login">Sign in</a>
        </div>
      </div>
    </div>
  </div>

  <script src="${pageContext.request.contextPath}/js/main.js"></script>
  <script src="${pageContext.request.contextPath}/js/auth.js"></script>
</body>
</html>
