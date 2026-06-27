import { useProducts } from '../context/ProductContext';
import './ProductCard.css';


function ProductCard({ product }) {
  const { deleteProduct, setEditTarget } = useProducts();

  const handleDelete = async () => {
    const confirmed = window.confirm(`Hapus produk "${product.name}"?`);
    if (!confirmed) return;
    try {
      await deleteProduct(product.id);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = () => {
    setEditTarget(product);
    // Scroll ke form agar mudah dilihat
    document.getElementById('product-form-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const isOutOfStock = product.stock <= 0;

  return (
    <article className="pc-card">
      {/* Gambar */}
      <div className="pc-img-wrap">
        <img
          src={product.image || 'https://placehold.co/300x180/f4f4f8/888?text=No+Image'}
          alt={product.name}
          className="pc-img"
          loading="lazy"
        />
        <span className={`pc-badge ${isOutOfStock ? 'pc-badge--empty' : 'pc-badge--stock'}`}>
          {isOutOfStock ? 'Habis' : `Stok: ${product.stock}`}
        </span>
      </div>

      {/* Info */}
      <div className="pc-body">
        <h3 className="pc-name" title={product.name}>{product.name}</h3>
        <p className="pc-price">
          Rp {Number(product.price).toLocaleString('id-ID')}
        </p>
      </div>

      {/* Aksi */}
      <div className="pc-actions">
        <button
          id={`edit-btn-${product.id}`}
          className="pc-btn pc-btn--edit"
          onClick={handleEdit}
          aria-label={`Edit ${product.name}`}
        >
          ✏️ Edit
        </button>
        <button
          id={`delete-btn-${product.id}`}
          className="pc-btn pc-btn--delete"
          onClick={handleDelete}
          aria-label={`Hapus ${product.name}`}
        >
          🗑️ Hapus
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
