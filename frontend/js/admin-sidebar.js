/* ===========================================================
   CARTLY — Admin sidebar navigation
   =========================================================== */

function renderAdminSidebar(active) {
  const sidebar = document.getElementById('dash-sidebar');
  if (!sidebar) return;

  const items = [
    { id: 'dashboard', href: 'admin-dashboard.html', label: 'Dashboard', icon: Icons.grid },
    { id: 'products', href: 'admin-products.html', label: 'Products', icon: Icons.box },
    { id: 'orders', href: 'admin-orders.html', label: 'Orders', icon: Icons.package },
    { id: 'categories', href: 'admin-categories.html', label: 'Categories', icon: Icons.tag },
    { id: 'users', href: 'admin-users.html', label: 'Users', icon: Icons.users },
  ];

  sidebar.innerHTML = `
    <div class="dash-sidebar-label">Manage</div>
    ${items.map(item => `
      <a href="${item.href}" class="${active === item.id ? 'active' : ''}">
        <span style="width:18px;height:18px;display:inline-flex;">${item.icon}</span>
        ${item.label}
      </a>
    `).join('')}
    <div class="dash-sidebar-label">Storefront</div>
    <a href="index.html">
      <span style="width:18px;height:18px;display:inline-flex;">${Icons.eye}</span>
      View Store
    </a>
  `;
}
