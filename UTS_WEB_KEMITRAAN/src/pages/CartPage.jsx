import { useState, useEffect, useContext } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './CartPage.css';
import API_URL from '../config/api';
import { AuthContext } from '../context/AuthContext';


function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    totalPrice,
    checkout,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [location, setLocation] = useState('');
  const [paymentFile, setPaymentFile] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState('');
  const [showQRModal, setShowQRModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetch(`${API_URL}/payment-methods`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setPaymentMethods(data);
          if (data.length > 0) setSelectedPayment(data[0].name);
        }
      })
      .catch(err => console.error('Gagal fetch payment methods:', err));
  }, []);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          setLocation(`https://www.google.com/maps?q=${lat},${lon}`);
        },
        (err) => {
          alert('Gagal mendapatkan lokasi. Silakan masukkan secara manual (misal link Google Maps).');
        }
      );
    } else {
      alert('Browser Anda tidak mendukung geolokasi.');
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!user) {
      navigate('/login');
      return;
    }

    if (!customerName) {
      alert('Tolong masukkan nama Anda.');
      return;
    }
    if (!paymentFile) {
        alert('Tolong masukkan bukti pembayaran.');
        return;
    }

    const formData = new FormData();
    formData.append('customer_name', customerName);
    formData.append('total', totalPrice);
    formData.append('items', JSON.stringify(cartItems));
    formData.append('payment_proof', paymentFile);
    formData.append('payment_method', selectedPayment);
    formData.append('location', location);

    setIsSubmitting(true);
    try {
      await checkout(formData);
      setCustomerName('');
      setPaymentFile(null);
      navigate('/'); 
    } catch (error) {
      // Error alert is handled in CartContext
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />
        <div className="cart-page-empty">
          <div className="empty-container">
            <span className="empty-icon">🛒</span>
            <h2>Keranjang Kosong</h2>
            <p>Wah, sepertinya Anda belum memilih menu lezat kami.</p>
            <Link to="/menu" className="browse-btn">Lihat Menu</Link>
          </div>
        </div>
      </>
    );
  }

  const selectedPM = paymentMethods.find(p => p.name === selectedPayment);

  return (
    <>
      <Navbar />
      <div className="cart-page-container">
        <div className="cart-page-content">
          <header className="cart-page-header">
            <h1>Keranjang Belanja</h1>
            <Link to="/menu" className="back-link">← Tambah Menu Lain</Link>
          </header>

          <div className="cart-grid">
            {/* Items List */}
            <section className="cart-items-section">
              <div className="items-card">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-page-item">
                    <div className="item-img-wrapper">
                      <img 
                        src={item.image ? (item.image.startsWith('http') ? item.image : `${API_URL}/uploads/${item.image}`) : 'https://placehold.co/120x120?text=Food'} 
                        alt={item.name} 
                      />
                    </div>
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p className="item-price">Rp {Number(item.price).toLocaleString('id-ID')}</p>
                      <div className="item-actions">
                        <div className="qty-controls">
                          <button onClick={() => updateQuantity(item.id, -1)} disabled={item.quantity <= 1}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                        </div>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                          Hapus
                        </button>
                      </div>
                    </div>
                    <div className="item-subtotal">
                      Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Checkout Form */}
            <aside className="checkout-sidebar">
              <div className="summary-card">
                <h2>Ringkasan Pesanan</h2>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>
                <div className="summary-row">
                  <span>Biaya Layanan</span>
                  <span>Gratis</span>
                </div>
                <hr />
                <div className="summary-row total">
                  <span>Total Harga</span>
                  <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>

                <form className="checkout-form" onSubmit={handleCheckout}>
                  <div className="form-group">
                    <label htmlFor="customerName">Nama Lengkap</label>
                    <input
                      id="customerName"
                      type="text"
                      placeholder="Masukkan nama Anda"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="location">Lokasi Pengiriman</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        id="location"
                        type="text"
                        placeholder="Link Google Maps atau Alamat"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                        style={{ flex: 1 }}
                      />
                      <button 
                        type="button" 
                        onClick={handleGetLocation} 
                        style={{ padding: '8px 12px', fontSize: '0.85rem', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ddd', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        📍 Ambil Lokasi
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="paymentMethod">Metode Pembayaran</label>
                    <div className="payment-select-wrap">
                      <select 
                        id="paymentMethod" 
                        value={selectedPayment}
                        onChange={(e) => setSelectedPayment(e.target.value)}
                        className="payment-select-el"
                      >
                        {paymentMethods.length > 0 ? (
                          paymentMethods.map(pm => (
                            <option key={pm.id} value={pm.name}>{pm.name}</option>
                          ))
                        ) : (
                          <option value="">Memuat metode...</option>
                        )}
                      </select>
                      {selectedPM?.qr_image && (
                        <button 
                          type="button" 
                          className="btn-show-qr"
                          onClick={() => setShowQRModal(true)}
                        >
                          Lihat Barcode
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="paymentFile">Bukti Pembayaran (Upload Gambar)</label>
                    <input
                      id="paymentFile"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setPaymentFile(e.target.files[0])}
                      required
                    />
                    <small>Silakan transfer dan unggah foto bukti pembayaran Anda.</small>
                  </div>
                  <button 
                    type="submit" 
                    className="checkout-submit-btn" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Memproses...' : 'Checkout Sekarang'}
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </div>

        {/* QRIS Modal */}
        {showQRModal && (
          <div className="modal-overlay" onClick={() => setShowQRModal(false)}>
            <div className="modal-card" onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowQRModal(false)}>✕</button>
              <h3>Scan barcode atau lakukan pembayaran seperti yang tertera</h3>
              <p>Silakan scan kode QR di bawah atau ikuti instruksi pembayaran</p>
              <div className="qr-container">
                <img 
                  src={selectedPM?.qr_image === 'default_qris.png' 
                    ? 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=AyamBakarDjokdja' 
                    : (selectedPM?.qr_image ? `${API_URL}/uploads/${selectedPM.qr_image}` : 'https://placehold.co/250x250?text=QR+Not+Found')} 
                  alt="QR Code" 
                />
              </div>
              <p className="qr-footer">Pastikan nominal sesuai dengan total pesanan</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default CartPage;
