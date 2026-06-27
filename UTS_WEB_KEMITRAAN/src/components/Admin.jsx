import { useEffect, useState } from "react";

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    image: "",
  });
  const [editId, setEditId] = useState(null);

  // Ambil data dari backend
  const fetchProducts = async () => {
    const res = await fetch("http://localhost:5000/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input form
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Tambah / Edit produk
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      // EDIT (PUT)
      await fetch(`http://localhost:5000/products/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      setEditId(null);
    } else {
      // TAMBAH (POST)
      await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
    }

    setForm({ name: "", price: "", stock: "", image: "" });
    fetchProducts();
  };

  // Hapus produk
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/products/${id}`, {
      method: "DELETE",
    });
    fetchProducts();
  };

  // Klik edit
  const handleEdit = (product) => {
    setForm(product);
    setEditId(product.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin UMKM</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          name="name"
          placeholder="Nama"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="price"
          placeholder="Harga"
          value={form.price}
          onChange={handleChange}
        />
        <input
          name="stock"
          placeholder="Stok"
          value={form.stock}
          onChange={handleChange}
        />
        <input
          name="image"
          placeholder="Link Gambar"
          value={form.image}
          onChange={handleChange}
        />

        <button type="submit">
          {editId ? "Update" : "Tambah"}
        </button>
      </form>

      {/* LIST PRODUK */}
      <ul>
        {products.map((p) => (
          <li key={p.id} style={{ marginBottom: "20px" }}>
            <img src={p.image} width="120" alt={p.name} />
            <p><b>{p.name}</b></p>
            <p>Harga: Rp{p.price}</p>
            <p>Stok: {p.stock}</p>

            <button onClick={() => handleEdit(p)}>Edit</button>
            <button onClick={() => handleDelete(p.id)}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;
