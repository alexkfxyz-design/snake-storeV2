// src/pages/ProductPublic.jsx

function ProductPublic({ productId, onBack }) {
  const [product,  setProduct]  = React.useState(null);
  const [category, setCategory] = React.useState(null);
  const [loading,  setLoading]  = React.useState(true);

  React.useEffect(() => {
    let unsub1, unsub2;
    (async () => {
      unsub1 = await subscribeProducts(data => {
        const found = data.find(p => p.id === productId);
        setProduct(found || null);
        setLoading(false);
      });
      unsub2 = await subscribeCategories(data => {
        setCategory(prev => {
          if (prev) return data.find(c => c.id === prev.id) || prev;
          return null;
        });
      });
    })();
    return () => { unsub1?.(); unsub2?.(); };
  }, [productId]);

  // Once product loads, find its category
  React.useEffect(() => {
    if (!product) return;
    (async () => {
      const unsub = await subscribeCategories(data => {
        setCategory(data.find(c => c.id === product.categoryId) || null);
      });
    })();
  }, [product?.categoryId]);

  if (loading) return <Loading text="Cargando producto..." />;

  if (!product) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--accent)', marginBottom: 8, letterSpacing: '0.08em' }}>PRODUCTO NO ENCONTRADO</h1>
        <p style={{ color: 'var(--muted)', marginBottom: 24 }}>El código escaneado no corresponde a ningún producto.</p>
        <Btn onClick={onBack}>← Ver catálogo</Btn>
      </div>
    );
  }

  const stockStatus = getStockStatus(product.stock);
  const stockColors = {
    ok:  { bg: 'var(--success-bg)',  border: 'var(--success-border)',  color: 'var(--success)' },
    low: { bg: 'var(--warning-bg)',  border: 'var(--warning-border)',  color: 'var(--warning)' },
    out: { bg: 'var(--danger-bg)',   border: 'var(--danger-border)',   color: 'var(--danger)'  },
  };
  const sc = stockColors[stockStatus];

  return (
    <div className="pub-page">
      <div className="pub-inner">
        {product.image && (
          <div className="pub-img">
            <img src={product.image} alt={product.name} />
          </div>
        )}
        <div className="pub-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            {category ? <span style={{ fontSize: 14, color: 'var(--accent)' }}>{category.icon} {category.name}</span> : <span />}
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 13, letterSpacing: '0.15em', color: 'var(--muted)' }}>SNAKE STORE</span>
          </div>
          <h1 className="pub-name">{product.name.toUpperCase()}</h1>
          <p className="pub-desc">{product.description || 'Sin descripción disponible.'}</p>
          <div className="pub-price">S/ {formatPrice(product.price)}</div>
          <div className="stock-pill" style={{ background: sc.bg, border: `1px solid ${sc.border}`, color: sc.color }}>
            {stockStatus === 'out' ? '⚠ Sin stock' : stockStatus === 'low' ? `⚡ Últimas ${product.stock} unidades` : `✓ ${product.stock} unidades disponibles`}
          </div>
          <Btn variant="ghost" onClick={onBack}>← Ver catálogo</Btn>
        </div>
      </div>
    </div>
  );
}
