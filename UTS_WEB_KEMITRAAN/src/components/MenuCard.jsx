import { useCart } from '../context/CartContext';
import './MenuCard.css';


function MenuCard({ product }) {
  const { addToCart } = useCart();
  const isOutOfStock = product.stock <= 0;

  return (
    <article className="mc-card">
      <div className="mc-img-wrap">
        <img
          src={product.image || 'https://placehold.co/320x200/fef3c7/b45309?text=No+Image'}
          alt={product.name}
          className="mc-img"
          loading="lazy"
        />
        {isOutOfStock && (
          <div className="mc-overlay">Stok Habis</div>
        )}
        <span className={`mc-badge ${isOutOfStock ? 'mc-badge--empty' : 'mc-badge--available'}`}>
          {isOutOfStock ? 'Habis' : `Stok: ${product.stock}`}
        </span>
      </div>

      <div className="mc-body">
        <h3 className="mc-name">{product.name}</h3>
        <p className="mc-price">
          Rp {Number(product.price).toLocaleString('id-ID')}
        </p>
        <button
          className={`mc-btn ${isOutOfStock ? 'mc-btn--disabled' : ''}`}
          disabled={isOutOfStock}
          onClick={() => addToCart(product)}
        >
          {isOutOfStock ? 'Tidak Tersedia' : '🛒 Pesan'}
        </button>
      </div>
    </article>
  );
}

export default MenuCard;
