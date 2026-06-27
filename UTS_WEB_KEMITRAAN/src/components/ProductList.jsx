import { useProducts } from '../context/ProductContext';
import ProductCard from './ProductCard';
import './ProductList.css';


function ProductList() {
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <div className="pl-status">
        <span className="pl-spinner" aria-hidden="true" />
        Memuat produk...
      </div>
    );
  }

  if (error) {
    return (
      <div className="pl-status pl-status--error">
        ❌ {error}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="pl-status">
        📦 Belum ada produk. Tambahkan produk pertamamu!
      </div>
    );
  }

  return (
    <section className="pl-wrapper">
      <h2 className="pl-heading">
        Daftar Produk
        <span className="pl-count">{products.length} item</span>
      </h2>
      <div className="pl-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
