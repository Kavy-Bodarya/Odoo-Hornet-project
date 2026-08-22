/**
 * utils.js — Hornet Shared Utilities
 * Load this on every page after supabase.js
 * Provides: showToast, requireAuth, setupLogout, setActiveNav, setupMobileNav, renderSkeleton
 */

/* ── Toast Notifications ───────────────────────────────────────────────────── */
function showToast(message, type = 'success') {
  const configs = {
    success: { bg: '#e6ffec', border: '#006740', color: '#002111', icon: 'check_circle' },
    error:   { bg: '#ffdad6', border: '#ba1a1a', color: '#93000a', icon: 'error' },
    info:    { bg: '#cfe5ff', border: '#005e97', color: '#001d34', icon: 'info' },
    warning: { bg: '#fff8e1', border: '#e8a33d', color: '#5c3e00', icon: 'warning' },
  };
  const c = configs[type] || configs.info;
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = 'position:fixed;top:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:12px;pointer-events:none;width:320px;';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.style.cssText = `display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:${c.bg};border:1.5px solid ${c.border};color:${c.color};box-shadow:0 4px 20px rgba(0,0,0,.12);font-size:.875rem;font-weight:500;pointer-events:auto;animation:slideInRight .3s cubic-bezier(.16,1,.3,1) forwards;font-family:Inter,sans-serif;`;
  toast.innerHTML = `<span class="material-symbols-outlined" style="font-size:20px;font-variation-settings:'FILL' 1;color:${c.border};flex-shrink:0">${c.icon}</span><span style="flex:1">${message}</span><button type="button" onclick="this.parentElement.remove()" style="opacity:.5;cursor:pointer;background:none;border:none;color:inherit;font-size:18px;line-height:1;padding:0">&times;</button>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideOutRight .25s ease forwards';
    setTimeout(() => toast.remove(), 280);
  }, 4000);
}

/* ── Auth Guard ────────────────────────────────────────────────────────────── */
async function requireAuth() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (!session) { window.location.href = 'index.html'; return null; }
  return session;
}

/* ── Logout Setup ──────────────────────────────────────────────────────────── */
function setupLogout() {
  document.getElementById('logout-sidebar-btn')?.addEventListener('click', async (e) => {
    e.preventDefault();
    await supabaseClient.auth.signOut();
    window.location.href = 'index.html';
  });
  document.getElementById('logout-mobile-btn')?.addEventListener('click', async (e) => {
    e.preventDefault();
    await supabaseClient.auth.signOut();
    window.location.href = 'index.html';
  });
}

/* ── Active Nav State ──────────────────────────────────────────────────────── */
function setActiveNav(page) {
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.classList.remove('bg-[#0077be]', 'text-white', 'shadow-sm', 'font-semibold');
    el.classList.add('text-[#404751]', 'hover:bg-[#e6e8e9]', 'font-medium');
    if (el.getAttribute('data-nav') === page) {
      el.classList.add('bg-[#0077be]', 'text-white', 'shadow-sm', 'font-semibold');
      el.classList.remove('text-[#404751]', 'hover:bg-[#e6e8e9]', 'font-medium');
    }
  });
}

/* ── User Avatar (initial) ─────────────────────────────────────────────────── */
function setUserAvatar(session) {
  const email = session?.user?.email || '';
  const name = session?.user?.user_metadata?.full_name || email;
  const initial = name.charAt(0).toUpperCase();
  document.querySelectorAll('[data-user-avatar]').forEach(el => { el.textContent = initial; });
  document.querySelectorAll('[data-user-name]').forEach(el => { el.textContent = name.split('@')[0]; });
  document.querySelectorAll('[data-user-email]').forEach(el => { el.textContent = email; });
}

/* ── Mobile Drawer ─────────────────────────────────────────────────────────── */
function setupMobileNav() {
  const toggle   = document.getElementById('mobile-menu-toggle');
  const overlay  = document.getElementById('mobile-overlay');
  const drawer   = document.getElementById('mobile-drawer');
  if (!toggle || !overlay || !drawer) return;
  const open  = () => { overlay.classList.remove('hidden'); drawer.style.transform = 'translateX(0)'; };
  const close = () => { overlay.classList.add('hidden');    drawer.style.transform = 'translateX(-100%)'; };
  toggle.addEventListener('click', open);
  overlay.addEventListener('click', close);
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

/* ── Skeleton Cards ────────────────────────────────────────────────────────── */
function renderSkeletonCards(container, count = 2) {
  if (!container) return;
  container.innerHTML = Array(count).fill(0).map(() => `
    <div class="bg-white rounded-xl overflow-hidden border border-[#eceeef] shadow-sm animate-pulse">
      <div class="h-48 bg-[#e6e8e9]"></div>
      <div class="p-5 space-y-3">
        <div class="h-5 bg-[#e6e8e9] rounded w-3/4"></div>
        <div class="h-4 bg-[#e6e8e9] rounded w-1/2"></div>
        <div class="h-4 bg-[#e6e8e9] rounded w-2/3"></div>
      </div>
    </div>
  `).join('');
}

/* ── Format Date ───────────────────────────────────────────────────────────── */
function formatDate(dateStr) {
  if (!dateStr) return 'TBD';
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/* ── Escape HTML ───────────────────────────────────────────────────────────── */
function escapeHTML(str) {
  if (!str) return '';
  return String(str).replace(/[&<>'"]/g, t => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[t]));
}

/* ── Trip Status ───────────────────────────────────────────────────────────── */
function tripStatus(startDate, endDate) {
  const now = new Date();
  const start = new Date(startDate + 'T00:00:00');
  const end   = new Date(endDate   + 'T00:00:00');
  if (now < start) return { label: 'UPCOMING',    cls: 'bg-[#cfe5ff] text-[#005e97]' };
  if (now > end)   return { label: 'COMPLETED',   cls: 'bg-[#e6e8e9] text-[#404751]' };
  return             { label: 'IN PROGRESS', cls: 'bg-[#e6ffec] text-[#006740]' };
}
