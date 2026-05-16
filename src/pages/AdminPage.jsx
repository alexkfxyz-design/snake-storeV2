// src/pages/AdminPage.jsx

function AdminPage({ onLogout }) {
  const [products,   setProducts]   = React.useState([]);
  const [categories, setCategories] = React.useState([]);
  const [loading,    setLoading]    = React.useState(true);
  const [view,       setView]       = React.useState('products');
  const [modal,      setModal]      = React.useState(null); // 'product' | 'category'
  const [detail,     setDetail]     = React.useState(null);
  const [editing,    setEditing]    = React.useState(null);
  const [search,     setSearch]     = React.useState('');
  const [filterCat,  setFilterCat]  = React.useState('all');

  // Real-time subscriptions
  React.useEffect(() => {
    let unsub1, unsub2;
    (async () => {
      unsub1 = await subscribeProducts(data  => { setProducts(data);   setLoading(false); });
      unsub2 = await subscribeCategories(data => setCategories(data));
    })();
    return () => { unsub1?.(); unsub2?.(); };
  }, []);

  const filtered = products.filter(p => {
    const matchCat    = filterCat === 'all' || p.categoryId === filterCat;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const stats = {
    total:    products.length,
    lowStock: products.filter(p => p.stock <= 5 && p.stock > 0).length,
    outStock: products.filter(p => p.stock === 0).length,
  };

  if (loading) return <Loading text="Conectando con Firebase..." />;

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <h1 className="header-logo">SNAKE</h1>
          <span className="header-tag">Admin Panel</span>
        </div>
        <nav className="header-nav">
          {[['products','Productos'],['categories','Categorías']].map(([v, label]) => (
            <button key={v} className={`nav-btn ${view === v ? 'active' : ''}`} onClick={() => setView(v)}>{label}</button>
          ))}
          <div style={{ width: 1, height: 24, background: 'var(--border)', margin: '0 8px' }} />
          <a href="?view=catalog" style={{ fontSize: 13, color: 'var(--muted)', padding: '6px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', textDecoration: 'none', transition: 'all 0.15s' }}
            onMouseEnter={e => e.target.style.color = 'var(--white)'}
            onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
            Ver catálogo ↗
          </a>
          <Btn variant="ghost" size="sm" onClick={() => { clearAdminSession(); onLogout(); }}>Salir</Btn>
        </nav>
      </header>

      <main className="main">
        {/* Stats */}
        <div className="stats-grid">
          {[
            { label: 'Productos totales', value: stats.total,    color: 'var(--accent)'   },
            { label: 'Stock bajo',        value: stats.lowStock, color: 'var(--warning)'  },
            { label: 'Sin stock',         value: stats.outStock, color: 'var(--danger)'   },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <p className="stat-label">{s.label}</p>
              <p className="stat-value" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Products view */}
        {view === 'products' && (
          <>
            <div className="toolbar">
              <input className="input toolbar-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar producto..." />
              <select className="input" style={{ width: 'auto' }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                <option value="all">Todas las categorías</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
              </select>
              <Btn onClick={() => { setEditing(null); setModal('product'); }}>+ Nuevo producto</Btn>
            </div>
            {filtered.length === 0
              ? <div className="empty"><div className="empty-icon">📦</div><p className="empty-text">{products.length === 0 ? 'No hay productos. ¡Crea el primero!' : 'Sin resultados.'}</p></div>
              : <div className="products-grid">
                  {filtered.map(p => (
                    <AdminProductCard key={p.id} product={p} category={categories.find(c => c.id === p.categoryId)} onClick={() => setDetail(p)} />
                  ))}
                </div>
            }
          </>
        )}

        {/* Categories view */}
        {view === 'categories' && (
          <>
            <div className="section-header">
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '0.08em', color: 'var(--muted)' }}>{categories.length} CATEGORÍA{categories.length !== 1 ? 'S' : ''}</h2>
              <Btn onClick={() => { setEditing(null); setModal('category'); }}>+ Nueva categoría</Btn>
            </div>
            {categories.length === 0
              ? <div className="empty"><div className="empty-icon">🗂</div><p className="empty-text">No hay categorías. Crea una para organizar tus productos.</p></div>
              : <div className="categories-grid">
                  {categories.map(cat => {
                    const count = products.filter(p => p.categoryId === cat.id).length;
                    return (
                      <div key={cat.id} className="cat-card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{ fontSize: 34 }}>{cat.icon}</span>
                          <div>
                            <h3 style={{ fontWeight: 500, fontSize: 16, marginBottom: 2 }}>{cat.name}</h3>
                            <p style={{ fontSize: 12, color: 'var(--muted)' }}>{count} producto{count !== 1 ? 's' : ''}</p>
                          </div>
                        </div>
                        {cat.description && <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>{cat.description}</p>}
                        <div style={{ display: 'flex', gap: 8 }}>
                          <Btn variant="ghost" size="sm" style={{ flex: 1 }} onClick={() => { setEditing(cat); setModal('category'); }}>Editar</Btn>
                          <Btn variant="danger" size="sm" style={{ flex: 1 }} onClick={async () => { if (window.confirm('¿Eliminar categoría?')) await deleteCategory(cat.id); }}>Eliminar</Btn>
                        </div>
                      </div>
                    );
                  })}
                </div>
            }
          </>
        )}
      </main>

      {/* Modals */}
      {modal === 'category' && <CategoryForm onClose={() => setModal(null)} editing={editing} />}
      {modal === 'product'  && <ProductForm categories={categories} onClose={() => setModal(null)} editing={editing} />}
      {detail && (
        <ProductDetail
          product={detail}
          category={categories.find(c => c.id === detail.categoryId)}
          onClose={() => setDetail(null)}
          onEdit={p => { setDetail(null); setEditing(p); setModal('product'); }}
        />
      )}
    </div>
  );
}
