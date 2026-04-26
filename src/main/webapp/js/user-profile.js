// ===== USER PROFILE =====

let currentUser = null;

function populateProfile(u) {
  currentUser = u;
  const initial = (u.name || '?').charAt(0).toUpperCase();
  document.getElementById('profile-avatar').textContent = initial;
  document.getElementById('profile-name').textContent = u.name || '—';
  document.getElementById('profile-email').textContent = u.email || '—';
  document.getElementById('profile-type').textContent = u.userType || '—';
  document.getElementById('info-name').textContent = u.name || '—';
  document.getElementById('info-email').textContent = u.email || '—';
  document.getElementById('info-phone').textContent = u.phone || '—';
  document.getElementById('info-type').textContent = u.userType || '—';
  document.getElementById('info-address').textContent = u.address || '—';
  document.getElementById('stat-since').textContent = fmtDate(u.createdAt);
}

function loadStats(uid) {
  Promise.all([
    apiFetch(`/shipments/user/${uid}`).catch(() => []),
    apiFetch(`/warehouse-storages/user/${uid}`).catch(() => []),
    apiFetch(`/payments/user/${uid}`).catch(() => [])
  ]).then(([shipments, storages, payments]) => {
    document.getElementById('stat-shipments').textContent = shipments.length;
    document.getElementById('stat-storages').textContent = storages.length;
    document.getElementById('stat-payments').textContent = payments.length;
  });
}

window.openEditModal = function() {
  if (!currentUser) return;
  document.getElementById('edit-name').value = currentUser.name || '';
  document.getElementById('edit-email').value = currentUser.email || '';
  document.getElementById('edit-phone').value = currentUser.phone || '';
  document.getElementById('edit-address').value = currentUser.address || '';
  openModal('modal-edit-profile');
};

document.addEventListener('DOMContentLoaded', function() {
  const uid = sessionStorage.getItem('userId');
  if (!uid) return;

  apiFetch(`/users/${uid}`)
    .then(u => { populateProfile(u); loadStats(uid); })
    .catch(() => {});

  document.getElementById('edit-profile-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const fd = new FormData(this);
    const data = {
      name: fd.get('name'),
      email: fd.get('email'),
      phone: fd.get('phone'),
      address: fd.get('address'),
      userType: currentUser?.userType,
      password: currentUser?.password
    };
    apiFetch(`/users/${uid}`, { method: 'PUT', body: JSON.stringify(data) })
      .then(u => {
        populateProfile(u);
        sessionStorage.setItem('userName', u.name);
        // update sidebar
        const nameEl = document.getElementById('sidebar-name');
        const avatarEl = document.getElementById('sidebar-avatar');
        if (nameEl) nameEl.textContent = u.name;
        if (avatarEl) avatarEl.textContent = u.name.charAt(0).toUpperCase();
        closeModal('modal-edit-profile');
        showToast('Profile updated');
      })
      .catch(err => showToast('Update failed: ' + err.message, 'error'));
  });
});
