// ===== AUTH =====

function selectRole(role) {
  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('active'));
  document.querySelector(`.role-card[data-role="${role}"]`)?.classList.add('active');
  document.getElementById('selected-role').value = role;
  document.getElementById('transport-fields').style.display = role === 'transport' ? 'block' : 'none';
  document.getElementById('warehouse-fields').style.display = role === 'warehouse' ? 'block' : 'none';
  if (role === 'transport') toggleCompanyFields();
}

function toggleCompanyFields() {
  const providerType = document.getElementById('transport-provider-type')?.value;
  const isIndividual = providerType === 'individual_driver';
  const companyFields = document.getElementById('company-only-fields');
  if (companyFields) companyFields.style.display = isIndividual ? 'none' : 'block';
}

function initLogin() {
  document.getElementById('login-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    apiFetch('/users/login', { method: 'POST', body: JSON.stringify({ email, password }) })
      .then(user => {
        sessionStorage.setItem('userId', user.userId);
        sessionStorage.setItem('userName', user.name);
        sessionStorage.setItem('userEmail', user.email);
        sessionStorage.setItem('userType', user.userType);
        if (user.operator) sessionStorage.setItem('operatorId', user.operator.operatorId);
        if (user.transportProvider) sessionStorage.setItem('transportProviderId', user.transportProvider.providerId);
        const type = (user.userType || '').toLowerCase();
        if (type === 'transport') location.href = '/transport/dashboard';
        else if (type === 'warehouse') location.href = '/warehouse/dashboard';
        else location.href = '/user/dashboard';
      })
      .catch(err => showToast('Login failed: ' + err.message, 'error'));
  });
}

function initSignup() {
  document.getElementById('signup-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const pwd = document.getElementById('signup-password').value;
    const confirm = document.getElementById('confirm-password').value;
    if (pwd !== confirm) { showToast('Passwords do not match', 'error'); return; }
    const role = document.getElementById('selected-role').value;
    const fd = new FormData(this);
    const data = Object.fromEntries(fd.entries());
    delete data.confirmPassword;
    let endpoint = '/users';
    if (role === 'transport') endpoint = '/transport-providers/register';
    else if (role === 'warehouse') endpoint = '/operators/register';
    apiFetch(endpoint, { method: 'POST', body: JSON.stringify(data) })
      .then(() => { showToast('Account created! Please log in.'); setTimeout(() => location.href = '/', 1500); })
      .catch(err => showToast('Signup failed: ' + err.message, 'error'));
  });
}

document.addEventListener('DOMContentLoaded', function() {
  initLogin();
  initSignup();
});
