# 🐍 Snake Store v2 — Con Firebase + Admin + Catálogo

Sistema completo de gestión de productos con base de datos en la nube, panel de administración y catálogo público para clientes.

![version](https://img.shields.io/badge/version-2.0.0-e8ff3e?style=flat-square&labelColor=111)
![firebase](https://img.shields.io/badge/database-Firebase-e8ff3e?style=flat-square&labelColor=111)
![license](https://img.shields.io/badge/license-MIT-e8ff3e?style=flat-square&labelColor=111)

---

## ✨ Características

| Feature | Descripción |
|---|---|
| 🔐 Panel Admin | Login con usuario/contraseña para el dueño |
| 🛍 Catálogo público | Clientes ven productos sin registro |
| 🔥 Firebase Firestore | Datos en la nube, tiempo real, sin servidor propio |
| 📱 Código QR | Cada producto genera QR escaneable |
| 🗂 Categorías | Con ícono, filtros en el catálogo |
| ⚠ Alertas stock | Stock bajo y agotado con indicadores visuales |

---

## 🚀 Configuración paso a paso

### 1. Crear proyecto en Firebase

1. Ve a [firebase.google.com](https://firebase.google.com) e inicia sesión con tu cuenta Google
2. Clic en **"Agregar proyecto"**
3. Nombre: `snake-store` → Continuar
4. Desactiva Google Analytics (opcional) → **Crear proyecto**

### 2. Crear base de datos Firestore

1. En el panel izquierdo: **Firestore Database**
2. Clic en **"Crear base de datos"**
3. Selecciona **"Comenzar en modo de prueba"** (permite leer/escribir por 30 días)
4. Elige la región más cercana (ej: `us-east1`) → **Listo**

### 3. Obtener credenciales

1. En el panel izquierdo: clic en el ⚙ **Configuración del proyecto**
2. Baja hasta **"Tus apps"** → clic en **`</>`** (Web)
3. Nombre de la app: `snake-store-web` → **Registrar app**
4. Firebase te muestra el objeto `firebaseConfig` — cópialo

### 4. Pegar credenciales en el proyecto

Abre `index.html` y busca esta sección:

```javascript
const firebaseConfig = {
  apiKey:            "TU_API_KEY",           // ← reemplaza
  authDomain:        "TU_PROJECT.firebaseapp.com",
  projectId:         "TU_PROJECT_ID",
  storageBucket:     "TU_PROJECT.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId:             "TU_APP_ID"
};
```

Reemplaza cada valor con los de tu proyecto Firebase.

### 5. Configurar reglas de Firestore (para producción)

En Firebase → Firestore → **Reglas**, reemplaza con:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Cualquiera puede leer
    match /{document=**} {
      allow read: if true;
      allow write: if false; // Solo via admin (app)
    }
  }
}
```

---

## 🔐 Credenciales de Admin

Por defecto:
- **Usuario:** `admin`
- **Contraseña:** `snake2024`

Para cambiarlas, edita `src/utils/helpers.js`:

```javascript
const ADMIN_USER = '*****';      // ← cambia aquí
const ADMIN_PASS = '*****';  // ← cambia aquí
```

---

## 🌐 URLs de acceso

| Vista | URL |
|---|---|
| Catálogo (clientes) | `https://tu-usuario.github.io/snake-store/` |
| Panel Admin | `https://tu-usuario.github.io/snake-store/?view=admin` |
| Producto por QR | `https://tu-usuario.github.io/snake-store/?product=ID` |

---

## 📂 Estructura

```
snake-store/
├── index.html
├── README.md
├── .gitignore
└── src/
    ├── App.jsx                    # Router principal
    ├── components/
    │   └── shared.jsx             # Componentes reutilizables
    ├── pages/
    │   ├── LoginPage.jsx          # Login del admin
    │   ├── AdminPage.jsx          # Panel de gestión
    │   ├── CatalogPage.jsx        # Catálogo para clientes
    │   └── ProductPublic.jsx      # Vista al escanear QR
    ├── utils/
    │   ├── db.js                  # Capa Firestore
    │   └── helpers.js             # Utilidades y auth
    └── styles/
        └── main.css               # Estilos completos
```

---

## 🛠 Tecnologías

| Tecnología | Uso |
|---|---|
| React 18 | UI y estado |
| Firebase Firestore | Base de datos en la nube |
| QRCode.js | Generación de QR |
| Bebas Neue + DM Sans | Tipografía |

---

## 📄 Licencia

MIT © 2025
