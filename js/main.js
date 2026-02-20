/* ══════════════════════════════════════════
   CloudLearn – Main JS (shared logic)
   ══════════════════════════════════════════ */

// ─── Theme (Dark Mode) ──────────────────────
const themeToggleBtns = document.querySelectorAll('.theme-toggle, .theme-toggle-btn');
const saved = localStorage.getItem('cl-theme') || 'light';
document.documentElement.setAttribute('data-theme', saved);
updateThemeIcons(saved);

function updateThemeIcons(theme) {
  document.querySelectorAll('.theme-toggle, .theme-toggle-btn').forEach(btn => {
    const sun  = btn.querySelector('.icon-sun');
    const moon = btn.querySelector('.icon-moon');
    if (sun)  sun.style.display  = theme === 'dark' ? 'block' : 'none';
    if (moon) moon.style.display = theme === 'dark' ? 'none'  : 'block';
  });
}

document.addEventListener('click', e => {
  const btn = e.target.closest('.theme-toggle, .theme-toggle-btn');
  if (!btn) return;
  const curr = document.documentElement.getAttribute('data-theme');
  const next = curr === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('cl-theme', next);
  updateThemeIcons(next);
});

// ─── Sidebar Toggle (Mobile) ────────────────
const sidebar = document.querySelector('.sidebar');
const sidebarOverlay = document.querySelector('.sidebar-overlay');
const menuBtn = document.querySelector('.topbar-menu-btn');

if (menuBtn) {
  menuBtn.addEventListener('click', toggleSidebar);
}
if (sidebarOverlay) {
  sidebarOverlay.addEventListener('click', closeSidebar);
}

function toggleSidebar() {
  sidebar?.classList.toggle('open');
  sidebarOverlay?.classList.toggle('open');
}
function closeSidebar() {
  sidebar?.classList.remove('open');
  sidebarOverlay?.classList.remove('open');
}

// ─── Active Nav Item ─────────────────────────
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
    closeSidebar();
  });
});

// ─── Notification Dropdown ───────────────────
const notifBtn  = document.querySelector('.notif-btn');
const notifDrop = document.querySelector('.notif-dropdown');

if (notifBtn && notifDrop) {
  notifBtn.addEventListener('click', e => {
    e.stopPropagation();
    notifDrop.classList.toggle('open');
  });
  document.addEventListener('click', e => {
    if (!notifDrop.contains(e.target) && e.target !== notifBtn) {
      notifDrop.classList.remove('open');
    }
  });
}

// ─── Modal System ────────────────────────────
function openModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}
function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}
// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});
// Close buttons
document.querySelectorAll('.modal-close, [data-modal-close]').forEach(btn => {
  btn.addEventListener('click', () => {
    const overlay = btn.closest('.modal-overlay');
    if (overlay) closeModal(overlay.id);
  });
});
// Open buttons
document.querySelectorAll('[data-modal-open]').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.modalOpen));
});

// ─── Toast Notifications ─────────────────────
function showToast(message, type = 'info', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span style="font-size:1.1rem">${icons[type]||'ℹ'}</span><span class="toast-msg">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ─── Skeleton Loading ────────────────────────
function showSkeletons(container, count = 3, type = 'card') {
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = type === 'card'
      ? `<div class="skeleton skeleton-card mb-12"></div>
         <div class="skeleton skeleton-title"></div>
         <div class="skeleton skeleton-text"></div>
         <div class="skeleton skeleton-text" style="width:70%"></div>`
      : `<div class="skeleton skeleton-text"></div>
         <div class="skeleton skeleton-text" style="width:80%"></div>`;
    container.appendChild(el);
  }
}

// ─── Tab System ──────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const group = this.closest('.tabs').dataset.group;
    document.querySelectorAll(`.tab-btn[data-group="${group}"], .tabs[data-group="${group}"] .tab-btn`).forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const target = this.dataset.tab;
    document.querySelectorAll(`.tab-panel[data-group="${group}"]`).forEach(p => {
      p.style.display = p.dataset.panel === target ? 'block' : 'none';
    });
  });
});

// ─── Animate Numbers ─────────────────────────
function animateNumber(el, target, duration = 1200) {
  const start = 0;
  const step = target / (duration / 16);
  let current = start;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}
document.querySelectorAll('[data-count]').forEach(el => {
  animateNumber(el, parseInt(el.dataset.count));
});

// ─── Export Helpers ───────────────────────────
window.CL = { openModal, closeModal, showToast, showSkeletons, animateNumber };
