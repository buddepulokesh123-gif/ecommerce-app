/* ===========================================================
   CARTLY — Shared UI utilities
   =========================================================== */

const Icons = {
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>`,
  cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>`,
  box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  rupee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41 11 23l-9-9 9.59-9.59A2 2 0 0 1 13 4h7v7a2 2 0 0 1-.59 1.41Z"/><circle cx="16" cy="8" r="1.5"/></svg>`,
  package: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  emptyBox: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>`,
};

function formatPrice(value) {
  const num = typeof value === 'number' ? value : parseFloat(value);
  return num.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function formatDate(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDateTime(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) +
    ' · ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message, type = 'default') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? Icons.check : (type === 'error' ? '' : '');
  toast.innerHTML = `${icon ? `<span style="width:16px;height:16px;flex-shrink:0">${icon}</span>` : ''}<span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity .25s ease';
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  return parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].slice(0, 2).toUpperCase();
}

let cartCountCache = 0;

async function refreshCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  if (!Storage.isLoggedIn()) {
    badge.classList.add('hide');
    return;
  }
  try {
    const res = await Api.getCart();
    cartCountCache = res.data.totalItems || 0;
    if (cartCountCache > 0) {
      badge.textContent = cartCountCache > 99 ? '99+' : cartCountCache;
      badge.classList.remove('hide');
    } else {
      badge.classList.add('hide');
    }
  } catch (e) {
    // silently ignore - badge just won't update
  }
}

function renderHeader(activePage = '') {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;

  const user = Storage.getUser();
  const loggedIn = Storage.isLoggedIn();
  const isAdmin = Storage.isAdmin();

  headerEl.innerHTML = `
    <div class="container header-inner">
      <a href="index.html" class="logo">Cart<span>ly</span></a>
      <nav class="nav-links">
        <a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a>
        <a href="shop.html" class="${activePage === 'shop' ? 'active' : ''}">Shop</a>
        ${loggedIn ? `<a href="orders.html" class="${activePage === 'orders' ? 'active' : ''}">My Orders</a>` : ''}
        ${isAdmin ? `<a href="admin-dashboard.html" class="${activePage === 'admin' ? 'active' : ''}">Admin</a>` : ''}
      </nav>
      <div class="header-search">
        ${Icons.search}
        <input type="text" id="header-search-input" placeholder="Search for products, brands and more">
      </div>
      <div class="header-actions">
        ${loggedIn ? `
          <a href="cart.html" class="icon-btn" aria-label="Cart">
            ${Icons.cart}
            <span id="cart-badge" class="cart-badge hide">0</span>
          </a>
          <div class="user-menu-wrap">
            <button class="user-chip" id="user-menu-trigger">
              <span class="user-avatar">${getInitials(user?.fullName)}</span>
              <span class="user-name">${escapeHtml((user?.fullName || '').split(' ')[0])}</span>
            </button>
            <div class="dropdown-menu" id="user-dropdown">
              <a href="orders.html">${Icons.package} My Orders</a>
              <a href="profile.html">${Icons.settings} Profile Settings</a>
              ${isAdmin ? `<div class="dropdown-divider"></div><a href="admin-dashboard.html">${Icons.grid} Admin Dashboard</a>` : ''}
              <div class="dropdown-divider"></div>
              <button id="logout-btn">${Icons.logout} Log Out</button>
            </div>
          </div>
        ` : `
          <a href="login.html" class="btn btn-ghost btn-sm">Log In</a>
          <a href="register.html" class="btn btn-accent btn-sm">Sign Up</a>
        `}
      </div>
    </div>
  `;

  // wire up interactions
  const searchInput = document.getElementById('header-search-input');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim()) {
        window.location.href = `shop.html?keyword=${encodeURIComponent(searchInput.value.trim())}`;
      }
    });
  }

  const menuTrigger = document.getElementById('user-menu-trigger');
  const dropdown = document.getElementById('user-dropdown');
  if (menuTrigger && dropdown) {
    menuTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'));
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      Storage.logout();
      showToast('You have been logged out');
      setTimeout(() => window.location.href = 'index.html', 600);
    });
  }

  if (loggedIn) refreshCartBadge();
}

function renderFooter() {
  const footerEl = document.getElementById('site-footer');
  if (!footerEl) return;
  footerEl.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-logo">Cart<span>ly</span></div>
          <p>A small, honest online store built to demonstrate a complete shopping experience — from browsing to checkout to order tracking.</p>
        </div>
        <div class="footer-col">
          <h4>Shop</h4>
          <a href="shop.html">All Products</a>
          <a href="shop.html?categoryId=1">Electronics</a>
          <a href="shop.html?categoryId=2">Fashion</a>
        </div>
        <div class="footer-col">
          <h4>Account</h4>
          <a href="orders.html">My Orders</a>
          <a href="cart.html">My Cart</a>
          <a href="profile.html">Profile Settings</a>
        </div>
        <div class="footer-col">
          <h4>Project</h4>
          <a href="#">Java + Spring Boot</a>
          <a href="#">MySQL Database</a>
          <a href="#">REST API</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Cartly. A full-stack demo project.</span>
        <span>Built with Spring Boot &amp; MySQL</span>
      </div>
    </div>
  `;
}

function requireAuth() {
  if (!Storage.isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function requireAdmin() {
  if (!Storage.isLoggedIn() || !Storage.isAdmin()) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

function redirectIfLoggedIn() {
  if (Storage.isLoggedIn()) {
    window.location.href = Storage.isAdmin() ? 'admin-dashboard.html' : 'index.html';
    return true;
  }
  return false;
}

function statusBadgeClass(status) {
  const map = {
    PENDING: 'badge-pending',
    CONFIRMED: 'badge-confirmed',
    SHIPPED: 'badge-shipped',
    DELIVERED: 'badge-delivered',
    CANCELLED: 'badge-cancelled'
  };
  return map[status] || 'badge-pending';
}

function placeholderImage(seed) {
  return `https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&sig=${seed}`;
}
