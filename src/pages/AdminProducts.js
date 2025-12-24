import { useEffect, useMemo, useState } from "react";
import {
  addProduct,
  deleteProduct,
  fetchAllProducts,
  updateProduct,
} from "../api/products";
import { formatINR } from "../utils/format";

const initialForm = {
  name: "",
  price: "",
  description: "",
  image: "",
  stock: "",
  category: "",
};

export default function AdminProducts() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);

  const [alert, setAlert] = useState({ type: "", message: "" });

  // memoized validation
  const isValid = useMemo(() => {
    const { name, price, description, stock } = form;
    if (!name?.trim()) return false;
    if (price === "" || isNaN(Number(price)) || Number(price) < 0) return false;
    if (stock === "" || isNaN(Number(stock)) || Number(stock) < 0) return false;
    if (!description?.trim()) return false;
    return true;
  }, [form]);

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert({ type: "", message: "" }), 3500);
  };

  const refresh = async () => {
    setLoading(true);
    try {
      const res = await fetchAllProducts();
      setItems(res.data || []);
    } catch (err) {
      showAlert("danger", err?.response?.data?.error || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditId(null);
  };

  const startEdit = (p) => {
    setEditId(p._id);
    setForm({
      name: p.name ?? "",
      price: String(p.price ?? ""),
      description: p.description ?? "",
      image: p.image ?? "",
      stock: String(p.stock ?? ""),
      category: p.category ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onCreate = async () => {
    if (!isValid) {
      showAlert("warning", "Please fill all required fields correctly.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };
      await addProduct(payload);
      showAlert("success", "Product created successfully.");
      resetForm();
      await refresh();
    } catch (err) {
      showAlert("danger", err?.response?.data?.error || "Failed to create product");
    } finally {
      setSaving(false);
    }
  };

  const onUpdate = async () => {
    if (!isValid) {
      showAlert("warning", "Please fill all required fields correctly.");
      return;
    }
    if (!editId) {
      showAlert("warning", "No product selected to update.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };
      await updateProduct(editId, payload);
      showAlert("success", "Product updated successfully.");
      resetForm();
      await refresh();
    } catch (err) {
      showAlert("danger", err?.response?.data?.error || "Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (id) => {
    const ok = window.confirm("Delete this product?");
    if (!ok) return;
    setSaving(true);
    try {
      await deleteProduct(id);
      showAlert("success", "Product deleted successfully.");
      await refresh();
    } catch (err) {
      showAlert("danger", err?.response?.data?.error || "Failed to delete product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Admin: Manage Products</h2>

      {alert.message && (
        <div className={`alert alert-${alert.type}`} role="alert">
          {alert.message}
        </div>
      )}

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="card-title mb-0">
              {editId ? "Update Product" : "Create Product"}
            </h5>
            {editId && (
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel edit
              </button>
            )}
          </div>

          <form className="row g-3">
            <div className="col-md-6">
              <input
                className="form-control"
                name="name"
                placeholder="Product Name"
                value={form.name}
                onChange={onChange}
              />
            </div>
            <div className="col-md-3">
              <input
                className="form-control"
                name="price"
                placeholder="Price (INR)"
                value={form.price}
                onChange={onChange}
              />
            </div>
            <div className="col-md-3">
              <input
                className="form-control"
                name="stock"
                placeholder="Stock"
                value={form.stock}
                onChange={onChange}
              />
            </div>

            <div className="col-12">
              <textarea
                className="form-control"
                name="description"
                placeholder="Description"
                rows={3}
                value={form.description}
                onChange={onChange}
              />
            </div>

            <div className="col-md-8">
              <input
                className="form-control"
                name="image"
                placeholder="Image URL"
                value={form.image}
                onChange={onChange}
              />
            </div>
            <div className="col-md-4">
              <input
                className="form-control"
                name="category"
                placeholder="Category"
                value={form.category}
                onChange={onChange}
              />
            </div>

            {form.image?.trim() ? (
              <div className="col-12">
                <div className="card">
                  <div className="card-body d-flex align-items-center">
                    <img
                      src={form.image}
                      alt="Preview"
                      className="img-fluid"
                      style={{ maxHeight: 120, objectFit: "contain" }}
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                    <span className="ms-3 text-muted">Preview</span>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="col-12">
              {editId ? (
                <button
                  type="button"
                  className="btn btn-warning w-100"
                  onClick={onUpdate}
                  disabled={saving || !isValid}
                >
                  {saving ? "Updating..." : "Update Product"}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-success w-100"
                  onClick={onCreate}
                  disabled={saving || !isValid}
                >
                  {saving ? "Creating..." : "Create Product"}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-2">
        <h4 className="mb-0">Product List</h4>
        <button
          className="btn btn-outline-primary btn-sm"
          onClick={refresh}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {loading ? (
        <div className="text-muted">Loading products...</div>
      ) : items.length === 0 ? (
        <div className="alert alert-info">No products found.</div>
      ) : (
        <div className="row">
          {items.map((p) => (
            <div key={p._id} className="col-md-4 mb-3">
              <div className="card h-100 shadow-sm">
                <img
                  src={p.image || "https://via.placeholder.com/600x400?text=No+Image"}
                  className="card-img-top"
                  alt={p.name}
                  style={{ height: 180, objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text mb-1">
                    {formatINR(p.price)} • {p.category || "Uncategorized"}
                  </p>
                  <p className="card-text text-muted" style={{ minHeight: 40 }}>
                    {p.description}
                  </p>
                  <p className="card-text">Stock: {p.stock}</p>
                  <div className="d-flex justify-content-between">
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => startEdit(p)}
                      disabled={saving}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => onDelete(p._id)}
                      disabled={saving}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}