import { useState } from 'react';
import Navbar from '../components/Navbar';
import './OrderStatus.css';
import API_URL from '../config/api';


function OrderStatus() {
  const [name, setName] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!name) return;

    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`${API_URL}/orders/track/${encodeURIComponent(name)}`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="os-container">
        <div className="os-content">
          <h1>Track Your Order</h1>
          <p>Masukkan nama Anda saat memesan untuk melihat status pesanan.</p>

          <form className="os-form" onSubmit={handleTrack}>
            <input 
              type="text" 
              placeholder="Masukkan Nama Anda..." 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Searching...' : 'Lacak Pesanan'}
            </button>
          </form>

          {searched && (
            <div className="os-results">
              {orders.length === 0 ? (
                <p className="os-no-results">Pesanan tidak ditemukan untuk nama "{name}"</p>
              ) : (
                <div className="os-list">
                  {orders.map(order => (
                    <div key={order.id} className="os-card">
                      <div className="os-card-header">
                        <span className="os-id">Order #{order.id}</span>
                        <span className={`os-status os-status--${order.status}`}>
                          {order.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="os-card-body">
                        <div className="os-row">
                          <span>Metode:</span>
                          <strong>{order.payment_method}</strong>
                        </div>
                        <div className="os-row">
                          <span>Total:</span>
                          <strong>Rp {Number(order.total_price).toLocaleString('id-ID')}</strong>
                        </div>
                        <div className="os-row">
                          <span>Tanggal:</span>
                          <span>{new Date(order.order_date).toLocaleDateString('id-ID')}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default OrderStatus;
