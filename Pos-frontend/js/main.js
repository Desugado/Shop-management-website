// API Base URL
const API_BASE = 'http://localhost:5000/api';

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const submitBtn = e.target.querySelector('button[type="submit"]');

    submitBtn.disabled = true;
    submitBtn.textContent = 'Đang đăng nhập...';

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = 'dashboard.html';
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (err) {
      console.error('Network error:', err);
      alert('Không thể kết nối đến server. Vui lòng kiểm tra backend đã chạy chưa.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Đăng nhập →';
    }
  });
}

function checkAuth() {
  const token = localStorage.getItem('token');
  const currentPath = window.location.pathname;
  const isIndexPage = currentPath.endsWith('index.html') || currentPath === '/' || currentPath === '';

  if (!token && !isIndexPage) {
    window.location.href = 'index.html';
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

async function loadDashboardStats() {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
    const response = await fetch(`${API_BASE}/dashboard/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw new Error('Failed to load dashboard stats');
    }

    const data = await response.json();
    const revenueEl = document.getElementById('totalRevenue');
    const ordersEl = document.getElementById('totalOrders');
    const lowStockEl = document.getElementById('lowStock');

    if (revenueEl) revenueEl.textContent = data.totalRevenue.toLocaleString() + ' đ';
    if (ordersEl) ordersEl.textContent = data.totalOrders;
    if (lowStockEl) lowStockEl.textContent = data.lowStockProducts;
  } catch (err) {
    console.error(err);
  }
}

async function loadProducts() {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
    const response = await fetch(`${API_BASE}/products`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw new Error('Failed to load products');
    }

    const products = await response.json();
    const productList = document.getElementById('productList');
    if (productList) {
      productList.innerHTML = products
        .map(
          (p) => `
          <div class="product-item" style="padding: 10px; border: 1px solid #ddd; margin: 5px; border-radius: 5px;">
            <h3>${p.name}</h3>
            <p>Giá: ${p.price.toLocaleString()} đ</p>
            <p>Tồn kho: ${p.stock}</p>
          </div>`
        )
        .join('');
    }
  } catch (err) {
    console.error(err);
  }
}

function loadSampleDashboardStats() {
  const revenueEl = document.getElementById('totalRevenue');
  const ordersEl = document.getElementById('totalOrders');
  const lowStockEl = document.getElementById('lowStock');

  if (revenueEl) revenueEl.textContent = '4,250,000 đ';
  if (ordersEl) ordersEl.textContent = '84';
  if (lowStockEl) lowStockEl.textContent = '3';
}

function loadSampleProducts() {
  const productList = document.getElementById('productList');
  if (productList) {
    const sampleProducts = [
      { name: 'Coca Cola 330ml', price: 10000, stock: 50 },
      { name: 'Bánh mì sandwich', price: 25000, stock: 20 },
      { name: 'Kẹo cao su', price: 5000, stock: 100 },
    ];
    productList.innerHTML = sampleProducts
      .map(
        (p) => `
        <div class="product-item" style="padding: 10px; border: 1px solid #ddd; margin: 5px; border-radius: 5px;">
          <h3>${p.name}</h3>
          <p>Giá: ${p.price.toLocaleString()} đ</p>
          <p>Tồn kho: ${p.stock}</p>
        </div>`
      )
      .join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  if (window.location.pathname.includes('dashboard.html')) {
    loadDashboardStats();
  }
  if (window.location.pathname.includes('products.html')) {
    loadProducts();
  }
});