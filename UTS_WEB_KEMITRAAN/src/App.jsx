import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import CartPage from './pages/CartPage';
import OrderStatus from './pages/OrderStatus';
import AdminDashboard from './components/AdminDashboard';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import Cart from './components/Cart';
import Toast from './components/Toast';

function App() {
  return (
    <ProductProvider>
      <CartProvider>
        <BrowserRouter>
          <Toast />
          <Cart />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/track" element={<OrderStatus />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </ProductProvider>
  );
}

export default App;
