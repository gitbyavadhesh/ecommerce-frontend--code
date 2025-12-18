import { useCart } from "../hooks/useCart";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

export default function Cart() {
  const { cart, loading } = useCart();

  if (loading) return <Loader />;
  if (!cart || !cart.products?.length) return <EmptyState title="Your cart is empty" />;

  return (
    <div className="container mt-4">
      <h2>Your cart</h2>
      <ul className="list-group mt-3">
        {cart.products.map((p) => (
          <li key={p.product?._id} className="list-group-item d-flex justify-content-between align-items-center">
            {p.product?.name}
            <span className="badge bg-primary rounded-pill">Qty: {p.quantity}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
