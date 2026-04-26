// ===== SHARED UTILITIES =====

function apiFetch(url, options = {}) {
  return fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  }).then(res => {
    if (!res.ok) return res.text().then(t => { throw new Error(t || res.statusText); });
    const ct = res.headers.get('content-type');
    return ct && ct.includes('application/json') ? res.json() : null;
  });
}

function showToast(msg, type = 'success') {
  let t = document.getElementById('_toast');
  if (!t) {
    t = document.createElement('div');
    t.id = '_toast';
    t.style.cssText = 'position:fixed;bottom:24px;right:24px;padding:12px 20px;border-radius:10px;font-size:14px;font-weight:600;color:#fff;z-index:9999;transition:opacity 0.3s;';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.background = type === 'success' ? '#10b981' : '#ef4444';
  t.style.opacity = '1';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.style.opacity = '0', 3000);
}

function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }

document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('open');
});

function statusBadge(status) {
  const map = {
    pending: 'status-pending', assigned: 'status-assigned',
    in_transit: 'status-in_transit', delivered: 'status-delivered',
    cancelled: 'status-cancelled', available: 'status-available',
    maintenance: 'status-maintenance', stored: 'status-stored',
    completed: 'status-completed', in_progress: 'status-in_transit',
    retrieved: 'status-delivered', retrieval_requested: 'status-assigned',
    transport_requested: 'status-pending', approved: 'status-assigned'
  };
  const cls = map[(status || '').toLowerCase()] || 'status-pending';
  const label = (status || '').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return `<span class="status-badge ${cls}">${label}</span>`;
}

function fmtDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function toggleSidebar() { document.querySelector('.sidebar')?.classList.toggle('open'); }

function initStarRating(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const stars = container.querySelectorAll('.star');
  stars.forEach((star, i) => {
    star.addEventListener('click', () => {
      container.dataset.rating = i + 1;
      stars.forEach((s, j) => s.classList.toggle('filled', j <= i));
    });
    star.addEventListener('mouseover', () => stars.forEach((s, j) => s.classList.toggle('filled', j <= i)));
  });
  container.addEventListener('mouseleave', () => {
    const sel = parseInt(container.dataset.rating || 0);
    stars.forEach((s, j) => s.classList.toggle('filled', j < sel));
  });
}

// ===== SIDEBAR USER INFO =====
document.addEventListener('DOMContentLoaded', function() {
  const name = sessionStorage.getItem('userName');
  const nameEl = document.getElementById('sidebar-name');
  const avatarEl = document.getElementById('sidebar-avatar');
  if (nameEl && name) {
    nameEl.textContent = name;
    if (avatarEl) avatarEl.textContent = name.charAt(0).toUpperCase();
  }
});
