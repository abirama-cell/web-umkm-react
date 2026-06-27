import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Toast.css';


function Toast() {
  const { notification, setNotification } = useCart();
  const navigate = useNavigate();

  if (!notification) return null;

  return (
    <div className="toast-overlay" onClick={() => setNotification(null)}>
      <div className="toast-container" onClick={(e) => {
        e.stopPropagation();
        navigate('/cart');
        setNotification(null);
      }}>
        <div className="toast-icon">✅</div>
        <div className="toast-content">
          <p className="toast-message">{notification.message}</p>
          <p className="toast-sub">{notification.subMessage}</p>
        </div>
        <button className="toast-close" onClick={(e) => {
          e.stopPropagation();
          setNotification(null);
        }}>✕</button>
      </div>
    </div>
  );
}

export default Toast;
