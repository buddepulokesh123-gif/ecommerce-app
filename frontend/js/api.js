/* ===========================================================
   CARTLY — API Client
   Centralizes all calls to the Spring Boot backend.
   =========================================================== */

const API_BASE = 'http://localhost:8080/api';

const Storage = {
  getToken: () => localStorage.getItem('cartly_token'),
  setToken: (t) => localStorage.setItem('cartly_token', t),
  clearToken: () => localStorage.removeItem('cartly_token'),

  getUser: () => {
    const raw = localStorage.getItem('cartly_user');
    return raw ? JSON.parse(raw) : null;
  },
  setUser: (u) => localStorage.setItem('cartly_user', JSON.stringify(u)),
  clearUser: () => localStorage.removeItem('cartly_user'),

  isLoggedIn: () => !!Storage.getToken(),
  isAdmin: () => {
    const u = Storage.getUser();
    return u && u.role === 'ADMIN';
  },

  logout: () => {
    Storage.clearToken();
    Storage.clearUser();
  }
};

async function apiRequest(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const token = Storage.getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers
    });
  } catch (networkErr) {
    throw new ApiError(
      'Cannot reach the server. Make sure the Spring Boot backend is running on http://localhost:8080',
      0
    );
  }

  let body = null;
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    body = await response.json();
  }

  if (!response.ok) {
    const message = body?.message || `Request failed with status ${response.status}`;
    if (response.status === 401) {
      Storage.logout();
    }
    throw new ApiError(message, response.status);
  }

  return body;
}

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

const Api = {
  // ---------- Auth ----------
  register: (data) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(data) }),

  // ---------- Categories ----------
  getCategories: () => apiRequest('/categories'),
  createCategory: (data) => apiRequest('/categories', { method: 'POST', body: JSON.stringify(data) }),
  updateCategory: (id, data) => apiRequest(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCategory: (id) => apiRequest(`/categories/${id}`, { method: 'DELETE' }),

  // ---------- Products ----------
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/products${query ? '?' + query : ''}`);
  },
  getProductById: (id) => apiRequest(`/products/${id}`),
  getAdminProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/products/admin/all${query ? '?' + query : ''}`);
  },
  createProduct: (data) => apiRequest('/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) => apiRequest(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id) => apiRequest(`/products/${id}`, { method: 'DELETE' }),

  // ---------- Cart ----------
  getCart: () => apiRequest('/cart'),
  addToCart: (productId, quantity) => apiRequest('/cart/items', { method: 'POST', body: JSON.stringify({ productId, quantity }) }),
  updateCartItem: (itemId, quantity) => apiRequest(`/cart/items/${itemId}?quantity=${quantity}`, { method: 'PUT' }),
  removeCartItem: (itemId) => apiRequest(`/cart/items/${itemId}`, { method: 'DELETE' }),
  clearCart: () => apiRequest('/cart', { method: 'DELETE' }),

  // ---------- Orders ----------
  placeOrder: (data) => apiRequest('/orders', { method: 'POST', body: JSON.stringify(data) }),
  getMyOrders: () => apiRequest('/orders/my'),
  getOrderById: (id) => apiRequest(`/orders/${id}`),
  cancelOrder: (id) => apiRequest(`/orders/${id}/cancel`, { method: 'PUT' }),
  getAllOrders: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/orders/all${query ? '?' + query : ''}`);
  },
  updateOrderStatus: (id, status) => apiRequest(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),

  // ---------- Users / Admin ----------
  getCurrentUser: () => apiRequest('/users/me'),
  updateProfile: (data) => apiRequest('/users/me', { method: 'PUT', body: JSON.stringify(data) }),
  getDashboardStats: () => apiRequest('/admin/dashboard'),
  getAllUsers: () => apiRequest('/admin/users'),
  toggleUserStatus: (id) => apiRequest(`/admin/users/${id}/toggle-status`, { method: 'PUT' }),

  // ---------- Upload ----------
  uploadProductImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const token = Storage.getToken();
    const response = await fetch(`${API_BASE}/upload/product-image`, {
      method: 'POST',
      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
      body: formData
    });
    const body = await response.json();
    if (!response.ok) throw new ApiError(body?.message || 'Upload failed', response.status);
    return body;
  }
};
