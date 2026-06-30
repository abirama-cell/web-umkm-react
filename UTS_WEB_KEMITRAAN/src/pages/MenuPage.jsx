import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MenuCard from '../components/MenuCard';
import './MenuPage.css';
import API_URL from '../config/api';


function MenuPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [search, setSearch]     = useState('');

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server error ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Filter by search
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="mp-main">

        {/* Page header */}
        <div className="mp-header">
          <h1 className="mp-title">🍗 Menu Kami</h1>
          <p className="mp-subtitle">
            Temukan pilihan ayam bakar dan hidangan lezat lainnya
          </p>

          {/* Search */}
          <div className="mp-search-wrap">
            <span className="mp-search-icon">🔍</span>
            <input
              id="menu-search"
              type="text"
              className="mp-search"
              placeholder="Cari menu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="mp-search-clear" onClick={() => setSearch('')} aria-label="Hapus pencarian">✕</button>
            )}
          </div>
        </div>

        {/* States */}
        {loading && (
          <div className="mp-status">
            <span className="mp-spinner" />
            Memuat menu...
          </div>
        )}

        {error && (
          <div className="mp-status mp-status--error">
            ❌ {error} — pastikan server backend aktif di port 5000
          </div>
        )}

        {/* Grid */}
        {!loading && !error && (
          <>
            {filtered.length === 0 ? (
              <div className="mp-status">
                🍽️ {search ? `Menu "${search}" tidak ditemukan.` : 'Belum ada menu tersedia.'}
              </div>
            ) : (
              <>
                <p className="mp-count">{filtered.length} menu ditemukan</p>
                <div className="mp-grid">
                  {filtered.map((product) => (
                    <MenuCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mp-footer">
        <p>© {new Date().getFullYear()} Ayam Bakar Djokdja · Perum GTSI-dukuwaluh</p>
      </footer>
    </>
  );
}

export default MenuPage;
