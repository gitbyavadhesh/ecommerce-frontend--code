import { useEffect, useState } from "react";
import { fetchAllProducts } from "../api/products";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { useCart } from "../hooks/useCart";

export default function ProductList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { addBulk } = useCart();

  useEffect(() => {
    setLoading(true);
    fetchAllProducts()
      .then((res) => setItems(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  const onAdd = (product) => {
    const payload = [{ productId: product._id, quantity: 1 }];
    addBulk(payload);
  };

  if (loading) return <Loader />;
  if (!items.length) return <EmptyState title="No products found" />;

  return (
    <div className="container">
    <section className="row mt-4">
      {items.map((p) => (
        <div key={p._id} className="col-md-4 mb-3 ">
        <ProductCard key={p._id} product={p} onAdd={onAdd} />
        </div>
      ))}
    </section>
    </div>
  );
}

