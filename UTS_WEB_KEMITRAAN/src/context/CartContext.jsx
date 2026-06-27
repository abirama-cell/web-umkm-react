import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    // Set notification
    setNotification({
      message: `${product.name} telah ditambahkan ke keranjang!`,
      subMessage: 'Klik keranjang untuk melihat.'
    });
    
    // Auto clear notification
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, amount) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === productId) {
          const newQuantity = Math.max(1, item.quantity + amount);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const checkout = async (formData) => {
    if (cartItems.length === 0) return;

    try {
      const response = await fetch('http://localhost:5000/orders', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Checkout gagal');
      }

      alert('Pesanan berhasil dibuat! Terima kasih.');
      clearCart();
      setIsCartOpen(false);
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('Maaf, terjadi kesalahan saat checkout. Pastikan backend aktif.');
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalPrice,
        cartCount,
        isCartOpen,
        setIsCartOpen,
        notification,
        setNotification,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
