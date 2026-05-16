// src/utils/db.js
// Firestore data layer — all database operations live here

function waitForFirebase() {
  return new Promise((resolve) => {
    if (window.__db) return resolve();
    window.addEventListener('firebase-ready', resolve, { once: true });
  });
}

// ── Categories ─────────────────────────────────────────────────

async function subscribeCategories(callback) {
  await waitForFirebase();
  const { collection, onSnapshot, query, orderBy } = window.__firebase;
  const q = query(collection(window.__db, 'categories'), orderBy('name'));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

async function addCategory(data) {
  await waitForFirebase();
  const { collection, addDoc } = window.__firebase;
  return addDoc(collection(window.__db, 'categories'), data);
}

async function updateCategory(id, data) {
  await waitForFirebase();
  const { doc, updateDoc } = window.__firebase;
  return updateDoc(doc(window.__db, 'categories', id), data);
}

async function deleteCategory(id) {
  await waitForFirebase();
  const { doc, deleteDoc } = window.__firebase;
  return deleteDoc(doc(window.__db, 'categories', id));
}

// ── Products ────────────────────────────────────────────────────

async function subscribeProducts(callback) {
  await waitForFirebase();
  const { collection, onSnapshot, query, orderBy } = window.__firebase;
  const q = query(collection(window.__db, 'products'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  });
}

async function addProduct(data) {
  await waitForFirebase();
  const { collection, addDoc } = window.__firebase;
  return addDoc(collection(window.__db, 'products'), { ...data, createdAt: Date.now() });
}

async function updateProduct(id, data) {
  await waitForFirebase();
  const { doc, updateDoc } = window.__firebase;
  return updateDoc(doc(window.__db, 'products', id), data);
}

async function deleteProduct(id) {
  await waitForFirebase();
  const { doc, deleteDoc } = window.__firebase;
  return deleteDoc(doc(window.__db, 'products', id));
}
