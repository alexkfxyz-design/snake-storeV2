// src/utils/helpers.js

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function formatPrice(value) {
  return parseFloat(value || 0).toFixed(2);
}

function getProductUrl(productId) {
  return `${window.location.origin}${window.location.pathname}?product=${productId}`;
}

function getStockStatus(stock) {
  if (stock === 0) return 'out';
  if (stock <= 5)  return 'low';
  return 'ok';
}

function getStockBadgeClass(stock) {
  const s = getStockStatus(stock);
  return s === 'out' ? 'badge badge-danger' : s === 'low' ? 'badge badge-warning' : 'badge badge-success';
}

function getStockLabel(stock) {
  const s = getStockStatus(stock);
  return s === 'out' ? 'Sin stock' : s === 'low' ? `Últimas ${stock} uds.` : `${stock} en stock`;
}

// Admin credentials (hardcoded — single admin)
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'snake2024';

function checkAdminLogin(user, pass) {
  return user === ADMIN_USER && pass === ADMIN_PASS;
}

function isAdminLoggedIn() {
  return sessionStorage.getItem('snake_admin') === 'true';
}

function setAdminSession() {
  sessionStorage.setItem('snake_admin', 'true');
}

function clearAdminSession() {
  sessionStorage.removeItem('snake_admin');
}
