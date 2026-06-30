import { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import './ProductForm.css';
import API_URL from '../config/api';


const EMPTY_FORM = { name: '', price: '', stock: '', image: '' };

function ProductForm() {
  const { addProduct, updateProduct, editTarget, setEditTarget } = useProducts();
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'success'|'error', msg }

  // Saat editTarget berubah, isi form dengan data produk yang diedit
  useEffect(() => {
    if (editTarget) {
      setForm({
        name: editTarget.name ?? '',
        price: editTarget.price ?? '',
        stock: editTarget.stock ?? '',
        image: editTarget.image ?? '',
      });
      setImageFile(null);
    } else {
      setForm(EMPTY_FORM);
      setImageFile(null);
    }
  }, [editTarget]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const formData = new FormData();
      formData.append('name', form.name.trim());
      formData.append('price', Number(form.price));
      formData.append('stock', Number(form.stock));

      if (imageFile) {
        formData.append('image', imageFile);
      } else {
        formData.append('image_url', form.image.trim());
      }

      if (editTarget) {
        await updateProduct(editTarget.id, formData);
        setFeedback({ type: 'success', msg: '✅ Produk berhasil diupdate!' });
        setEditTarget(null);
      } else {
        await addProduct(formData);
        setFeedback({ type: 'success', msg: '✅ Produk berhasil ditambahkan!' });
      }
      setForm(EMPTY_FORM);
      setImageFile(null);
      // Reset file input manually if needed, but simplest is to not worry about it or use a ref
    } catch (err) {
      setFeedback({ type: 'error', msg: `❌ ${err.message}` });
    } finally {
      setSaving(false);
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  const handleCancel = () => {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setFeedback(null);
  };

  const isEditing = Boolean(editTarget);

  return (
    <div className="pf-wrapper">
      <h2 className="pf-title">
        {isEditing ? '✏️ Edit Produk' : '➕ Tambah Produk'}
      </h2>

      {feedback && (
        <div className={`pf-feedback pf-feedback--${feedback.type}`}>
          {feedback.msg}
        </div>
      )}

      <form className="pf-form" onSubmit={handleSubmit} noValidate>
        <div className="pf-row">
          {/* Nama */}
          <div className="pf-field">
            <label htmlFor="pf-name" className="pf-label">Nama Produk</label>
            <input
              id="pf-name"
              className="pf-input"
              type="text"
              name="name"
              placeholder="Contoh: Ayam "
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Harga */}
          <div className="pf-field">
            <label htmlFor="pf-price" className="pf-label">Harga (Rp)</label>
            <input
              id="pf-price"
              className="pf-input"
              type="number"
              name="price"
              placeholder="Contoh: 25000"
              value={form.price}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          {/* Stok */}
          <div className="pf-field">
            <label htmlFor="pf-stock" className="pf-label">Stok</label>
            <input
              id="pf-stock"
              className="pf-input"
              type="number"
              name="stock"
              placeholder="Contoh: 50"
              value={form.stock}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
        </div>

        <div className="pf-image-options">
          {/* URL Gambar */}
          <div className="pf-field">
            <label htmlFor="pf-image" className="pf-label">URL Gambar (Opsional)</label>
            <input
              id="pf-image"
              className="pf-input"
              type="url"
              name="image"
              placeholder="https://example.com/gambar.jpg"
              value={form.image}
              onChange={handleChange}
              disabled={!!imageFile}
            />
          </div>

          <div className="pf-or">Atau</div>

          {/* File Upload */}
          <div className="pf-field">
            <label htmlFor="pf-file" className="pf-label">Upload Gambar File</label>
            <input
              id="pf-file"
              className="pf-input"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={!!form.image}
            />
          </div>
        </div>

        {/* Preview gambar */}
        {(form.image || imageFile) && (
          <div className="pf-preview">
            <img
              src={imageFile ? URL.createObjectURL(imageFile) : (form.image.startsWith('http') ? form.image : `${API_URL}/uploads/${form.image}`)}
              alt="Preview"
            />
          </div>
        )}

        {/* Actions */}
        <div className="pf-actions">
          {isEditing && (
            <button type="button" className="pf-btn pf-btn--cancel" onClick={handleCancel}>
              Batal
            </button>
          )}
          <button type="submit" className="pf-btn pf-btn--submit" disabled={saving}>
            {saving ? 'Menyimpan...' : isEditing ? 'Update Produk' : 'Tambah Produk'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
