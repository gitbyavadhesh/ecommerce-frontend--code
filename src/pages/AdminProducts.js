import { useEffect, useState } from "react";
import { addProduct, deleteProduct, fetchAllProducts, updateProduct } from "../api/products";
import Loader from "../components/Loader";

export default function AdminProducts() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    stock: 0,
    category: ""
  });

  const refresh = async () => {
    setLoading(true);
    try {
      const res = await fetchAllProducts();
      setItems(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const onCreate = async () => {
    await addProduct({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    });
    setForm({ name: "", price: "", description: "", image: "", stock: 0, category: "" });
    await refresh();
  };

  const onUpdate = async (id) => {
    await updateProduct(id, {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    });
    await refresh();
  };

  const onDelete = async (id) => {
    await deleteProduct(id);
    await refresh();
  };

  return (
    <section>
      <h2>Admin: Products</h2>
      {loading && <Loader />}
      <div className="admin-form">
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <input placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <button onClick={onCreate}>Create</button>
      </div>

      <ul>
        {items.map((p) => (
          <li key={p._id}>
            {p.name} — ₹{p.price} — {p.category}
            <button onClick={() => onUpdate(p._id)}>Update</button>
            <button onClick={() => onDelete(p._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}