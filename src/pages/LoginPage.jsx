// src/pages/LoginPage.jsx

function LoginPage({ onLogin }) {
  const [user,  setUser]  = React.useState('');
  const [pass,  setPass]  = React.useState('');
  const [error, setError] = React.useState('');
  const [show,  setShow]  = React.useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (checkAdminLogin(user, pass)) {
      setAdminSession();
      onLogin();
    } else {
      setError('Usuario o contraseña incorrectos.');
      setPass('');
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <h1 className="login-logo">SNAKE</h1>
        <p className="login-sub">Panel de administración — solo personal autorizado</p>

        {error && <div className="login-error">⚠ {error}</div>}

        <form onSubmit={handleSubmit}>
          <Field label="Usuario">
            <input className="input" value={user} onChange={e => { setUser(e.target.value); setError(''); }} placeholder="admin" autoComplete="username" />
          </Field>
          <Field label="Contraseña">
            <div style={{ position: 'relative' }}>
              <input className="input" type={show ? 'text' : 'password'} value={pass} onChange={e => { setPass(e.target.value); setError(''); }} placeholder="••••••••" autoComplete="current-password" style={{ paddingRight: 44 }} />
              <button type="button" onClick={() => setShow(s => !s)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: 16, background: 'none', border: 'none', cursor: 'pointer' }}>
                {show ? '🙈' : '👁'}
              </button>
            </div>
          </Field>
          <Btn type="submit" style={{ width: '100%', marginTop: 8 }} size="lg">Ingresar al panel</Btn>
        </form>

        <div className="login-links">
          <a href="?view=catalog" style={{ color: 'var(--muted)', fontSize: 13 }}>← Ver catálogo de clientes</a>
        </div>
      </div>
    </div>
  );
}
