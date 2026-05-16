// src/App.jsx
// Main router — decides which page to render based on URL params

function App() {
  const params    = new URLSearchParams(window.location.search);
  const viewParam = params.get('view');      // 'admin' | 'catalog'
  const productId = params.get('product');   // product QR scan

  const [page,      setPage]      = React.useState(() => {
    if (productId)          return 'product';
    if (viewParam === 'admin')   return isAdminLoggedIn() ? 'admin' : 'login';
    return 'catalog'; // default: catalog for clients
  });

  function navigate(to) {
    setPage(to);
    const url = new URL(window.location.href);
    url.searchParams.delete('view');
    url.searchParams.delete('product');
    if (to === 'admin')   url.searchParams.set('view', 'admin');
    if (to === 'catalog') url.searchParams.set('view', 'catalog');
    window.history.replaceState({}, '', url.toString());
  }

  if (page === 'product') {
    return <ProductPublic productId={productId} onBack={() => navigate('catalog')} />;
  }

  if (page === 'login') {
    return <LoginPage onLogin={() => navigate('admin')} />;
  }

  if (page === 'admin') {
    return <AdminPage onLogout={() => navigate('login')} />;
  }

  // Default — catalog
  return <CatalogPage />;
}

// Wait for Firebase then mount
window.addEventListener('firebase-ready', () => {
  ReactDOM.createRoot(document.getElementById('root')).render(<App />);
}, { once: true });

// Fallback if Firebase loads before this script
if (window.__db) {
  ReactDOM.createRoot(document.getElementById('root')).render(<App />);
}
