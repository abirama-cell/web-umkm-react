import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';


function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
    checkout,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [paymentProof, setPaymentProof] = useState('');

  const handleCheckout = () => {
    if (!customerName) {
      alert('Tolong masukkan nama kamu.');
      return;
    }
    checkout(customerName, paymentProof);
    setCustomerName('');
    setPaymentProof('');
  };

  if (!isCartOpen) return null;

  return (
    <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
      <div className="cart-container" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>🛒 Keranjang Belanja</h2>
          <button className="cart-close" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>Keranjangmu masih kosong.</p>
              <span>Yuk, pilih menu favoritmu!</span>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image || 'https://placehold.co/80x80?text=Food'} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Rp {item.price.toLocaleString('id-ID')}</p>
                  <div className="cart-item-qty">
                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
                <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>🗑️</button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-form">
              <input
                type="text"
                placeholder="Nama Pembeli"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="URL Bukti Pembayaran (opsional)"
                value={paymentProof}
                onChange={(e) => setPaymentProof(e.target.value)}
              />
            </div>
            <div className="cart-total">
              <span>Total:</span>
              <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
            </div>
            <button className="cart-checkout-btn" onClick={handleCheckout}>
              Checkout Sekarang
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
