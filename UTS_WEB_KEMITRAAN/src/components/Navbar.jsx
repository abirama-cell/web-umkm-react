import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';
import './Navbar.css';


function Navbar() {
  const [open, setOpen] = useState(false);
  const { cartCount } = useCart();
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <header className="nav-header">
      <nav className="nav-container">
        {/* Brand */}
        <NavLink to="/" className="nav-brand" onClick={() => setOpen(false)}>
          🍗 <span>Ayam Bakar Djokdja</span>
        </NavLink>

        {/* Desktop links */}
        <ul className="nav-links">
          <li><NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink></li>
          <li><NavLink to="/menu" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Menu</NavLink></li>
          <li>
            <a 
              href="#kontak" 
              className="nav-link" 
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                if (window.location.pathname !== '/') {
                  navigate('/#kontak');
                  // Give it a moment to navigate before scrolling
                  setTimeout(() => {
                    document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                } else {
                  document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Kontak
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          {/* Status Pesanan Link */}
          {/* Status Pesanan Link */}
          <NavLink to="/track" className={({ isActive }) => isActive ? 'nav-status-btn active' : 'nav-status-btn'}>
            Status Pesanan
          </NavLink>

          {/* Auth Button */}
          {user ? (
            <button className="nav-status-btn" onClick={() => {
              logout();
              navigate('/login');
            }}>Logout ({user.username})</button>
          ) : (
            <button className="nav-status-btn" onClick={() => navigate('/login')}>Login</button>
          )}

          {/* Cart Button */}
          <button className="nav-cart-btn" onClick={() => navigate('/cart')}>
            🛒 <span className="nav-cart-count">{cartCount}</span>
          </button>

          {/* Hamburger */}
          <button
            className={`nav-hamburger ${open ? 'open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`nav-drawer ${open ? 'nav-drawer--open' : ''}`}>
        <NavLink to="/" end className="nav-drawer-link" onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/menu" className="nav-drawer-link" onClick={() => setOpen(false)}>Menu</NavLink>
        <NavLink to="/track" className="nav-drawer-link" onClick={() => setOpen(false)}>Status Pesanan</NavLink>
        <a 
          href="#kontak" 
          className="nav-drawer-link" 
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            if (window.location.pathname !== '/') {
              navigate('/#kontak');
              setTimeout(() => {
                document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            } else {
              document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          Kontak
        </a>
      </div>
    </header>
  );
}

export default Navbar;
