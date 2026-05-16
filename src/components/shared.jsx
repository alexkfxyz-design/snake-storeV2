// src/components/shared.jsx
// Reusable UI components

// ── Modal ──────────────────────────────────────
function Modal({ children, onClose }) {
  React.useEffect(() => {
    const fn = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [onClose]);
  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box" onClick={e => e.stopPropagation()}>{children}</div>
    </div>
  );
}

// ── Button ─────────────────────────────────────
function Btn({ children, onClick, variant = 'primary', size = '', type = 'button', style = {}, disabled = false }) {
  const cls = ['btn', `btn-${variant}`, size && `btn-${size}`].filter(Boolean).join(' ');
  return (
    <button type={type} className={cls} onClick={onClick} style={{ opacity: disabled ? 0.5 : 1, pointerEvents: disabled ? 'none' : 'auto', ...style }} disabled={disabled}>
      {children}
    </button>
  );
}

// ── Field wrapper ──────────────────────────────
function Field({ label, children }) {
  return (
    <div className="field">
      <label className="label">{label}</label>
      {children}
    </div>
  );
}

// ── QR Code ────────────────────────────────────
function QRCode({ value, size = 130 }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current || !value) return;
    ref.current.innerHTML = '';
    try {
      new window.QRCode(ref.current, { text: value, width: size, height: size, colorDark: '#0a0a0a', colorLight: '#e8ff3e', correctLevel: window.QRCode.CorrectLevel.H });
    } catch {}
  }, [value, size]);
  return <div ref={ref} style={{ display: 'inline-block' }} />;
}

// ── Loading spinner ────────────────────────────
function Loading({ text = 'Cargando...' }) {
  return (
    <div className="loading">
      <div className="spinner" />
      <p style={{ color: 'var(--muted)', fontSize: 14 }}>{text}</p>
    </div>
  );
}

// ── ProductCard (admin) ────────────────────────
function AdminProductCard({ product, category, onClick }) {
  const stockStatus = getStockStatus(product.stock);
  return (
    <article className="card card-clickable" onClick={onClick}>
      <div style={{ height: 180, background: '#1a1a1a', position: 'relative', overflow: 'hidden' }}>
        {product.image
          ? <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, opacity: 0.2 }}>{category?.icon || '📦'}</div>
        }
        {stockStatus !== 'ok' && (
          <div style={{ position: 'absolute', top: 8, right: 8, background: stockStatus === 'out' ? 'var(--danger)' : 'var(--warning)', color: '#000', fontSize: 10, fontWeight: 700, borderRadius: 20, padding: '3px 8px' }}>
            {stockStatus === 'out' ? 'AGOTADO' : 'POCAS UNIDADES'}
          </div>
        )}
      </div>
      <div className="card-body">
        {category && <span style={{ fontSize: 11, color: 'var(--accent)', marginBottom: 6, display: 'block' }}>{category.icon} {category.name}</span>}
        <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</h3>
        <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.5, minHeight: 36 }}>{product.description || '—'}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: '0.05em', color: 'var(--accent)' }}>S/ {formatPrice(product.price)}</span>
          <span className={getStockBadgeClass(product.stock)} style={{ fontSize: 11 }}>{getStockLabel(product.stock)}</span>
        </div>
      </div>
    </article>
  );
}

// ── CategoryForm ───────────────────────────────
const CAT_ICONS = ['👕','👗','👒','🧣','🧤','💍','👜','🕶️','🧢','🩴','🎒','✨','💫','🪡','🧵','🌂','💄','👠','🧴','🥻'];

function CategoryForm({ onClose, editing }) {
  const [name, setName] = React.useState(editing?.name || '');
  const [desc, setDesc] = React.useState(editing?.description || '');
  const [icon, setIcon] = React.useState(editing?.icon || '👕');
  const [saving, setSaving] = React.useState(false);

  async function handleSubmit() {
    if (!name.trim()) return;
    setSaving(true);
    const data = { name: name.trim(), description: desc.trim(), icon };
    if (editing) await updateCategory(editing.id, data);
    else await addCategory(data);
    setSaving(false);
    onClose();
  }

  return (
    <Modal onClose={onClose}>
      <h2 className="modal-title">{editing ? 'EDITAR CATEGORÍA' : 'NUEVA CATEGORÍA'}</h2>
      <Field label="Ícono">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {CAT_ICONS.map(ic => (
            <button key={ic} onClick={() => setIcon(ic)} style={{ width: 40, height: 40, fontSize: 20, borderRadius: 8, border: `2px solid ${ic === icon ? 'var(--accent)' : 'var(--border)'}`, background: ic === icon ? 'var(--accent-dim)' : 'var(--black)', cursor: 'pointer', transition: 'border-color 0.15s' }}>{ic}</button>
          ))}
        </div>
      </Field>
      <Field label="Nombre"><input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Ej: Accesorios" maxLength={40} /></Field>
      <Field label="Descripción (opcional)"><textarea className="input" value={desc} onChange={e => setDesc(e.target.value)} placeholder="Breve descripción..." maxLength={120} /></Field>
      <div className="form-actions">
        <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
        <Btn onClick={handleSubmit} disabled={saving}>{saving ? 'Guardando...' : editing ? 'Guardar cambios' : 'Crear categoría'}</Btn>
      </div>
    </Modal>
  );
}

// ── ProductForm ────────────────────────────────
function ProductForm({ categories, onClose, editing }) {
  const [name,  setName]  = React.useState(editing?.name || '');
  const [desc,  setDesc]  = React.useState(editing?.description || '');
  const [price, setPrice] = React.useState(editing?.price || '');
  const [stock, setStock] = React.useState(editing?.stock ?? '');
  const [catId, setCatId] = React.useState(editing?.categoryId || categories[0]?.id || '');
  const [image, setImage] = React.useState(editing?.image || null);
  const [saving, setSaving] = React.useState(false);
  const fileRef = React.useRef();

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setImage(ev.target.result);
    reader.readAsDataURL(file);
  }

  async function handleSubmit() {
    if (!name.trim() || !price) return;
    setSaving(true);
    const data = { name: name.trim(), description: desc.trim(), price: parseFloat(price), stock: parseInt(stock) || 0, categoryId: catId, image };
    if (editing) await updateProduct(editing.id, data);
    else await addProduct(data);
    setSaving(false);
    onClose();
  }

  return (
    <Modal onClose={onClose}>
      <h2 className="modal-title">{editing ? 'EDITAR PRODUCTO' : 'NUEVO PRODUCTO'}</h2>
      <Field label="Imagen del producto">
        <div className="img-upload" onClick={() => fileRef.current.click()}>
          {image ? <img src={image} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <div className="img-placeholder"><span>📷</span><p>Clic para subir imagen</p></div>}
        </div>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} style={{ display: 'none' }} />
      </Field>
      <Field label="Nombre del producto"><input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Ej: Arete dorado floral" maxLength={60} /></Field>
      <Field label="Descripción"><textarea className="input" value={desc} onChange={e => setDesc(e.target.value)} placeholder="Breve descripción..." maxLength={200} /></Field>
      <div className="form-row-2">
        <Field label="Precio (S/)"><input className="input" type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="0.00" /></Field>
        <Field label="Stock (unidades)"><input className="input" type="number" min="0" value={stock} onChange={e => setStock(e.target.value)} placeholder="0" /></Field>
      </div>
      <Field label="Categoría">
        <select className="input" value={catId} onChange={e => setCatId(e.target.value)}>
          {categories.length === 0 ? <option value="">Sin categorías</option> : categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
        </select>
      </Field>
      <div className="form-actions">
        <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
        <Btn onClick={handleSubmit} disabled={saving}>{saving ? 'Guardando...' : editing ? 'Guardar cambios' : 'Crear producto'}</Btn>
      </div>
    </Modal>
  );
}

// ── ProductDetail (admin modal) ────────────────
function ProductDetail({ product, category, onClose, onEdit }) {
  const qrUrl = getProductUrl(product.id);

  async function handleDelete() {
    if (!window.confirm(`¿Eliminar "${product.name}"?`)) return;
    await deleteProduct(product.id);
    onClose();
  }

  return (
    <Modal onClose={onClose}>
      {product.image && (
        <div style={{ margin: '-2rem -2rem 1.5rem', height: 220, overflow: 'hidden', borderRadius: '12px 12px 0 0' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {category && <span className="badge badge-accent">{category.icon} {category.name}</span>}
        <span className={getStockBadgeClass(product.stock)}>{getStockLabel(product.stock)}</span>
      </div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, letterSpacing: '0.08em', marginBottom: 8 }}>{product.name.toUpperCase()}</h2>
      <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.65, marginBottom: 16 }}>{product.description || 'Sin descripción.'}</p>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 38, letterSpacing: '0.05em', color: 'var(--accent)', marginBottom: 24 }}>S/ {formatPrice(product.price)}</div>
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, marginBottom: 20 }}>
        <p className="label" style={{ marginBottom: 12 }}>Código QR del producto</p>
        <div className="qr-wrap"><QRCode value={qrUrl} size={140} /></div>
        <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 8 }}>Escanea con la cámara para ver este producto</p>
      </div>
      <div className="form-actions">
        <Btn variant="danger" onClick={handleDelete}>Eliminar</Btn>
        <Btn variant="ghost" onClick={onClose}>Cerrar</Btn>
        <Btn onClick={() => { onClose(); onEdit(product); }}>Editar</Btn>
      </div>
    </Modal>
  );
}
