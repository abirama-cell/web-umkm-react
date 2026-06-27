import { useState, useEffect } from 'react';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import './AdminDashboard.css';


function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('products'); // products, orders, stats, payments
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [newPayName, setNewPayName] = useState('');
  const [newPayQR, setNewPayQR] = useState(null);

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch('http://localhost:5000/orders');
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error('Gagal mengambil orders:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchPaymentMethods = async () => {
    try {
      const res = await fetch('http://localhost:5000/payment-methods');
      const data = await res.json();
      setPaymentMethods(data);
    } catch (err) {
      console.error('Gagal mengambil payment methods:', err);
    }
  };

  useEffect(() => {
    if (activeTab === 'orders' || activeTab === 'stats') fetchOrders();
    if (activeTab === 'payments') fetchPaymentMethods();
  }, [activeTab]);

  const updateOrderStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) fetchOrders();
    } catch (err) {
      alert('Gagal update status');
    }
  };

  const handleAddPayment = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', newPayName);
    if (newPayQR) formData.append('qr_image', newPayQR);

    try {
      const res = await fetch('http://localhost:5000/payment-methods', {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        setNewPayName('');
        setNewPayQR(null);
        fetchPaymentMethods();
      }
    } catch (err) {
      alert('Gagal tambah metode');
    }
  };

  const handleDeletePayment = async (id) => {
    if (!window.confirm('Hapus metode ini?')) return;
    try {
      const res = await fetch(`http://localhost:5000/payment-methods/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) fetchPaymentMethods();
    } catch (err) {
      alert('Gagal hapus');
    }
  };

  // Stats calculation
  const today = new Date().toISOString().split('T')[0];
  const ordersToday = orders.filter(o => o.order_date.split('T')[0] === today);
  const totalRevenue = orders.reduce((acc, o) => acc + Number(o.total_price), 0);
  const revenueToday = ordersToday.reduce((acc, o) => acc + Number(o.total_price), 0);

  return (
    <div className="ad-layout">
      {/* Sidebar */}
      <aside className="ad-sidebar">
        <div className="ad-brand">
          <span className="ad-brand-icon">🛒</span>
          <span className="ad-brand-name">UMKM Admin</span>
        </div>
        <nav className="ad-nav">
          <button 
            className={`ad-nav-item ${activeTab === 'products' ? 'ad-nav-item--active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            📦 Produk
          </button>
          <button 
            className={`ad-nav-item ${activeTab === 'orders' ? 'ad-nav-item--active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            📋 Pesanan
          </button>
          <button 
            className={`ad-nav-item ${activeTab === 'payments' ? 'ad-nav-item--active' : ''}`}
            onClick={() => setActiveTab('payments')}
          >
            💳 Pembayaran
          </button>
          <button 
            className={`ad-nav-item ${activeTab === 'stats' ? 'ad-nav-item--active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            📈 Statistik
          </button>
        </nav>
      </aside>

      <div className="ad-main">
        <header className="ad-header">
          <div>
            <h1 className="ad-header-title">
              {activeTab === 'products' && 'Manajemen Produk'}
              {activeTab === 'orders' && 'Daftar Pesanan'}
              {activeTab === 'payments' && 'Metode Pembayaran'}
              {activeTab === 'stats' && 'Statistik Penjualan'}
            </h1>
            <p className="ad-header-sub">Panel Kontrol Ayam Bakar Djokdja</p>
          </div>
          <div className="ad-header-avatar">A</div>
        </header>

        <main className="ad-content">
          {activeTab === 'products' && (
            <>
              <section id="product-form-section">
                <ProductForm />
              </section>
              <hr className="ad-divider" />
              <ProductList />
            </>
          )}

          {activeTab === 'orders' && (
            <div className="ad-orders-container">
              {loadingOrders ? <p>Memuat pesanan...</p> : (
                <table className="ad-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Pelanggan</th>
                      <th>Total</th>
                      <th>Metode</th>
                      <th>Status</th>
                      <th>Waktu</th>
                      <th>Bukti</th>
                      <th>Lokasi</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td><strong>{order.customer_name}</strong></td>
                        <td>Rp {Number(order.total_price).toLocaleString('id-ID')}</td>
                        <td><span className="ad-pay-method">{order.payment_method}</span></td>
                        <td>
                          <span className={`ad-status-badge ad-status--${order.status}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{new Date(order.order_date).toLocaleDateString('id-ID')}</td>
                        <td>
                          {order.payment_proof ? (
                            <div className="ad-proof-container">
                              <img 
                                src={`http://localhost:5000/uploads/${order.payment_proof}`} 
                                alt="Bukti" 
                                className="ad-proof-img"
                                onClick={() => window.open(`http://localhost:5000/uploads/${order.payment_proof}`, '_blank')}
                                title="Klik untuk memperbesar"
                              />
                            </div>
                          ) : <span className="ad-no-proof">Belum ada</span>}
                        </td>
                        <td>
                          {order.location ? (
                            <a 
                              href={order.location.startsWith('http') ? order.location : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.location)}`} 
                              target="_blank" 
                              rel="noreferrer"
                              style={{ color: '#ff6b6b', textDecoration: 'underline', fontSize: '0.85rem' }}
                            >
                              Lihat Lokasi
                            </a>
                          ) : <span style={{ fontSize: '0.85rem', color: '#888' }}>-</span>}
                        </td>
                        <td>
                          <div className="ad-status-actions">
                            <button 
                              className={`ad-btn-mini ad-pending ${order.status === 'pending' ? 'active' : ''}`}
                              onClick={() => updateOrderStatus(order.id, 'pending')}
                              title="Set Pending"
                            >P</button>
                            <button 
                              className={`ad-btn-mini ad-proses ${order.status === 'diproses' ? 'active' : ''}`}
                              onClick={() => updateOrderStatus(order.id, 'diproses')}
                              title="Set Diproses"
                            >Pr</button>
                            <button 
                              className={`ad-btn-mini ad-kirim ${order.status === 'dikirim' ? 'active' : ''}`}
                              onClick={() => updateOrderStatus(order.id, 'dikirim')}
                              title="Set Dikirim"
                            >K</button>
                            <button 
                              className={`ad-btn-mini ad-selesai ${order.status === 'selesai' ? 'active' : ''}`}
                              onClick={() => updateOrderStatus(order.id, 'selesai')}
                              title="Set Selesai"
                            >S</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="ad-payments-container">
              <form className="ad-pay-form" onSubmit={handleAddPayment}>
                <h3>Tambah Metode Baru</h3>
                <div className="ad-form-grid">
                  <input 
                    type="text" 
                    placeholder="Nama (misal: QRIS)" 
                    value={newPayName}
                    onChange={(e) => setNewPayName(e.target.value)}
                    required
                  />
                  <input 
                    type="file" 
                    onChange={(e) => setNewPayQR(e.target.files[0])}
                  />
                  <button type="submit">Tambah</button>
                </div>
              </form>

              <div className="ad-pay-list">
                {paymentMethods.map(pm => (
                  <div key={pm.id} className="ad-pay-card">
                    <div className="ad-pay-info">
                      <strong>{pm.name}</strong>
                      {pm.qr_image && <span className="ad-pay-has-qr">✅ QR Ready</span>}
                    </div>
                    <button className="ad-btn-delete" onClick={() => handleDeletePayment(pm.id)}>Hapus</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="ad-stats-grid">
              <div className="ad-stat-card">
                <h3>Order Hari Ini</h3>
                <p className="ad-stat-value">{ordersToday.length}</p>
              </div>
              <div className="ad-stat-card">
                <h3>Pendapatan Hari Ini</h3>
                <p className="ad-stat-value">Rp {revenueToday.toLocaleString('id-ID')}</p>
              </div>
              <div className="ad-stat-card">
                <h3>Total Seluruh Pendapatan</h3>
                <p className="ad-stat-value">Rp {totalRevenue.toLocaleString('id-ID')}</p>
              </div>
              <div className="ad-stat-card">
                <h3>Total Seluruh Order</h3>
                <p className="ad-stat-value">{orders.length}</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
