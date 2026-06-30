import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import API_URL from '../config/api';

const BASE_URL = `${API_URL}/products`;
const SOCKET_URL = `${API_URL}`;

// ── Context ──────────────────────────────────────────────────────────────────
const ProductContext = createContext(null);

// ── Provider ─────────────────────────────────────────────────────────────────
export function ProductProvider({ children }) {
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);
  const [editTarget, setEditTarget] = useState(null); // product being edited

  // ── READ ────────────────────────────────────────────────────────────────────
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(BASE_URL);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    
    const socket = io(SOCKET_URL);
    socket.on('stockUpdated', () => {
      fetchProducts();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // ── CREATE ──────────────────────────────────────────────────────────────────
  const addProduct = async (data) => {
    const isFormData = data instanceof FormData;
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: isFormData ? {} : { 'Content-Type': 'application/json' },
      body: isFormData ? data : JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Gagal menambah produk');
    await fetchProducts();
  };

  // ── UPDATE ──────────────────────────────────────────────────────────────────
  const updateProduct = async (id, data) => {
    const isFormData = data instanceof FormData;
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: isFormData ? {} : { 'Content-Type': 'application/json' },
      body: isFormData ? data : JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Gagal mengupdate produk');
    await fetchProducts();
  };

  // ── DELETE ──────────────────────────────────────────────────────────────────
  const deleteProduct = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Gagal menghapus produk');
    await fetchProducts();
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        editTarget,
        setEditTarget,
        addProduct,
        updateProduct,
        deleteProduct,
        fetchProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────────────────────────────
export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts harus digunakan di dalam ProductProvider');
  return ctx;
}

export default ProductContext;
